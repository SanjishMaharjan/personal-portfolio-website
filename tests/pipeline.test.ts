import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import { parsePost, serializePost } from "../lib/blog/schema.ts"
import { contactSchema, createRateLimiter, escapeHtml, looksLikeSpam } from "../lib/contact.ts"
import type { Ai, Draft } from "../scripts/blog/ai.ts"
import { loadConfig } from "../scripts/blog/config.ts"
import { cleanUrl, isRecent } from "../scripts/blog/discover.ts"
import { parseFeed, toText, type Item } from "../scripts/blog/feed.ts"
import { run, select } from "../scripts/blog/pipeline.ts"
import { createAi, geminiAsk, GeminiError, explainError as explain } from "../scripts/blog/ai.ts"
import * as z4 from "zod/v4"

const now = new Date("2026-12-01T02:00:00Z")
const config = { ...loadConfig(), postsPerRun: 2, minImportance: 6, minSourceChars: 10, postStatus: "published" as const }
const item = (id: string, extra: Partial<Item> = {}): Item => ({ id, title: `Title ${id}`, url: `https://example.com/${id}`, publisher: "Example", published: "2026-12-01T01:00:00Z", text: "Enough source text to write from.", ...extra })
const triage = (id: string, importance: number, relevant = true) => ({ id, relevant, importance, category: "machine-learning" as const, reason: "Because." })
const draft = (extra: Partial<Draft> = {}): Draft => ({ title: "A clear title: part one", excerpt: "Short.", tags: ["ML", "日本"], body: "Hello.", supported: true, ...extra })
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "blog-"))
const ai = (t: ReturnType<typeof triage>[], d: Draft | (() => Promise<Draft>)): Ai => ({ triage: async () => t, draft: async () => (typeof d === "function" ? d() : d) })

test("parses RSS with CDATA, entities and full content", () => {
  const [i] = parseFeed(`<rss><channel><item><title><![CDATA[A &amp; B]]></title><link>https://x.com/a</link><pubDate>Tue, 01 Dec 2026 01:00:00 GMT</pubDate><description>Short</description><content:encoded><![CDATA[<p>Longer body</p><script>bad()</script>]]></content:encoded></item></channel></rss>`, "X")
  assert.equal(i.title, "A & B")
  assert.equal(i.text, "Longer body")
  assert.equal(i.published, "2026-12-01T01:00:00.000Z")
})

test("parses Atom and picks the alternate link", () => {
  const [i] = parseFeed(`<feed><entry><title type="html">T</title><link rel="self" href="https://x.com/self"/><link rel="alternate" href="https://x.com/a"/><updated>2026-12-01T01:00:00Z</updated><summary>S</summary></entry></feed>`, "X")
  assert.equal(i.url, "https://x.com/a")
})

test("drops items without a usable link or date", () => {
  assert.equal(parseFeed(`<rss><channel><item><title>A</title><link>javascript:alert(1)</link><pubDate>Tue, 01 Dec 2026 01:00:00 GMT</pubDate></item><item><title>B</title><link>https://x.com</link></item></channel></rss>`, "X").length, 0)
})

test("turns escaped feed HTML into text", () => assert.equal(toText("&lt;p&gt;One &amp;amp; two&lt;/p&gt;"), "One & two"))

test("keeps only items inside the window", () => {
  assert.ok(isRecent(item("a"), 26, now))
  assert.ok(!isRecent(item("a", { published: "2026-11-20T00:00:00Z" }), 26, now))
  assert.ok(!isRecent(item("a", { published: "2026-12-09T00:00:00Z" }), 26, now))
})

test("cleans tracking parameters but keeps real ones", () => assert.equal(cleanUrl("https://x.com/a/?id=1&utm_source=rss#top"), "https://x.com/a/?id=1"))

test("selects by importance, relevance, source length and limit", () => {
  const picks = select([item("a"), item("b"), item("c", { text: "thin" }), item("d"), item("e")], [triage("a", 7), triage("b", 9), triage("c", 10), triage("d", 10, false), triage("e", 8), triage("ghost", 10)], config)
  assert.deepEqual(picks.map((p) => p.item.id), ["b", "e"])
})

