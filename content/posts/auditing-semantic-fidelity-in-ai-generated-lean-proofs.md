---
title: Auditing semantic fidelity in AI-generated Lean proofs
excerpt: Researchers audited 45 declarations from Anthropic's Lean formalisation
  of Fermat's Last Theorem to test whether AI-generated formal objects match
  their intended mathematics.
date: 2026-12-14T15:40:14.959Z
author: Sanjish Maharjan
category: artificial-intelligence
tags:
  - artificial intelligence
  - formal verification
  - Lean
  - autonomous formalisation
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Auditing Semantic Fidelity in Autonomous Formalisation: Evidence from
      Anthropic's Lean Mechanisation of Fermat's Last Theorem"
    url: https://arxiv.org/abs/2612.17398
    publisher: arXiv cs.AI
---

A new arXiv paper examines a core assurance question in large-scale autonomous formalisation: even when an AI-generated proof is formally correct, do its intermediate formal objects actually represent the mathematics they are intended to capture? To investigate this, the authors conducted a semantic-fidelity audit of selected declarations from Anthropic's Lean formalisation of Fermat's Last Theorem.

## How the audit works

The researchers developed an audit protocol using two exploratory cases, then froze the protocol and applied it prospectively to three additional pilots and a fixed-seed, heuristic-stratified extension of 40 anchor declarations. Across these 45 cases in the frozen primary record, the audit evaluated five dimensions: statement, assumption, definitional, bridge, and use fidelity.

To test consistency across AI systems, the authors ran a cross-provider reassessment on ten extension cases. Claude reassessed the ten cases with the primary classifications withheld, though the semantic contracts were shared. Google Gemini then reassessed the same ten cases with both earlier label sets withheld.

## What the audit found

All 45 cases in the frozen primary record scored below severity 2. Within the 40 extension cases, 33 were rated N/0 and seven received historical severity 1. According to the paper, those seven cases were mostly flagged for legibility, provenance, or interface presentation rather than an established semantic mismatch. No workflow identified a severity-3-or-4 discrepancy.

In the ten-case cross-provider check at the severity-2 threshold, primary-Claude agreement was 9/10, primary-Gemini agreement was 10/10, and Claude-Gemini agreement was 9/10, with all three agreeing in 9/10 cases. The single threshold disagreement occurred in Audit 12, where the primary audit and Gemini rated an unused absolute-irreducibility premise as A/1, while Claude rated it A/2.

## Why it matters

For software engineers and researchers working with automated theorem proving, proof checking alone does not guarantee that a formalisation captures the right mathematical concepts. Auditing intermediate declarations helps separate minor presentation or provenance issues from genuine semantic mismatches. The authors note that Gemini's handling of historical severity-1 cases supports separating auxiliary legibility and provenance observations from semantic severity.

## What is not yet known

The authors highlight several limits to what this study can establish. While cross-provider reassessment reduces one concern about organisational independence, it remains contract-shared and author-supervised rather than an independent human replication. Furthermore, the case study has no independently fixed material-positive control, so the paper reports case-level calibration rather than prevalence, sensitivity, or false-negative rates.
