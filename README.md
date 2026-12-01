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

`.github/workflows/daily-blog.yml` runs each day. It reads the sources in `content/blog.config.json`, asks Claude to filter, categorise and rank them, drafts the top articles, and opens a pull request. Merging it publishes them.

To turn it on:

1. Add an `ANTHROPIC_API_KEY` repository secret.
2. In Settings, Actions, General, allow GitHub Actions to create pull requests.
3. Merge this workflow to the default branch. Scheduled workflows only run from there.

Preview what it would read, with no AI calls: `pnpm blog:generate --dry-run`.

Not built yet: duplicate removal. The same story from two sources can produce two drafts.
