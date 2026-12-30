---
title: Scaling Multi-Agent Routing Without Fine-Tuning
excerpt: A three-stage, training-free routing framework enables large language
  models to accurately select from thousands of sub-agents at lower costs.
date: 2026-12-30T07:55:06.909Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - Artificial Intelligence
  - Multi-Agent Systems
  - LLM
  - Software Architecture
featured: false
status: published
origin: ai-assisted
sources:
  - title: How Many Agents Can an LLM Route Over? Accuracy, Latency, and Cost in a
      Production Multi-Agent Routing System
    url: https://arxiv.org/abs/2612.45484
    publisher: arXiv cs.AI
---

As multi-agent systems incorporate thousands of specialized sub-agents, tools, and skills, choosing the correct agent for a user request becomes a major architectural bottleneck. Placing every agent's definition directly into an LLM prompt or native function-calling interface is inefficient. This approach suffers from limited context window sizes, degraded attention performance over long prompts, and high inference costs and latency.

To solve this issue without relying on complex custom model training, researchers evaluated a three-stage routing pipeline using off-the-shelf components. The system combines semantic search, a cross-encoder reranker, and final selection by a large language model to manage agent routing at scale.

## How the three-stage pipeline works

The proposed framework operates in three sequential phases to narrow down the pool of candidate sub-agents without fine-tuning specialized models:

1. **Semantic Search:** A lightweight retrieval system performs an initial filter over the collection of sub-agents to identify potential matches based on semantic similarity.
2. **Cross-Encoder Reranking:** A cross-encoder model reranks the candidates returned by semantic search, improving the precision of the shortlist.
3. **LLM Selection:** The final candidates are passed to an LLM, which makes the final routing choice.

By filtering the available tools before invoking the final LLM, the system reduces prompt size, keeps latency manageable, and cuts token consumption.

## Performance and cost findings

The researchers validated the three-stage approach using an internal enterprise routing dataset containing more than 1,200 sub-agents, curated from live production traffic at AWS Support. In this environment, the framework enabled the smaller Claude Haiku 4.5 model to match the routing performance of the larger Claude Opus 4.8 model while running at only 10% of the cost.

When evaluated on a public benchmark containing over 9,700 sub-agents, the training-free pipeline achieved performance comparable to existing solutions that rely on fine-tuned retrieval models. Ablation studies and production insights from the deployment further detailed the effective routing capacity limits of LLMs when handling massive toolsets.

## Limitations and open questions

While the research provides practical guidance for production multi-agent systems, certain questions remain open. The study does not specify how the system performs under dynamic conditions where sub-agent definitions update continuously in real time. Additionally, the maximum capacity limit for an LLM's routing efficiency across tens of thousands of agents requires further exploration.
