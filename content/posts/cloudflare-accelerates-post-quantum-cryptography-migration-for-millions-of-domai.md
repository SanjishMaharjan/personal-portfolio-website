---
title: Cloudflare Accelerates Post-Quantum Cryptography Migration for Millions
  of Domains
excerpt: Cloudflare is reissuing over 100 million managed certificates and
  introducing stricter post-quantum TLS options following new browser and OS
  cryptographic deadlines.
date: 2026-12-12T15:37:08.940Z
author: Sanjish Maharjan
category: cybersecurity
tags:
  - Cybersecurity
  - Cryptography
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

Following the discovery of AI-identified mathematical weaknesses in classical cryptography, technology vendors and government agencies are speeding up the transition to post-quantum cryptography (PQC). The weaknesses, disclosed to the U.S. government on December 2, 2026, allow classical cryptographic algorithms to be compromised without requiring a quantum computer. In response, browser vendors and operating systems announced strict deprecation timelines for classical keys, prompting Cloudflare to accelerate cryptography upgrades across its network.

Major platforms, including Windows, Chrome, and Edge, announced that they will reject certificate authority (CA) keys using the P-256 elliptic curve in early 2027. Specifically, Windows will distrust P-256 CAs on February 23, 2027, while Chrome and Edge will follow suit on March 15, 2027.

## How Cloudflare is handling visitor connections

To prevent website outages, Cloudflare is reissuing all managed certificates on the visitor-to-Cloudflare leg of its network by January 15, 2027. This process affects over 100 million certificates. Cloudflare is shifting both CA keys and leaf certificate keys from P-256 to P-384.

While P-384 is not post-quantum, its longer key length offers an intermediate security margin until public post-quantum certificate systems become viable in early 2027. Site owners using Cloudflare-managed certificates require no manual intervention. However, organization administrators who upload custom certificates must replace any P-256 CA chains themselves prior to the February 23, 2027 deadline.

## Performance optimizations and origin security

A primary challenge of moving to P-384 is that ECDSA signing operations require substantially higher CPU usage. To offset connection latency and hardware strain, Cloudflare authored x86-64 and Arm64 assembly optimizations for BoringSSL. In internal benchmarks, these field arithmetic and constant-time inversion changes made P-384 signing 14 times faster than the baseline implementation. Cloudflare has submitted these patches upstream for community review.

For encryption, post-quantum safety relies on TLS 1.3 key exchange mechanisms such as X25519MLKEM768. The symmetric encryption used during the TLS record layer is already considered post-quantum secure. On the backend, Cloudflare has supported post-quantum encryption and certificates for origin connections since June 2026. For legacy origin servers that cannot natively support PQC, operators can use Cloudflare Tunnel to wrap origin traffic in a secure connection.

## Controls and upcoming capabilities

Cloudflare is adding granular rules for engineers managing TLS traffic. By the end of December 2026, Cloudflare will allow site administrators to strictly block clients that fail to negotiate TLS 1.3 with post-quantum encryption.

Additionally, Cloudflare is exposing the negotiated TLS key exchange group inside Rulesets and Cloudflare Workers. This allows developers to enforce post-quantum rules on specific paths, such as authentication routes, or prompt users with outdated browsers to upgrade without blocking whole hostnames at the handshake level.

## What remains unknown

While post-quantum key agreement algorithms are already live in standard browsers, public post-quantum certificate systems for authentication on the open web are still under active development. Ecosystem-wide trust for fully post-quantum CAs is expected in early 2027, but finalized implementation details across all client operating systems remain pending.
