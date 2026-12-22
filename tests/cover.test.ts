import assert from "node:assert/strict"
import fs from "node:fs"
import test from "node:test"
import { coverTopic, coverTopics } from "../lib/blog/cover.ts"

test("cover topic: keywords beat the category", () => {
  assert.equal(coverTopic("a", "developer-tools", ["NVIDIA CUDA Tile adds SIMT calls"]), "chip")
  assert.equal(coverTopic("a", "cybersecurity", ["Cloudflare accelerates post-quantum cryptography"]), "key")
  assert.equal(coverTopic("a", "cloud-devops", ["Kubernetes v1.38", "Containers"]), "cloud")
  assert.equal(coverTopic("a", "artificial-intelligence", ["Claude remains vulnerable to jailbreaks"]), "shield")
})

test("cover topic: falls back to the category, then the seed", () => {
  assert.equal(coverTopic("a", "web-development", ["Something plain"]), "browser")
  const t = coverTopic("some project")
  assert.ok(coverTopics.includes(t))
  assert.equal(coverTopic("some project"), t)
})

test("every post gets a topic", () => {
  for (const f of fs.readdirSync("content/posts")) {
    const raw = fs.readFileSync(`content/posts/${f}`, "utf8")
    const category = /^category: (.+)$/m.exec(raw)?.[1]
    assert.ok(coverTopics.includes(coverTopic(f, category, [f.replace(/-/g, " ")])))
  }
})
