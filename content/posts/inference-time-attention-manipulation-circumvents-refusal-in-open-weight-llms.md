---
title: Inference-Time Attention Manipulation Circumvents Refusal in Open-Weight LLMs
excerpt: A new white-box threat model shows that modifying attention patterns
  during inference can bypass safety refusals in open-weight models without
  changing prompts or parameters.
date: 2026-12-25T07:41:08.297Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - Artificial Intelligence
  - LLM Security
  - Open Source
  - AI Safety
featured: false
status: published
origin: ai-assisted
sources:
  - title: Inference-Time Attention Manipulation
    url: https://arxiv.org/abs/2612.39943
    publisher: arXiv cs.AI
---

A recent paper posted to arXiv (arXiv:2612.39943v1) introduces a white-box threat model called inference-time attention manipulation. The researchers demonstrate that altering how open-weight language models allocate attention between semantic regions of a context during generation can bypass safety refusal mechanisms. Unlike standard jailbreaks, this approach requires no parameter fine-tuning or adversarial prompt engineering.

## How attention manipulation works

The threat model operates by holding the language model's parameters fixed while modifying its internal attention mechanisms at inference time. The techniques fall primarily into attention cutting and attention steering.

Attention cutting selectively severs or reduces attention between specific semantic blocks, such as cutting attention from the decision region of the prompt to the original harmful request. According to the paper, this intervention alone can bypass refusal behaviors in several open-weight models without needing to alter the input prompt or force a malicious prefill. For models that resist attention cutting at the initial decision point, manipulating attention during text continuation can still bypass refusal. The authors note this demonstrates that models rely on attention to dynamically maintain refusal state throughout generation, rather than just at the beginning of a response.

Additionally, the study examined attention steering toward a provided harmful prefill. Redirecting attention toward the prefill increased attack success across most evaluated model families, though stronger attention interventions did not consistently produce larger effects.

## Why it matters for AI safety

Existing safety evaluations for open-weight models typically evaluate robustness against adversarial prompts. However, because open-weight models expose their internal computations during inference, attackers with local access can intervene directly on model mechanisms.

The findings highlight that safety refusals do not depend solely on the visible tokens present in the context window. Instead, refusal behaviors are tightly linked to where and when an open-weight model directs attention while generating output. As a result, the authors argue that safety benchmarks for open-weight models must expand beyond prompt-level testing to evaluate attention-level interventions both at the initial decision region and during response continuation.

## What is not yet known

The abstract does not specify the complete set of model architectures or parameter sizes evaluated, nor does it detail the specific mechanism that allows certain models to resist attention cutting at the decision region. Further research will be needed to determine architectural mitigations that prevent attention-level manipulation without compromising general reasoning capabilities.
