import fs from "node:fs"
import { createAi, explainError } from "./ai.ts"
import { loadConfig } from "./config.ts"
import { discover } from "./discover.ts"
import { run } from "./pipeline.ts"

const config = loadConfig()
const now = new Date()
const { items, log } = await discover(config, now)
console.log(log.join("\n"))
console.log(`${items.length} items to consider`)

const attempted = log.filter((l) => !l.startsWith("Hacker News"))
if (attempted.length > 0 && attempted.every((l) => l.includes(": failed ("))) {
  console.error("Every source failed.")
  process.exit(1)
}

if (process.argv.includes("--dry-run")) {
  for (const i of items) console.log(`- [${i.publisher}] ${i.title} (${i.text.length} chars)`)
  process.exit(0)
}

/** `::error::` lines show on the run's public summary page, so failures are readable without the log. */
const fail = (message: string): never => {
  console.error(`::error title=Blog drafts::${message.replace(/\r?\n/g, " ")}`)
  process.exit(1)
}

if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
  fail("ANTHROPIC_API_KEY is not set. Add it in the repository under Settings, Secrets and variables, Actions.")
}

const result = await run({ items, ai: createAi(config.model), config, dir: "content/posts", now }).catch((error) => fail(explainError(error)))
console.log(result.log.join("\n"))
console.log(`Wrote ${result.written.length} articles`)

if (process.env.PR_BODY_FILE) {
  const oneLine = (s: string) => s.replace(/[\r\n`@<>[\]]+/g, " ").trim()
  const rows = result.written.map(({ slug, pick }) => `- \`content/posts/${slug}.md\`\n  - Source: ${pick.item.url} (${oneLine(pick.item.publisher)})\n  - Importance ${pick.triage.importance}/10: ${oneLine(pick.triage.reason)}`)
  const body = `AI-drafted articles. Check every claim against its source before merging. Merging publishes them.\n\n${rows.join("\n")}\n\n<details><summary>Run log</summary>\n\n${[...log, ...result.log].map((l) => `- ${oneLine(l)}`).join("\n")}\n\n</details>\n`
  fs.writeFileSync(process.env.PR_BODY_FILE, body)
}
const failures = result.log.filter((l) => l.startsWith("Failed"))
if (result.written.length === 0 && failures.length > 0) fail(failures.join(" | "))
