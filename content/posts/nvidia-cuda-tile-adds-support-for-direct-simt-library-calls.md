---
title: NVIDIA CUDA Tile Adds Support for Direct SIMT Library Calls
excerpt: CUDA 13.5 allows developers to combine tile-based GPU kernels with
  traditional SIMT device library calls in a single kernel.
date: 2026-12-04T09:30:51.778Z
author: Sanjish Maharjan
category: developer-tools
tags:
  - CUDA
  - NVIDIA
  - GPU
  - Developer Tools
  - Parallel Computing
featured: false
status: published
origin: ai-assisted
sources:
  - title: Combine Tile Code and SIMT Library Calls in One Kernel with NVIDIA CUDA
      Tile
    url: https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile
    publisher: NVIDIA Developer Blog
---

NVIDIA has updated CUDA Tile to allow tile-based GPU kernels to make direct SIMT (single instruction, multiple threads) library device function calls. The feature, released alongside CUDA 13.5, addresses a previous restriction that prevented mixing high-level tile operations with standard SIMT function calls in the same kernel.

## How CUDA Tile handles SIMT calls

CUDA Tile is a programming model that permits developers to author GPU kernels by manipulating tiles of data rather than writing logic directly for individual threads. In this model, code loads an entire tile of data, performs operations on the tile as a single unit, and writes the output back to memory. The underlying compiler automatically manages hardware resources, mapping the high-level tile instructions down to threads, shared memory allocations, and Tensor Core operations.

Prior to CUDA 13.5, developers using CUDA Tile could not directly invoke traditional SIMT library device functions within their tile kernels. The update removes this boundary, enabling kernels to blend tile-level data manipulation with fine-grained SIMT library routines in a unified execution flow.

## Why the update matters

By allowing developers to write GPU kernels "in terms of tiles instead of threads" while retaining access to existing SIMT libraries, the update simplifies hardware management. Developers can leverage compiler-automated shared memory handling and Tensor Core mapping for tile operations without losing access to established SIMT device functions.

## What remains unknown

The source does not specify performance implications, memory overhead, or detailed API signatures for invoking SIMT functions within tile code. It is also unclear whether specific hardware generations or CUDA architectures are required to use CUDA 13.5's tile updates.
