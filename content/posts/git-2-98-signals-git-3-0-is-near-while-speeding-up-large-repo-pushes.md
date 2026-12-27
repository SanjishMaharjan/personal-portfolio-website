---
title: Git 2.98 signals Git 3.0 is near while speeding up large-repo pushes
excerpt: Git 2.98 skips ahead in version numbering to signal Git 3.0 is near,
  while introducing incremental connectivity checks and shared-storage fixes.
date: 2026-12-22T07:34:25.474Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - Git
  - Version Control
  - Developer Tools
  - Performance
featured: false
status: published
origin: ai-assisted
sources:
  - title: Highlights from Git 2.98
    url: https://blog.github.com/open-source/git/highlights-from-git-2-98
    publisher: GitHub Blog
---

The open-source Git project has released Git 2.98, a feature update containing 707 non-merge commits from 161 contributors, according to the GitHub Blog. Rather than continuing sequentially from the previous 2.56.1 maintenance release, the project intentionally skipped intervening version numbers to signal that Git 3.0 is approaching.

## Preparing for Git 3.0

The jump to 2.98.0 outlines a clear transition path toward the next major version. According to the GitHub Blog, Git 2.99.0 will follow as another regular feature release, after which the project plans to issue a bug-fix release in two forms: v3.0.0 with new default behaviors, and v2.99.1 with the same fixes but without the breaking changes. Those upcoming 3.0 defaults include using SHA-256 for object IDs in new repositories, using reftable to store references in new repositories, and requiring a Rust toolchain to build Git from source. While the exact release timing is not yet set in stone, the project advises tool maintainers and builders to test against these changes now.

## Faster pushes with incremental connectivity checks

Git 2.98 also introduces a new `transfer.connectivityCheck` setting aimed at speeding up pushes and fetches in large repositories. Previously, Git verified that incoming objects were complete by reading the entire directory tree of existing parent commits, meaning the cost scaled with the size of the repository rather than the size of the push. Contributed by Kristofer Karlsson, the new `incremental` mode visits incoming commits from oldest to newest, compares each commit's top-level tree with its parents, and descends only into changed entries. An `auto` mode uses incremental checks for up to 1,000 incoming commits and falls back to the full check for larger batches, though `full` remains the default. GitHub reports that deploying `auto` mode across 11 large monorepos cut connectivity-check CPU usage by 68% to 98% and reduced 95th-percentile check times across its platform from 147 ms to 58 ms.

## Shared object storage and workflow improvements

Three additional fixes target repositories that borrow objects through `objects/info/alternates`, a mechanism used by CI runners and hosting services to avoid duplicating data. Git 2.98 restores packs-first lookup order before checking for loose objects, fixes a bug where shallow fetches walked an alternate's entire history, and stops push quarantine checks from listing a repository's own refs twice as alternate refs.

The release also refines several everyday commands. `git blame` now automatically reads `.git-blame-ignore-revs` from the working tree root without extra configuration, provided the file lists full commit IDs. `git log --follow` returns to its faster earlier behavior by moving per-parent merge tracking to `--follow=merges`, and `git gc` restores the documented 90-day and 30-day reflog expiration defaults. Finally, the experimental `git history` command gains a `squash` subcommand for folding commit ranges.
