---
title: How double encryption slowed down our search engine
date: "2025-07-07"
description: Our disks passed the standard benchmarks. Replaying index updates showed us why Azure search nodes were still waiting on I/O.
featured: true
event: Algolia DevCon
video: XVkd2yVeev0
tags: [Search, Azure, Performance]
---

The disk benchmarks looked fine. That was the most inconvenient result we could have gotten.

At Algolia, a search node has to reload an index into memory when the data changes. Some of those files are several gigabytes long. On Azure, our nodes were spending so much time waiting for those reads that we had to add dozens of machines to keep up.

We had a useful comparison. On AWS, a remote volume kept up with the work. On Azure, a local SSD struggled. Yet when we ran `fio` against both, each delivered the performance we’d provisioned.

## What was the benchmark missing?

Think about an index update from the disk’s point of view. One container downloads the new data and writes it in 4 MB chunks. Another container reads from that same disk to load the index. The timing of those two operations matters.

Our internal test framework could reproduce the slowdown. The next challenge was to give a Microsoft engineer a way to see it without deploying Algolia’s search engine. We reduced the problem to a small workload that mimicked how the two containers shared the disk.

## One switch, a very different result

On the same Azure VM family, we ran that workload with and without Encryption at Host. Here’s what happened to **read latency** in the reproduction.

| Host encryption | Average | 99th percentile |
| --- | ---: | ---: |
| On | 1.6 s | 6.3 s |
| Off | 643 ms | 1.9 s |

Those are disk reads in a test, not customer search response times. The gap was large enough to give us a concrete question for Microsoft. What was happening to each read on its way from the disk to the application?

## The layer we couldn’t see

Microsoft reproduced the issue. The temporary disks on the VMs we were using already had hardware encryption. Enabling host encryption added a second pass over the same data.

Once we addressed the duplicate work, we could retire the extra nodes. CPU was once again the resource that limited how much search traffic we could serve.

The part I’d repeat in another investigation is building the smallest possible reproduction **for the person who can fix the problem**. That person needed a workload they could run on their own machines, change one setting, and immediately see the difference.

[Read my original Algolia article, including the benchmark setup and kernel experiments](https://www.algolia.com/blog/engineering/unintended-double-encryption).
