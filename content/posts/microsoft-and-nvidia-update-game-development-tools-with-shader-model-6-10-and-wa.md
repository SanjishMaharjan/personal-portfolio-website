---
title: Microsoft and NVIDIA Update Game Development Tools with Shader Model 6.10
  and WaveWorks 2.2
excerpt: Microsoft has released DirectX Agility SDK 1.621 with Shader Model
  6.10, alongside NVIDIA opening source code for WaveWorks 2.2.
date: 2026-12-16T12:25:58.096Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - graphics
  - game-development
  - nvidia
  - directx
  - hlsl
featured: false
status: published
origin: ai-assisted
sources:
  - title: "What’s New for Game Developers: DirectX Shader Model 6.10 and RTX Mega
      Geometry"
    url: https://developer.nvidia.com/blog/whats-new-for-game-developers-directx-shader-model-6-10-and-rtx-mega-geometry
    publisher: NVIDIA Developer Blog
---

NVIDIA has highlighted several new graphics development updates aimed at game creators working with neural rendering and complex environments. The announcements include the general availability of DirectX Linear Algebra in Microsoft's latest Agility SDK, the open-sourcing of NVIDIA WaveWorks 2.2, and technology details from recent game titles.

## Shader Model 6.10 and WaveWorks 2.2

Microsoft's DirectX Agility SDK 1.621 officially brings DirectX Linear Algebra to general availability within Shader Model 6.10. This integration allows developers to execute neural network operations directly inside High-Level Shader Language (HLSL) shaders on NVIDIA RTX GPUs, streamlining the implementation of machine learning models within graphics pipelines.

Alongside the SDK update, NVIDIA announced that NVIDIA WaveWorks 2.2 is now open source. WaveWorks is designed to help developers render realistic ocean and water surfaces in real-time applications.

## Why it matters

Bringing linear algebra support to HLSL shaders enables developers to build neural rendering techniques natively into their DirectX pipelines without relying on separate execution layers. By making DirectX Linear Algebra generally available, developers gain a standard interface for accelerating machine-learning-assisted rendering tasks on hardware that supports it.

Additionally, opening the source code for WaveWorks 2.2 provides graphics engineers with direct access to NVIDIA's simulation algorithms, allowing for deeper customization and integration into proprietary game engines.

## What is not yet known

Full performance benchmarks and specific hardware requirements beyond NVIDIA RTX GPUs for DirectX Linear Algebra in Shader Model 6.10 were not detailed in the announcement. Further technical specifics regarding the open-source release license for WaveWorks 2.2 and implementation details for RTX Mega Geometry also remain to be fully detailed.
