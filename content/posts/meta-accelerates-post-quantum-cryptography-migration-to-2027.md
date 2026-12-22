---
title: Meta Accelerates Post-Quantum Cryptography Migration to 2027
excerpt: Meta is accelerating its post-quantum cryptography migration to finish
  by the end of 2027, citing recent AI-assisted cryptanalysis.
date: 2026-12-22T07:34:25.474Z
author: Sanjish Maharjan
category: cybersecurity
tags:
  - post-quantum cryptography
  - cybersecurity
  - encryption
  - Meta
featured: false
status: published
origin: ai-assisted
sources:
  - title: Accelerating Meta’s Migration to Post-Quantum Cryptography
    url: https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography
    publisher: Engineering at Meta
---

Meta announced it is accelerating its transition from classical-only public-key cryptography to vetted post-quantum cryptography (PQC), aiming to complete its planned mitigations by the end of 2027. According to Engineering at Meta, the decision follows recent progress in AI-assisted cryptanalysis that has narrowed the estimated security margins of current encryption standards.

## Why Meta is moving faster

Previously, PQC migration was largely treated as preparation for a distant future when quantum computers could break classical public-key algorithms. Meta notes that AI labs have recently improved understanding of the compute cost required to break these systems. While this does not mean current encryption can be broken today, Meta says it is a reason to shorten migration timelines rather than waiting for a quantum milestone.

Meta points to recent statements from ONCD, NSA, and CISA, as well as a joint Anthropic-OpenAI statement that acknowledged discoveries affecting "some cryptography currently in use" and called for faster modernization. According to ONCD, NSA, and CISA, these issues do not present an immediate and widespread threat. An independent CIRG assessment of Anthropic's lattice research also found the reported quantum attack impractical at current ML-KEM and ML-DSA parameters, recommending that migration continue.

## Shifting focus to authentication

Until now, Meta prioritized encryption to defend against store now, decrypt later (SNDL) attacks, in which adversaries record encrypted traffic today to decrypt it in the future. For example, WhatsApp already uses hybrid post-quantum protection at the transport layer and has begun rolling it out for end-to-end encryption in one-to-one messages, with more surfaces and platforms scheduled for the first half of 2027.

Meta is now bringing authentication—including certificates, credentials, and software signatures—forward alongside encryption. The company notes that a hybrid encrypted connection can still rely on a classical-only certificate, meaning key exchange protection does not automatically secure identity verification. Long-lived hardware with embedded trust anchors is a particular concern because it is much harder to update than a service library.

## Hybrids, agility, and internal tooling

Meta's approach centers on NIST-standardized algorithms—ML-KEM for key establishment and ML-DSA for digital signatures—deployed in reviewed hybrid implementations that combine classical and post-quantum protections. Where hybrids are not supported, such as in some PKI deployments, Meta may use a post-quantum algorithm on its own. Cryptographic agility, supported by shared APIs, versioned formats, and managed key rotation, allows Meta to swap algorithms without rebuilding applications, leaving room for alternatives like HQC and SLH-DSA.

To speed up adoption, Meta built internal tooling that scans its codebase daily for RSA and elliptic-curve cryptography, sets hybrid PQC as the default for new keys in its internal key store, and embeds PQC guidance into AI-assisted coding agents and code reviews. For systems where browsers, hardware modules, or partner services do not yet support hybrid PQC, Meta is temporarily moving from smaller elliptic curves like P-256 to larger ones like P-384.

## What remains uncertain

While Meta aims to complete its planned mitigations by the end of 2027, the timeline for external dependencies—such as partner services, browsers, and hardware modules that lack hybrid PQC support—remains unclear. It is also not yet known how future advances in AI-assisted cryptanalysis might further affect security margins or require shifts to non-lattice algorithms.
