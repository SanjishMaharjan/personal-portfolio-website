---
title: Cloudflare Open-Sources Infire, Its Rust-Based AI Inference Engine
excerpt: Cloudflare has open-sourced Infire, an internal research inference
  engine written in Rust, sharing benchmarks and lessons from building custom
  GPU serving stacks.
date: 2026-12-11T16:25:57.138Z
author: Sanjish Maharjan
category: open-source
tags:
  - Open Source
  - Rust
  - Artificial Intelligence
  - Cloudflare
  - GPU
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
    url: https://blog.cloudflare.com/open-sourcing-infire
    publisher: Cloudflare Blog
---

Cloudflare has open-sourced Infire, an inference engine written in Rust that it initially built to improve GPU efficiency and lower infrastructure costs. Developed to serve Large Language Models (LLMs) with higher throughput per GPU, the project served as an internal research initiative to better understand inference mechanics, CUDA kernels, batching, and memory usage. Cloudflare has published the code as a reference implementation to collaborate with the broader open-source community around memory-safe, high-performance inference.

## How Infire works

Infire handles loading model weights across GPUs, batching incoming requests, managing key-value (KV) cache memory, and running token generation computations. During its development, Cloudflare expanded Infire from single-GPU architectures like Llama 3.1-8B to multi-GPU setups capable of handling complex Mixture of Experts (MoE) architectures, including Llama 4 Scout, Kimi K2.5, and Kimi K2.7 Code.

To make models faster, engineers guided AI agents to tune GPU kernels and improved pipeline parallelism by interleaving prefill requests. For Kimi K2.7 Code running on isolated machines with eight H200 GPUs, Cloudflare reports that Infire achieved up to roughly 44 percent faster prefill and 14 percent faster decode performance compared to SGLang 0.5.18 at high concurrency levels.

Infire also implements disaggregated prefill and decode (PD), an architecture that separates the compute-bound prefill phase from the memory bandwidth-bound decode phase onto dedicated hardware setups. Infire’s disaggregation uses three independent components:

* **Router (`infire-server-router`):** Receives HTTP requests compatible with OpenAI APIs, assigns request IDs, and routes transactions to prefill and decode servers.
* **Prefill server:** Processes input prompts, populates the KV cache, samples the first output token ($y_0$), and transfers the KV cache over Remote Direct Memory Access (RDMA).
* **Decode server:** Calculates required cache space, sends destination parameters to the prefill server, receives the KV cache via RDMA, and streams subsequent tokens ($y_1$ onward).

To handle data movement without staging data in CPU memory, Cloudflare authored Rust bindings for Mooncake's C++ Transfer Engine. The disaggregated system currently supports FP8 precision to reduce transfer sizes over network links.

## Why it matters

Building a custom inference engine in Rust gave Cloudflare direct control over memory management and low-level GPU execution, yielding insights that informed other internal efficiency projects like Omni and Unweight. By isolating prefill and decode workloads across independent GPU topologies, Cloudflare lowered latency to the first token and improved throughput.

However, Cloudflare noted that maintaining an internal engine requires constant human effort to prompt agents, test, and deploy support for rapidly evolving model architectures—such as the 2.8-trillion parameter Kimi K3.1 Pro. As a result, Cloudflare does not plan to deploy Infire for new production workloads. Instead, it intends to build on established open-source engines like vLLM and SGLang, focusing its engineering efforts on higher-level agent capabilities and user experience.

## What is not yet known

Cloudflare has stated that Infire is a research project and a generation behind mainstream engines in feature completeness and support for the newest models. It remains to be seen whether outside contributors will actively adopt or extend Infire's Rust codebase, or if Cloudflare will eventually revisit custom inference engine development should model architectures standardize in the future.
