---
title: A Three-Level Framework for Evaluating Multi-Agent Systems in Production
excerpt: Researchers have introduced a three-level framework to evaluate and
  isolate errors in complex multi-agent LLM workflows using operational
  resolution records.
date: 2026-12-24T07:27:09.576Z
author: Sanjish Maharjan
category: software-engineering
tags:
  - AI Agents
  - Software Architecture
  - LLMs
  - System Evaluation
featured: false
status: published
origin: ai-assisted
sources:
  - title: Where Does the Error Live? A Three-Level Framework for Evaluating
      Multi-Agent Workflows in Production
    url: https://arxiv.org/abs/2612.38007
    publisher: arXiv cs.AI
---

## Evaluating multi-agent workflows in production

Deploying multi-agent systems to assist with decision-making under uncertainty, such as incident response, medical triage, and security operations, presents complex evaluation challenges. In these settings, the actual correctness of an agent's recommendation is often only revealed after a human resolves the issue. A research paper introduces a three-level evaluation framework designed to address this by turning operational resolution records into free ground truth, avoiding the need for manual labeling.

The researchers evaluated this framework on a large production infrastructure diagnostic workflow consisting of over 90 steps and 70 individual agents that handles hundreds of incidents each week.

## How the three-level evaluation framework works

The framework operates across three distinct granularities to analyze performance and isolate failures within an agent network:

- **Level 1 (Macro-level scoring):** Whenever a case is closed, the system scores the recommendations against the final human resolution. This creates a continuous quality time series that helps engineers distinguish between system updates that broaden overall system reach versus those that improve output specificity.
- **Level 2 (Failure localization):** To pinpoint where an error occurred within the agent graph, the framework uses causal-graph alignment. An LLM-driven process independently reconstructs the resolution's causal chain without being anchored to the agent execution path. It then traces misalignments back to the originating agent and categorizes errors into four types: Knowledge, Reach, Attention, and Plumbing.
- **Level 3 (Pre-action trajectory verification):** Before the multi-agent system takes action, Level 3 verifies reasoning trajectories against predefined safety rules.

## Insights and architectural findings

When applied to the target diagnostic system, the researchers found that Attention failures constituted the majority of classified Level 2 errors. This finding implies that developers should prioritize improving multi-agent synthesis logic over expanding tooling or domain knowledge bases. However, the paper notes that this failure class estimation demonstrated only moderate agreement across verifiers.

At Level 3, the evaluation revealed a significant reliability bottleneck: non-determinism in LLM feature extraction caused verifier instability, exhibiting a variance of +/-0.10 F1 across draws. To resolve this issue, the researchers introduced an architecture using a deterministic classifier that reduced variance to +/-0.005, significantly improving stability.

Overall, inter-verifier agreement degraded as evaluations moved from high-level outputs to localized diagnoses, dropping from a Kappa coefficient of 0.631 on coarse verdicts to 0.431 on specific failure classes.

## Significance and future work

The framework demonstrates how operational workflows can provide automated feedback loops for large-scale multi-agent systems. Its primary insight is that evaluation instruments themselves demand rigorous stability engineering, just like the underlying systems they evaluate. Because agreement drops at finer granularities, future work must focus on increasing the precision and consistency of localized error attribution in complex agent networks.
