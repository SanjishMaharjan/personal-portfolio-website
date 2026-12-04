---
title: Cloudflare Accelerates Full Post-Quantum Cryptography Timeline to 2027
excerpt: Cloudflare has brought forward its goal to achieve post-quantum
  security across all products and infrastructure from 2029 to 2027.
date: 2026-12-04T09:30:51.778Z
author: Sanjish Maharjan
category: cybersecurity
tags:
  - Cybersecurity
  - Cryptography
  - Post-Quantum
  - Cloudflare
  - Infrastructure
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027"
    url: https://blog.cloudflare.com/project-quantum-leap
    publisher: Cloudflare Blog
---

Cloudflare has announced an accelerated schedule for Project Quantum Leap, aiming to make all of its products and internal infrastructure fully post-quantum resilient by the end of 2027. The company had previously targeted 2029 for completing this transition, but brought the date forward by two years following internal risk assessments, advances in artificial intelligence research, and a joint guidance statement issued by the National Security Agency, the Cybersecurity and Infrastructure Security Agency, and the Office of the National Cyber Director.

## Shift from encryption to authentication

Cloudflare began deploying post-quantum cryptography in 2016 and currently protects 73 percent of browser-generated traffic to its network using post-quantum encryption. However, these encrypted connections still rely on classical RSA or elliptic curve cryptography for authentication. According to Cloudflare, prioritizing encryption was intentional: adversary actors can record encrypted traffic today and store it to decrypt later when quantum capabilities emerge. Conversely, compromising authentication mechanisms in the future does not retroactively expose historical traffic data.

To address the authentication layer, Cloudflare is focusing on post-quantum certificates and digital signatures. The company is advancing the deployment of Merkle Tree Certificates (MTCs), designed to overhaul the WebPKI architecture. Following a pilot with Google Chrome, Cloudflare plans to issue post-quantum MTCs to proxied hostnames at no additional charge starting in early 2027.

## Key milestones and ecosystem dependencies

The accelerated roadmap outlines four major technical phases. By the end of 2026, Cloudflare intends to update core system components, including its internal certificate authority, to support post-quantum cryptography. In the first quarter of 2027, the company plans to begin issuing MTC certificates. By the second quarter of 2027, internal and external interfaces will support post-quantum JSON Web Tokens (JWTs) as well as post-quantum TLS and SSH connections. By the end of 2027, Cloudflare aims to migrate all internal systems and products while mandating post-quantum security for its critical third-party vendors.

While Cloudflare provides post-quantum encryption by default for client connections and supports post-quantum options through Cloudflare Tunnel and its SASE platform, complete post-quantum security across the web remains incomplete. Because cryptographically secured protocols involve multiple parties, Cloudflare noted that full protection requires broader ecosystem adoption, including third-party software vendors, open-source maintainers, and standards organizations upgrading their respective systems.
