---
title: Securing Agentic Skills with OCI Packaging and Signatures
excerpt: NVIDIA is publishing signed, OCI-packaged skills to help engineering
  teams verify the authenticity of AI agent plugins.
date: 2026-12-17T07:19:18.171Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - Security
  - DevOps
  - AI
  - Containers
  - Developer Tools
featured: false
status: published
origin: ai-assisted
sources:
  - title: Making Agentic Artifact Distribution More Secure with Verifiable,
      OCI-Packaged Skills
    url: https://developer.nvidia.com/blog/making-agentic-artifact-distribution-more-secure-with-verifiable-oci-packaged-skills
    publisher: NVIDIA Developer Blog
---

Installing plugins or skills for AI coding agents introduces new security considerations, as these extensions change the content the agent reads and executes. Because skills often contain executable scripts, engineering teams require verification mechanisms before approving them for use across development environments.

## Verifying Agent Artifacts

To address these security requirements, NVIDIA publishes signed skills packaged using the Open Container Initiative (OCI) standard. This approach allows teams to confirm the identity of the publisher, check that the files have not been modified since signing, and ensure developers deploy the exact version approved by their organization.

## Why Distribution Standards Matter

Using OCI packaging brings standard container ecosystem workflows to AI agent plugins. By signing these OCI-packaged skills, publishers provide cryptographic verification. This helps teams prevent tampering and avoid running unverified executable scripts inside their development workflows.

## Remaining Questions

The source does not specify the exact signing tools, registry platforms, or agent frameworks supported by NVIDIA's published skills, nor does it outline specific implementation steps for developer pipelines.
