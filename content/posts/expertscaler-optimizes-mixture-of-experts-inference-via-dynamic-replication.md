---
title: ExpertScaler Optimizes Mixture-of-Experts Inference via Dynamic Replication
excerpt: ExpertScaler reduces cross-node communications in MoE model inference
  by dynamically replicating hot experts.
date: 2026-12-07T09:51:44.628Z
author: Sanjish Maharjan
category: machine-learning
tags:
  - Machine Learning
  - MoE
  - Inference
  - GPU Optimization
featured: false
status: published
origin: ai-assisted
sources:
  - title: Exploiting Learned Routing Patterns for Efficient Mixture-of-Experts
      Inference
    url: https://arxiv.org/abs/2612.06435
    publisher: arXiv cs.AI
---

Mixture-of-Experts (MoE) architectures activate only a small subset of experts per token during inference. However, learned router mechanisms often distribute tokens unevenly, routing far more traffic to certain hot experts than to others. In distributed environments utilizing expert parallelism, GPUs assigned to these popular experts become stragglers. Additionally, transferring tokens to experts hosted on remote devices requires crossing network interconnects, introducing latency bottlenecks.

To address this, researchers introduced ExpertScaler, a runtime policy designed to optimize MoE inference without altering underlying models or routing logic. ExpertScaler mitigates interconnect overhead and load imbalances by selectively replicating heavily utilized experts within available memory limits.

## How ExpertScaler works

ExpertScaler operates at the runtime layer without modifying model parameters or changing router decisions. It monitors expert load per layer using an exponentially weighted moving average (EWMA) to identify persistently hot experts. Based on a specified GPU memory budget, the system replicates these frequently used experts across devices and directs token dispatches to local replicas whenever possible.

In testing, routing behaviors were evaluated by applying each layer's router directly to token embeddings. Researchers tested ExpertScaler across two main hardware setups:

- **Single NVSwitch node:** When running Mixtral-8x7B on a single node, routing skew was relatively mild, and ExpertScaler eliminated up to 4.9% of cross-GPU dispatches.
- **Multi-node cluster:** Across two 8xH100 nodes running DeepSeek-V3, where hot expert replicas were selected using profiling batches and kept fixed, ExpertScaler removed 48% to 72% of cross-node transfers on real text datasets.

## Why it matters

Interconnect communication costs represent a major scaling challenge for large MoE models deployed across multiple network nodes. By keeping high-demand experts local to more GPUs, ExpertScaler significantly speeds up processing times on multi-node infrastructure. For a stack of 10 routed-expert layers in DeepSeek-V3, the policy improved execution speed by up to 1.16x over GPUDirect-TCPXO and up to 1.89x over standard TCP protocols.

The memory footprint required for these replicas was measured at approximately 10 to 11 GB per GPU. According to the source, the performance gains offset the initial cost of copying weights within 85 to 187 processing batches.

## What is not yet known

While the source demonstrates clear improvements on DeepSeek-V3 across two nodes and Mixtral-8x7B on a single node, its performance impact on larger cluster topologies or alternative network fabrics remains unstated. Additionally, the source does not detail how ExpertScaler handles rapid context switches or extreme dynamic changes in workload distribution during live production serving.
