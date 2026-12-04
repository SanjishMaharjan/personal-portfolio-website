# Sanjish Maharjan: portfolio and blog

Next.js site at https://sanjishmaharjan.com.np.

## Develop

    pnpm install
    pnpm dev          # drafts are visible here
    pnpm test
    pnpm typecheck
    pnpm build

Copy `.env.example` to `.env.local` for the contact form.

## Edit content

- Homepage text, projects, skills: `lib/portfolio.ts`. Links and availability: `lib/site.ts`.
- Articles: one Markdown file each in `content/posts`. The file name is the URL. `status: draft` keeps it out of production.

## Daily blog drafts

`.github/workflows/daily-blog.yml` runs each day. It reads the sources in `content/blog.config.json`, asks an AI model to filter, categorise and rank them, drafts the top articles, and opens a pull request. Merging it publishes them.

It uses Google Gemini's free tier by default. To turn it on:

1. Create a free API key at https://aistudio.google.com/apikey.
2. Add it as a repository secret named `GEMINI_API_KEY` (Settings, Secrets and variables, Actions).
3. In Settings, Actions, General, allow GitHub Actions to create pull requests.

Google may use free-tier prompts and responses to improve its products; the prompts here contain only public feed text.

To use Claude instead, set `"provider": "anthropic"` and a Claude `model` in the config, and add an `ANTHROPIC_API_KEY` secret from an account with credit.

Preview what it would read, with no AI calls: `pnpm blog:generate --dry-run`.

Not built yet: duplicate removal. The same story from two sources can produce two drafts.
