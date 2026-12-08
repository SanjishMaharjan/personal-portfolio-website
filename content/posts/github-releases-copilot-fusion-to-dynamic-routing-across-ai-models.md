---
title: GitHub Releases Copilot Fusion to Dynamic Routing Across AI Models
excerpt: GitHub has launched Copilot Fusion, a system that routes coding tasks
  across multiple models to balance performance and spend.
date: 2026-12-08T02:25:10.945Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - developer-tools
  - ai
  - github
  - copilot
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Copilot Fusion: #1 among coding agents, at one-third the cost"
    url: https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost
    publisher: GitHub Blog
---

GitHub has announced the general availability of GitHub Copilot Fusion across all Copilot plans. Originating from the Project HydraFusion research preview, the feature dynamically routes user requests across different AI models and reasoning levels to optimize both resolution quality and cost.

## How Copilot Fusion operates

Long agentic coding tasks often require hundreds of model calls, ranging from simple file reads to complex refactoring decisions. Copilot Fusion addresses the cost-performance tradeoff by assigning plans turn by turn rather than locking an entire session into a single model.

Users select one of three overall effort levels: Standard, High, or Max. Within those constraints, Copilot Fusion evaluates each turn's requirements against an ordered decision table and chooses one of three primary workflow patterns:

- **Single:** A single model processes the turn, which handles the majority of simple tasks.
- **Cascade:** An efficient model drafts a response, which is then scored from 1 to 5 by a read-only judge model. Scores below 3 trigger a handoff to a stronger model to repair the work.
- **Critique:** One model produces a draft, up to three critic models from a different model family evaluate it, and the original model revises the draft.

Because switching models mid-session invalidates prompt caches and increases API costs, Copilot Fusion designates a single root model to own the main conversation context. Judges and critics supply feedback without taking over the root context. For subsequent turns, the system defaults to keeping the current root model unless the task changes substantially.

## Performance and benchmark results

According to GitHub, multi-model workflows proved most effective on long, verifiable tasks such as terminal operations, whereas simple conversational tasks performed best with single models.

On the Artificial Analysis Coding Agent Index v2.1, Copilot Fusion Max achieved the top ranking with a score of 60. GitHub reports that Fusion Max completed tasks at a cost of $4.13 per task—roughly one-third the cost of Claude Code using Claude Opus 5.5 (max), while requiring fewer tokens and less time. On Terminal-Bench 4.1, Copilot Fusion Max reached a 71.2% resolution rate.

To maintain reliability in production, decision tables are managed as versioned data files. Before issuing a plan, the system verifies endpoint availability and health signals; if a designated model is degraded, the plan falls back to a healthy model selected by a fine-tuned ranker. Administrators can also restrict which models Copilot Fusion is permitted to invoke.

## What is not yet known

While GitHub noted that learned planners previously helped identify gaps in their hand-written decision rules, the post does not specify when fully learned routing policies will replace or augment the current decision tables in production.
