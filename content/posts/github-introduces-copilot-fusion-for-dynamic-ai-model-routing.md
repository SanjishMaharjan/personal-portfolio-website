---
title: GitHub Introduces Copilot Fusion for Dynamic AI Model Routing
excerpt: GitHub Copilot Fusion automatically routes tasks to optimal AI models
  based on complexity and user-selected effort levels.
date: 2026-12-18T06:36:39.004Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - developer-tools
  - github
  - ai
  - copilot
featured: false
status: published
origin: ai-assisted
sources:
  - title: How GitHub Copilot Fusion picks a model, and other questions from GitHub
      Copilot Day
    url: https://blog.github.com/ai-and-ml/how-github-copilot-fusion-picks-a-model-and-other-questions-from-github-copilot-day
    publisher: GitHub Blog
---

GitHub announced a series of platform updates during its GitHub Copilot Day stream, led by GitHub Copilot Fusion, a routing mechanism built directly into GitHub Copilot. Fusion dynamically selects an individual AI model or a combination of models for a given prompt based on task requirements and a user-selected effort level.

## How Copilot Fusion routes tasks

According to GitHub, Copilot Fusion evaluates each request's technical needs, such as code generation, reasoning, debugging, or tool usage. It assesses real-time model health and availability before choosing a execution strategy from one of three patterns:

* **Single:** A single model processes the request. GitHub states that most requests follow this path.
* **Cascade:** An efficient model generates an initial draft, which a judge model either accepts or escalates to a higher-capacity model.
* **Critique:** A primary model drafts code, parallel reviewer models evaluate it without editing the draft directly, and the primary model revises the output based on their feedback.

Fusion routes only to models permitted by an organization's plan and policy settings, drawing from multiple AI providers. Users can inspect which models processed a request by hovering over the effort level in the interface. Enterprise administrators can set Fusion as the default model or disable specific underlying models. In public preview, the Standard effort level can also route tasks locally to models like MAI Code 1.1 Flash on Windows or Qwen3.8 Flash Next via providers like Ollama in the GitHub Copilot CLI.

GitHub partnered with the Microsoft AI for Good Lab on performance evaluations, reporting that Copilot Fusion achieved 58% lower cost and 41% lower energy consumption compared to running tasks on Opus 5.5 Max with Claude Code.

## Platform updates and ecosystem integrations

Alongside Fusion, GitHub highlighted several additions across its suite of developer tools:

* **Code Review:** Adaptive review effort is generally available, automatically adjusting review intensity between Lite, Balanced, and Max based on pull request risk and complexity. Additional security features, including secret scanning AI protection, dependency vulnerability checks, and license compliance scans, are also generally available.
* **Cloud Sandboxes:** Isolated Linux sandbox environments now offer general availability for Tailscale network integration, terminal access, file browsing, and port forwarding. 
* **SDK and Automations:** Developers can build continuous workflows using the Copilot SDK and programmatic tool calling, both currently in public preview. Automations can be copied across repositories, shared via links, and linked to GitHub issues and pull requests.
* **Model Additions:** OpenAI's GPT-6.3 Astra is now generally available within Copilot and Fusion.

## Why it matters

Routing developer requests through model cascades or critique loops allows platforms to balance resource consumption against output quality. By automating model selection based on task intent, GitHub aims to reduce latency and execution costs while enabling complex, multi-step agentic workflows.

## What is not yet known

GitHub has not specified the precise criteria or quality thresholds used by the judge model to trigger escalation in cascade execution mode. Additionally, complete details regarding full pricing structures for multi-model execution loops at the highest effort levels after promotional discounts end remain undisclosed.