test("writes a valid post with its source and an AI label", async () => {
  const dir = tmp()
  const { written } = await run({ items: [item("a")], ai: ai([triage("a", 9)], draft()), config, dir, now })
  assert.equal(written[0].slug, "a-clear-title-part-one")
  const { meta } = parsePost(fs.readFileSync(path.join(dir, "a-clear-title-part-one.md"), "utf8"))
  assert.equal(meta.origin, "ai-assisted")
  assert.equal(meta.sources[0].url, "https://example.com/a")
  assert.deepEqual(meta.tags, ["ML"])
})

test("never overwrites an existing article", async () => {
  const dir = tmp()
  fs.writeFileSync(path.join(dir, "a-clear-title-part-one.md"), "mine")
  const { written } = await run({ items: [item("a")], ai: ai([triage("a", 9)], draft()), config, dir, now })
  assert.equal(written.length, 0)
  assert.equal(fs.readFileSync(path.join(dir, "a-clear-title-part-one.md"), "utf8"), "mine")
})

test("skips thin sources and survives a failed draft", async () => {
  assert.match((await run({ items: [item("a")], ai: ai([triage("a", 9)], draft({ supported: false })), config, dir: tmp(), now })).log[0], /too thin/)
  assert.match((await run({ items: [item("a")], ai: ai([triage("a", 9)], async () => { throw new Error("boom") }), config, dir: tmp(), now })).log[0], /boom/)
})

test("a hostile title cannot break out of frontmatter or the posts folder", async () => {
  const dir = tmp()
  const { written } = await run({ items: [item("a")], ai: ai([triage("a", 9)], draft({ title: "../../x\n---\nstatus: draft" })), config, dir, now })
  assert.deepEqual(fs.readdirSync(dir), [`${written[0].slug}.md`])
  assert.equal(parsePost(fs.readFileSync(path.join(dir, `${written[0].slug}.md`), "utf8")).meta.status, "published")
})

test("every article in the repository is valid and round-trips", () => {
  for (const f of fs.readdirSync("content/posts")) {
    const post = parsePost(fs.readFileSync(`content/posts/${f}`, "utf8"), f)
    assert.deepEqual(parsePost(serializePost(post.meta, post.body)), post)
  }
})

