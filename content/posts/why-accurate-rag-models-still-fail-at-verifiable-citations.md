---
title: Why accurate RAG models still fail at verifiable citations
excerpt: A new study using Qwen3-14B shows that domain fine-tuning can leave
  answer accuracy intact while causing software-verifiable citation traceability
  to drop from 90% to 4%.
date: 2026-12-14T15:40:14.959Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - RAG
  - artificial-intelligence
  - provenance
  - fine-tuning
featured: false
status: published
origin: ai-assisted
sources:
  - title: Disentangling Answer Correctness and Evidence Provenance in
      Retrieval-Augmented Generation for Engineering Standards
    url: https://arxiv.org/abs/2612.17422
    publisher: arXiv cs.AI
---

Evaluating Retrieval-Augmented Generation (RAG) systems usually focuses on two metrics: whether the retriever finds the right documents and whether the language model gives the right answer. However, a new paper on arXiv (2612.17422v1) argues that an accurate answer does not mean a model can reliably produce citations that downstream software can verify.

In the context of engineering standards, where traceability is critical, researchers tested this gap and found that standard accuracy benchmarks can mask severe failures in citation formatting.

## What the experiment found

The authors conducted a 2x2 controlled experiment using the Qwen3-14B model. They compared a base model against a domain-supervised fine-tuned (SFT) model, testing both with and without RAG enabled.

When RAG was enabled, both models performed similarly on strict answer correctness: the base model scored 83%, and the domain-SFT model scored 80%. Yet when the researchers measured end-to-end traceability success under their frozen evaluation protocol, the base model achieved 90%, while the domain-SFT model collapsed to 4%.

Further analysis showed that the domain-SFT model did not lose its ability to answer questions correctly. Instead, its failure stemmed from unstable compliance with the structured citation protocol, which led to missing, invalid, or deterministically unresolvable citation IDs.

## Separating reliability into three layers

To address this issue, the paper proposes splitting reliability in high-constraint RAG systems into three distinct layers: evidence availability, answer correctness, and provenance integrity.

Alongside this framework, the authors adopt a deterministic provenance design. Under this approach, the language model is only responsible for returning an answer and local citation IDs drawn from the current evidence package. Software—not the model—then resolves those local IDs into formal source information.

The researchers also provide a layered evaluation method and a synthetic reference implementation to validate local citations, deterministic provenance resolution, and representative failure modes.

## Why it matters and open questions

For software engineers building RAG pipelines, the findings highlight a hidden risk in domain fine-tuning: optimizing a model for domain knowledge can unintentionally break its adherence to strict output protocols required by verification software. Measuring answer correctness alone will not catch these failures.

Because the source is an abstract, several details are not yet known. It does not specify which engineering standards or datasets were used, nor does it report the exact scores for the non-RAG configurations. It also remains to be seen whether this sharp drop in traceability generalizes to other model families or sizes beyond Qwen3-14B.
