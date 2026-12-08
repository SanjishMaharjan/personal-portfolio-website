---
title: GitHub Releases Copilot Fusion to Dynamic-Route Multi-Model Coding Tasks
excerpt: GitHub has made Copilot Fusion generally available, using dynamic
  routing across multiple AI models to reduce task costs while preserving
  performance.
date: 2026-12-08T11:52:26.109Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - developer-tools
  - ai
  - github
  - copilot
  - llm
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Copilot Fusion: #1 among coding agents, at one-third the cost"
    url: https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost
    publisher: GitHub Blog
---

Long-running coding agent tasks often involve hundreds of model calls. While routine steps like fixing imports or running unit tests can be handled by smaller models, critical decisions require frontier capability. Sending every call to top-tier models increases expense, while using only efficient models risks task failure. GitHub has launched Copilot Fusion to address this balance by dynamically choosing models, workflow structures, and reasoning effort levels on a turn-by-turn basis.

Copilot Fusion evolved from GitHub's Project HydraFusion research preview and is now generally available across all Copilot plans.

## How Copilot Fusion works

Developers choose an effort level—Standard, High, or Max—which sets a cost weight and constrains the available execution plans. Within that level, Copilot Fusion evaluates the requirements of each turn against an ordered decision table to select a workflow pattern, model, and reasoning effort for each role.

Copilot Fusion routes tasks into three main workflow patterns:

* **Single:** A single model processes the turn, which handles the majority of simple tasks.
* **Cascade:** An efficient model drafts the response, after which a read-only judge scores the output from 1 to 5. Scores of 3 or higher are accepted; lower scores trigger repair by a stronger model.
* **Critique:** One model drafts a solution, up to three critics from distinct model families evaluate it, and the original model revises the draft.

To manage costs associated with prompt cache invalidation—where switching models re-bills processed conversation context—Copilot Fusion keeps one root model as the owner of the main conversation context. External judges and critics return feedback without taking over the context. Additionally, the system defaults to keeping the current root model across follow-up turns unless the task fundamentally changes.

For production reliability, each effort level uses versioned, data-driven decision tables. Before executing a plan, live system checks evaluate model access, endpoint availability, error rates, and capacity. If a designated model in a cascade or critique workflow is unavailable, a fine-tuned ranker falls back to a single healthy model based on task needs and cost.

## Performance and benchmark results

According to GitHub, evaluations on the Artificial Analysis Coding Agent Index v2.1 rank Copilot Fusion Max first out of 17 agents with a score of 60. The index reports a cost of $4.13 per task for Copilot Fusion Max, compared to $12.61 for Claude Code using Claude Opus 5.5 (max).

On the Terminal-Bench 4.1 leaderboard, Copilot Fusion Max achieved a 71.2% resolution rate. GitHub reports this is 5.4 percentage points higher than Claude Opus 5.5 and Claude Fable 5.2, while costing 57% less than Opus 5.5 and 88% less than Fable 5.2.

## What is next

GitHub notes that it is analyzing where learned planners outperform hand-written rules, particularly on tasks where initial rules assigned insufficient model capability. Future iterations aim to refine these learned routers using real-world traffic data to avoid offline reward misalignments, such as quota effects.
