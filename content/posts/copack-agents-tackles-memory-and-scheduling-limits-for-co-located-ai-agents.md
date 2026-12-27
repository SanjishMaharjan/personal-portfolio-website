---
title: CoPack-Agents tackles memory and scheduling limits for co-located AI agents
excerpt: An open-source Linux prototype pairs zero-swap microVM reclamation with
  phase-aware KV scheduling to run hundreds of stateful AI agents alongside a
  local LLM.
date: 2026-12-23T07:16:25.316Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - artificial-intelligence
  - vllm
  - linux
  - ai-agents
featured: false
status: published
origin: ai-assisted
sources:
  - title: "CoPack-Agents: Zero-Swap Memory Reclamation and Phase-Aware KV
      Scheduling for Co-Located AI Agents"
    url: https://arxiv.org/abs/2612.35695
    publisher: arXiv cs.AI
---

Running dozens or hundreds of stateful AI agents alongside a local open-weights large language model on a single memory-constrained Linux host exposes severe bottlenecks in stock Linux and stock vLLM 0.35.0. In a new arXiv paper, researchers introduce CoPack-Agents (v0.0.1), an open-source Linux prototype built to coordinate zero-swap sandbox reclamation, tiered key-value (KV) cache eviction, request scheduling, and shared NVMe I/O.

## Three bottlenecks in stock Linux and vLLM

The authors identify three specific failure points when co-locating agent sandboxes with a local LLM. First, Linux swap keeps idle microVMs alive as host processes; inside a strict 5.0 GiB cgroup v2 memory cap, even 32 GiB of NVMe swap hits out-of-memory (OOM) errors at 905 calibrated VMs. Second, vLLM's least-recently-used (LRU) offload policy ignores agent lifecycle state. Third, vLLM's static priority queue never re-ages waiting requests, allowing continuous streams of short turns to starve long-context Turn-0 agents.

## How CoPack-Agents works

CoPack-Agents addresses these issues across the OS and inference stack. Under memory pressure, it merges only dirty 4 KiB guest pages into a sparse NVMe delta file and exits the idle VM process completely, eliminating swap reliance.

For KV cache management, a quantized estimated-time-of-arrival eviction policy called auto_belady uses exponentially weighted moving averages (EWMAs) of observed queue-wait and tool-duration times. To prevent starvation, Virtual Finish Time (VFT) deadlines bound how much newly arriving requests can cut ahead of waiting ones.

## Benchmark results and trade-offs

Because Google Cloud Platform (GCP) L4 instances lack nested /dev/kvm support, the researchers evaluated Firecracker KVM density and live NVIDIA L4 GPU co-location on separate GCP hosts.

On density, CoPack-Agents packed 1,024 out of 1,024 calibrated C microVMs and 512 out of 512 Python 3.14 microVMs into 5.0 GiB of RAM with zero OOMs and zero swap. On live vLLM 0.35.0, auto_belady paired with priority scheduling reduced makespan by 5.9% and median time-to-first-token (TTFT) by 17.1% compared to same-priority ARC+Pri.

On a randomized mixed coding fleet of 48 agents, the combined CoPack-Agents scheduler improved makespan by 13.2% and reduced NVMe reads by 28.3% over LRU+FCFS. This came with a trade-off: slower cold Complex Turn-0 latency (67.1 seconds versus 33.1 seconds) in exchange for faster warm turns (9.19 seconds versus 11.5 seconds). At 96 agents, VFT completed all 96 agents with zero timeouts.

## What remains unknown

The 96-agent test also exposed a structural limit in stock vLLM: because vLLM pins its 3.0 GiB CPU KV buffer statically at startup, KV cache hits drop to 28.7% once live KV data reaches about 15 GiB. Additionally, because KVM density and GPU inference were tested on separate hosts, combined single-host performance under full co-location remains unmeasured in this evaluation.
