---
title: Kubernetes v1.38 Brings Workload-Aware Scheduling Core to Beta
excerpt: Kubernetes v1.38 advances topology-aware scheduling and
  CompositePodGroups to beta, unifying group scheduling capabilities for batch
  and AI workloads.
date: 2026-12-18T06:36:39.004Z
author: Sanjish Maharjan
category: cloud-devops
tags:
  - Kubernetes
  - Cloud Native
  - DevOps
  - Containers
featured: false
status: published
origin: ai-assisted
sources:
  - title: "Kubernetes v1.38: Workload-Aware Scheduling Core Is Now Beta"
    url: https://kubernetes.io/blog/2026/12/17/kubernetes-v1-38-workload-aware-scheduling
    publisher: Kubernetes
---

Kubernetes v1.38 marks a key milestone for batch processing and AI/ML training workloads by bringing the entire Workload-Aware Scheduling (WAS) core to Beta. Building on gang scheduling and workload-aware preemption introduced in v1.37, the v1.38 release promotes topology-aware scheduling and the CompositePodGroup API to Beta. These updates give workload controllers a standardized foundation to schedule, place, and preempt Pod groups as single units.

## Core scheduling enhancements

Under the WAS architecture, kube-scheduler treats collections of Pods as single units rather than evaluating each Pod independently. Several core mechanics have been updated in v1.38:

- **Configurable feasibility checks**: The `PlacementFeasible` extension point can now be configured within `KubeSchedulerConfiguration`. The `GangScheduling` plugin uses `PreEnqueue` and `PlacementFeasible` rather than `Permit` to check if a group meets minimum count thresholds before proceeding.
- **Victim-aware preemption ranking**: When searching for space to place a preemptor group, `DefaultPreemption` ranks candidate nodes by preemption cost prior to filtering and scoring individual Pods. Nodes requiring zero evictions or those already containing condemned victims rank highest, followed by nodes ordered by disruption budget violations, victim priorities, and victim group sizes. `DefaultPreemption` also adopts the `Reserve` extension point to track condemned victims.
- **Consolidated error reporting**: Scheduling failure details no longer repeat on every individual Pod. Instead, a Pod's condition references its group, while detailed failure states are recorded once in the `PodGroupInitiallyScheduled` condition of the PodGroup. A new `PodGroupError` reason identifies configuration errors such as mismatched scheduler names, priorities, or preemption policies.

## Controller integration and upgrade requirements

Shared building blocks for controller authors have moved to `scheduling.k8s.io/v1`. The Job controller integration (KEP-5547) graduates to Beta, while the Deployment controller integration (KEP-6276) debuts in Alpha under the `WorkloadWithDeployment` feature gate.

All WAS feature gates—including `GenericWorkload`, `TopologyAwareWorkloadScheduling`, and `CompositePodGroup`—and the `scheduling.k8s.io/v1beta1` API group remain disabled by default in v1.38. When upgrading from v1.37, custom `KubeSchedulerConfiguration` files that list `GangScheduling` under `plugins.permit.enabled` must be updated to remove that entry, or kube-scheduler will fail to start. Additionally, metrics monitoring tools must update queue entity queries, as the `type` label has been renamed to `entity`.

## Delayed general availability

The Kubernetes project originally planned to graduate gang scheduling, workload-aware preemption, and the Workload and PodGroup APIs to General Availability (GA) in v1.38. However, with preemption development still in progress, these capabilities remain in Beta for this release, with full GA targeted for Kubernetes v1.39.