test("contact form rejects bad input, header injection and spam", () => {
  assert.equal(contactSchema.parse({ name: "A\r\nBcc: x", email: "a@b.co", message: "long enough text" }).name, "A Bcc: x")
  assert.ok(!contactSchema.safeParse({ name: "", email: "no", message: "x" }).success)
  assert.ok(looksLikeSpam({ website: "x", elapsed: 9000 }))
  assert.ok(looksLikeSpam({ elapsed: 100 }))
  assert.ok(!looksLikeSpam({ website: "", elapsed: 9000 }))
  assert.equal(escapeHtml(`<a href="x">'&`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;")
  const allow = createRateLimiter(2, 1000)
  assert.deepEqual([allow("a", 0), allow("a", 1), allow("a", 2), allow("b", 2), allow("a", 1500)], [true, true, false, true, true])
})

test("explains API failures in plain words", async () => {
  const { default: Anthropic } = await import("@anthropic-ai/sdk")
  const { explainError } = await import("../scripts/blog/ai.ts")
  const err = (status: number, message: string) => Anthropic.APIError.generate(status, { error: { message } }, message, new Headers())
  assert.match(explainError(err(401, "invalid x-api-key")), /key was rejected/)
  assert.match(explainError(err(400, "Your credit balance is too low")), /out of credit/)
  assert.match(explainError(err(404, "model: nope")), /model .* not found/)
  assert.match(explainError(new Error("boom")), /boom/)
})

const geminiReply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } })
const ok = (data: unknown) => geminiReply({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: "thinking", thought: true }, { text: JSON.stringify(data) }] } }] })
const limited = (delay = "2s") => geminiReply({ error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "quota", details: [{ "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: delay }] } }, 429)
const schema = z4.object({ answer: z4.string() })

test("gemini sends a JSON schema request and ignores thought parts", async () => {
  let sent: { url: string; body: any; key: string | null } | undefined
  const ask = geminiAsk(["m1"], { apiKey: "k", fetch: async (url, init) => {
    sent = { url: String(url), body: JSON.parse(String(init!.body)), key: new Headers(init!.headers).get("x-goog-api-key") }
    return ok({ answer: "yes" })
  } })
  assert.deepEqual(await ask(schema, "sys", "user"), { answer: "yes" })
  assert.equal(sent!.url, "https://generativelanguage.googleapis.com/v1beta/models/m1:generateContent")
  assert.equal(sent!.key, "k")
  assert.equal(sent!.body.generationConfig.responseMimeType, "application/json")
  assert.equal(sent!.body.generationConfig.responseJsonSchema.type, "object")
  assert.equal(sent!.body.generationConfig.responseJsonSchema.$schema, undefined)
  assert.equal(sent!.body.systemInstruction.parts[0].text, "sys")
})

test("gemini waits out a short limit, then moves to the next model", async () => {
  const calls: string[] = []
  const waits: number[] = []
  const replies: Record<string, Response[]> = { m1: [limited(), limited(), limited()], m2: [ok({ answer: "from m2" })] }
  const ask = geminiAsk(["m1", "m2"], { apiKey: "k", sleep: async (ms) => { waits.push(ms) }, fetch: async (url) => {
    const model = String(url).match(/models\/(.*):/)![1]
    calls.push(model)
    return replies[model].shift()!
  } })
  assert.deepEqual(await ask(schema, "s", "u"), { answer: "from m2" })
  assert.deepEqual(calls, ["m1", "m1", "m1", "m2"])
  assert.deepEqual(waits, [2000, 2000])
})

test("gemini skips a long wait and reports an exhausted quota", async () => {
  const ask = geminiAsk(["m1"], { apiKey: "k", sleep: async () => assert.fail("should not wait"), fetch: async () => limited("3600s") })
  await assert.rejects(ask(schema, "s", "u"), (e) => e instanceof GeminiError && /free-tier limit/.test(explain(e)))
})

test("gemini stops at once on a bad key and explains it", async () => {
  let calls = 0
  const ask = geminiAsk(["m1", "m2"], { apiKey: "bad", fetch: async () => {
    calls++
    return geminiReply({ error: { code: 400, status: "INVALID_ARGUMENT", message: "API key not valid.", details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "API_KEY_INVALID" }] } }, 400)
  } })
  await assert.rejects(ask(schema, "s", "u"), (e) => /GEMINI_API_KEY secret/.test(explain(e)))
  assert.equal(calls, 1)
})

test("gemini reports blocked and truncated answers", async () => {
  const blocked = geminiAsk(["m1"], { apiKey: "k", fetch: async () => geminiReply({ promptFeedback: { blockReason: "SAFETY" } }) })
  await assert.rejects(blocked(schema, "s", "u"), /blocked the request: SAFETY/)
  const cut = geminiAsk(["m1"], { apiKey: "k", fetch: async () => geminiReply({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ text: "{" }] } }] }) })
  await assert.rejects(cut(schema, "s", "u"), /stopped early: MAX_TOKENS/)
})

test("triage sends sources in batches and joins the results", async () => {
  const sizes: number[] = []
  const ai = createAi(async (_schema, _system, user) => {
    const ids = [...user.matchAll(/<source id="([^"]+)">/g)].map((m) => m[1])
    sizes.push(ids.length)
    return { items: ids.map((id) => triage(id, 5)) } as never
  })
  const result = await ai.triage(Array.from({ length: 45 }, (_, n) => item(`item-${n}`)))
  assert.deepEqual(sizes, [20, 20, 5])
  assert.equal(result.length, 45)
})

test("contact mail helpers explain Gmail failures and accept spaced App Passwords", async () => {
  const { explainMailError, normalizeAppPassword } = await import("../lib/contact.ts")
  assert.equal(normalizeAppPassword(" abcd efgh\tijkl mnop "), "abcdefghijklmnop")
  assert.match(explainMailError({ code: "EAUTH", responseCode: 535, response: "535-5.7.8 Username and Password not accepted" }), /App Password/)
  assert.match(explainMailError({ code: "EDNS", message: "getaddrinfo ENOTFOUND smtp.gmail.com" }), /Could not reach smtp\.gmail\.com/)
  assert.match(explainMailError(undefined), /no details/)
})
