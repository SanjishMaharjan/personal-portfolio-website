---
title: Evaluating AI Agents on Live Production Environments with PEB
excerpt: The new Production Engineering Benchmark tests AI agents on active
  systems, requiring them to handle live state, git deployments, and
  post-release verification.
date: 2026-12-24T07:27:09.576Z
author: Sanjish Maharjan
category: software-engineering
tags:
  - AI Agents
  - DevOps
  - Benchmarking
  - Software Engineering
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Production Engineering Benchmark (PEB): Grading AI Agents on Live
      Production Systems"
    url: https://arxiv.org/abs/2612.37838
    publisher: arXiv cs.AI
---

Traditional AI benchmarks grade models using fixed tests in static environments. However, these setups fail to reflect real-world production engineering, where developers modify running systems that actively serve users, deploy changes through version control pipelines, and maintain stability as the environment evolves over time. To address this gap, researchers have introduced the Production Engineering Benchmark (PEB).

## How the benchmark works

PEB consists of 41 tasks derived from routine work across data engineering, infrastructure, machine learning, site reliability engineering, and product development. Unlike existing live-system benchmarks that focus primarily on incident response and direct production edits, PEB requires agents to ship every change through git and a team's formal deployment process.

Each task presents an agent with a continuously operating system and an incomplete ticket. Critical context necessary to determine if a change is safe is intentionally omitted from the ticket, forcing the agent to discover facts by inspecting live state, system logs, or closed tickets from other teams. Notably, agents can earn credit by holding back a deployment when shipping a change would be unsafe.

Grading is deferred until after the agent submits its work. Rather than relying on the agent's self-reporting, a verifier replays the production environment forward—simulating system restarts, scheduled jobs, and incoming late data—to evaluate the resulting state. The benchmark also calculates a harm score to account for negative impacts like data loss or outages, and all grading scripts are validated against control solutions.

## Benchmark results and performance

Across evaluations covering 40 models, top-tier AI agents struggled to maintain production integrity over time. Gemini 4 Neon achieved the highest success rate, fully solving 31% of its runs. GPT-6.3 Astra followed with 22%, while Fable 5.2 solved 16%.

The benchmark revealed a significant gap between an agent's perceived completion and actual post-deployment success. Among runs that agents marked as resolved, 76% scored below 0.5 after the verifier replayed production forward. Gemini 4 Neon was the only model to report completion with correct work and zero serious harm on more than half of its attempts.

## Why it matters and what remains unknown

PEB highlights the limitations of current frontier models when tasked with realistic software delivery pipelines. It demonstrates that evaluating agents on static environments or immediate code outputs fails to measure how well changes hold up under dynamic, ongoing operational conditions.

Currently, the researchers have publicly released 10 tasks while holding back the remaining 31 tasks. The published details do not elaborate on the specific architecture of the deployment pipelines used, the detailed breakdown of harm scores per model, or when the held-out task suite might be updated or expanded.
