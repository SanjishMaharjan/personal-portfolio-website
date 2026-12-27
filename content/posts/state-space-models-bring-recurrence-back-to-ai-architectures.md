---
title: State-space models bring recurrence back to AI architectures
excerpt: Recurrent state-space models are challenging pure transformers by
  offering linear scaling for long contexts, prompting major AI labs to adopt
  hybrid designs.
date: 2026-12-23T07:16:25.316Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - artificial-intelligence
  - state-space-models
  - transformers
  - llm-architecture
featured: false
status: published
origin: ai-assisted
sources:
  - title: AI’s Next New Thing Could Be an Old Idea
    url: https://spectrum.ieee.org/recurrent-neural-network
    publisher: IEEE Spectrum
---

In 2017, the transformer architecture displaced recurrent neural networks by processing text in parallel rather than one step at a time. Now, according to IEEE Spectrum, recurrence is returning in a new form: state-space models (SSMs) and hybrid architectures that combine them with transformers. As large language models take on longer contexts, multimedia inputs, and multistep agentic tasks, the computational cost of pure transformers has pushed researchers and AI companies to revisit linear, state-based processing.

## How transformers and state-space models differ

Transformers rely on an attention mechanism that calculates relationships between every pair of tokens in a sequence. Because these attention maps expand in two dimensions, memory and compute requirements grow quadratically with context length—doubling the context quadruples the cost.

SSMs, by contrast, maintain a fixed-size internal memory in each layer. As each new token passes through, the network updates its state using rules learned during training, compressing the sequence into a running summary. This allows computation to scale linearly rather than quadratically. Early language-focused SSMs like S4 struggled with accuracy because they weighted every token equally. In 2023, researchers Albert Gu and Tri Dao introduced Mamba, which added the ability to selectively retain or ignore data and scan it in parallel on hardware, followed by Mamba-2 and Mamba-3 in 2026.

## Why hybrid architectures are gaining ground

Transformers and SSMs have complementary strengths. Attention excels at exact information recall, such as retrieving a specific number from several pages back. SSMs, which summarize context into a state, are less adept at verbatim recall but excel at general reasoning and processing noisy, fine-grained time-series data such as audio, video, biomedical signals, and robotic inputs.

Because of these trade-offs, many model-makers are building hybrid architectures that mix linear SSM layers with attention layers, often in ratios ranging from three-to-one to ten-to-one. In 2025, AI21 released Jamba, IBM released Granite 4.0, and Nvidia released Nemotron-H, while open models from Moonshot’s Kimi and Alibaba’s Qwen families have also adopted hybrid designs. Meanwhile, startups like Subquadratic are pursuing sparse-attention models, which keep full context access while calculating associations between only selected token pairs.

## What remains uncertain

Despite the momentum, several key questions remain open. Researchers speculate that leading closed models, including Anthropic’s Claude and OpenAI’s GPT series, may already incorporate linear layers, but this is not publicly confirmed.

Looking ahead, Gu and Meta’s Carole-Jean Wu note that transformers still benefit from the "hardware lottery"—years of chip and software optimization built around them. Future progress for SSMs may depend less on tweaking state-update rules, where Gu sees diminishing returns, and more on co-designing chips, building software harnesses that let models look up details, and moving toward tokenizer-free byte or character processing. Whether SSMs will broadly take off in 2027 remains to be seen.
