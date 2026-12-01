---
title: How Vision Transformers read an image
excerpt: A Vision Transformer never sees pixels the way a convolution does. It sees a sentence of patches. Here is what that means, with the shapes worked out.
date: 2026-12-01
category: computer-vision
tags: [Vision Transformers, Attention, PyTorch]
featured: true
status: draft
origin: ai-assisted
sources:
  - title: "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale"
    url: https://arxiv.org/abs/2010.11929
    publisher: arXiv
  - title: Attention Is All You Need
    url: https://arxiv.org/abs/1706.03762
    publisher: arXiv
---

A transformer expects a sequence of vectors. An image is a grid of pixels. The central step in a Vision Transformer is the conversion from one to the other, and it is simpler than it sounds: cut the image into squares and flatten each one.

## From pixels to patches

Take a 224 by 224 RGB image and a patch size of 16. The image divides into 14 rows and 14 columns, which gives 196 patches. Each patch holds $16 \times 16 \times 3 = 768$ numbers.

In general, for an image of height $H$, width $W$, and patch size $P$:

$$
N = \frac{H \cdot W}{P^2}
$$

A learned linear layer maps every flattened patch to the model dimension $D$. In practice this is written as a convolution whose kernel and stride both equal the patch size.

```python
import torch
from torch import nn

class PatchEmbedding(nn.Module):
    def __init__(self, patch=16, channels=3, dim=768):
        super().__init__()
        self.project = nn.Conv2d(channels, dim, kernel_size=patch, stride=patch)

    def forward(self, x):                # (B, 3, 224, 224)
        x = self.project(x)              # (B, 768, 14, 14)
        return x.flatten(2).transpose(1, 2)  # (B, 196, 768)
```

## Why position has to be added

Self-attention has no built-in notion of order. Shuffle the patches and each output vector is the same, just shuffled too. The model therefore adds a learned position embedding to every patch, so that location becomes part of the content.

### The class token

One extra learned vector is placed at the front of the sequence. It belongs to no patch. After the last layer, its output is used for classification.

| Stage | Shape per image |
| --- | --- |
| Input image | 3 × 224 × 224 |
| After patch embedding | 196 × 768 |
| With class token | 197 × 768 |
| Classifier input | 768 |

## What attention does with the patches

Each patch produces a query, a key, and a value. Attention compares every query with every key and uses the result to mix the values:

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

> Every patch can look at every other patch from the very first layer.

A convolution builds up that reach gradually. The price of reaching everything at once is a cost that grows with the square of the number of patches, so halving `patch` makes four times as many patches and roughly sixteen times as much attention work.

## What this trades away

Convolutions assume that nearby pixels are related and that a pattern means the same thing wherever it appears. A Vision Transformer has to learn most of that from data. The original paper found that it trailed comparable convolutional networks on mid-sized datasets, and matched or passed them when pre-trained on much larger ones.
