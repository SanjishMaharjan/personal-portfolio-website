---
title: Cloudflare Accelerates Post-Quantum Upgrades Ahead of 2027 Browser Deadlines
excerpt: Following disclosures of mathematical weaknesses in classical
  cryptography, Cloudflare is reissuing managed certificates and optimizing TLS
  library performance to prepare for upcoming browser restrictions.
date: 2026-12-11T16:25:57.138Z
author: Sanjish Maharjan
category: cybersecurity
tags:
  - Cryptography
  - Cybersecurity
  - Cloudflare
  - TLS
  - Post-Quantum
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Ahead of the deadline: How Cloudflare is upgrading your domain's
      cryptography"
    url: https://blog.cloudflare.com/pq-your-domain
    publisher: Cloudflare Blog
---

Following new disclosures regarding classical cryptography, Cloudflare announced a series of rapid cryptographic upgrades for sites proxied through its network. On December 2, 2026, the United States government urged organizations to expedite transitions to post-quantum cryptography (PQC). This call followed the discovery by artificial intelligence of mathematical weaknesses in classical algorithms that can be exploited without requiring a quantum computer. In response, major platforms, including Microsoft Windows, Google Chrome, and Microsoft Edge, set firm deadlines between February and March 2027 to reject certificate authority (CA) certificates using the P-256 elliptic curve.

## Reissuing managed certificates and optimizing performance

To prevent website service disruptions, Cloudflare is automatically reissuing all managed TLS certificates on the visitor-to-Cloudflare connection. The provider is moving both intermediate CA keys and leaf certificate keys from P-256 to P-384 elliptic curves. Although P-384 is not itself post-quantum, its longer key length provides a safety margin until a public post-quantum certificate system launches in early 2027. Cloudflare aims to finish reissuing over one hundred million certificates by January 15, 2027, ahead of the browser deadlines. Customers who manage their own uploaded certificates must replace P-256 CA chains manually before February 23, 2027.

Migrating to P-384 increases cryptographic signing costs on modern hardware. To mitigate latency and CPU overhead, Cloudflare developed x86-64 and Arm64 assembly optimizations for BoringSSL, introducing faster field arithmetic and constant-time inversion. In internal benchmarks, these updates made P-384 signing "14 times faster than its generic implementation." Cloudflare has submitted these contributions upstream to the BoringSSL project.

## Transport security and origin connections

On the transport layer, post-quantum encryption relies on the X25519MLKEM768 key agreement protocol within TLS 1.3. Because TLS 1.3 prevents downgrade attacks during handshake initialization, clients capable of PQC negotiate quantum-resistant encryption while legacy clients remain supported. Cloudflare reports that over 70 percent of browser traffic to its network currently utilizes post-quantum encryption. 

For origin connections, Cloudflare has supported post-quantum encryption and signatures since June 2026. However, most origin servers still lack PQC capabilities. Site administrators can enable post-quantum hybrid compliance mode over TLS 1.3 if their servers support it, or use Cloudflare Tunnel to protect legacy origins.

## Upcoming features and unknown factors

Cloudflare plans to introduce features allowing administrators to mandate post-quantum negotiation. Before the end of December 2026, Cloudflare will launch an option to block clients that fail to negotiate post-quantum TLS 1.3 connections. Additionally, Cloudflare is exposing the negotiated TLS key exchange group to Cloudflare Workers and Rulesets. This allows granular enforcement, such as requiring PQC specifically on sensitive authentication endpoints.

While post-quantum encryption is currently available, browser support for public post-quantum certificates remains in development. Operating systems and browsers are expected to launch trusted public PQC certificate systems in early 2027, making current P-384 reissuances an interim measure.
