import fs from "node:fs"
import { z } from "zod"

const base = { name: z.string(), enabled: z.boolean().default(true) }

export const configSchema = z.object({
  author: z.string(),
  provider: z.enum(["gemini", "anthropic"]).default("gemini"),
  model: z.string(),
  /** Gemini only: tried in order when the model above is rate limited or unavailable. */
  fallbackModels: z.array(z.string()).default([]),
  windowHours: z.number().positive(),
  maxItemsPerSource: z.number().int().positive(),
  postsPerRun: z.number().int().positive().max(10),
  minImportance: z.number().min(0).max(10),
  minSourceChars: z.number().int().nonnegative(),
  maxSourceChars: z.number().int().positive(),
  postStatus: z.enum(["draft", "published"]),
  sources: z.array(
    z.discriminatedUnion("type", [
      z.object({ type: z.literal("rss"), url: z.string().url(), ...base }),
      z.object({ type: z.literal("github"), minStars: z.number().default(50), ...base }),
      z.object({ type: z.literal("hackernews"), ...base }),
    ]),
  ),
})

export type Config = z.infer<typeof configSchema>
export type Source = Config["sources"][number]
export const loadConfig = (file = "content/blog.config.json") => configSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")))
