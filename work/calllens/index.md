---
title: CallLens
description: An insurance call analysis and coaching demo with traceable evidence and model evaluation.
section: Work
flow:
  - [Transcript, "An S3 upload queues work in SQS. A Lambda function masks personal details and assigns each speaker turn an ID."]
  - [Analysis, "LangGraph selects extraction tasks, runs them concurrently and stores a structured result in S3. A queue hands that result to coaching."]
  - [Coaching, "The coaching workflow checks the contract and compliance risks, builds a practice plan and validates the evidence paths."]
  - [Review, "The read-only dashboard joins the plan to the call. A reviewer can follow a finding to the relevant speaker turns."]
---

If a coach tells a representative they missed a customer’s objection, can the representative see exactly where it happened? I built CallLens to make that question easy to answer.

## One call, one account of what happened

In this public insurance demo, a reviewer needs to distinguish what was said from what a model recommends doing differently. I split the AWS workflow into analysis and coaching. Select a stage to inspect the handoff.

{% include flow.html %}

The coaching service works from the structured findings. That keeps the advice traceable, but an objection that analysis missed stays invisible to the coach. [Read the evidence decision](/decisions/#ADR-002).

## What changes on Google Cloud?

In the [Google Cloud demo](https://github.com/brammerc/call-intel-gcp-demo), Cloud Run workers reuse the analysis and coaching engines with their built-in storage disabled. Pub/Sub carries the handoff. Firestore reports progress while Cloud Storage holds the original results. This keeps the prompts and evidence rules consistent across clouds at the cost of maintaining two sets of integration code.

## Outcome and limits

The [CallLens dashboard](https://github.com/brammerc/call-intelligence-ui) connects an individual finding to the transcript and displays baseline and candidate reports. The [analytics release workflow](https://github.com/brammerc/call-transcript-analytics) can move the evaluation candidate independently of production. The [coaching service](https://github.com/brammerc/telesales-coaching-intelligence) checks the evidence behind its recommendations. These are working demo capabilities. I haven’t established an improvement in sales or call quality.

## How I’d evaluate a release

I’d replay a fixed set of reviewed calls through both versions, including short calls, ambiguous objections and disclosures that come late in the conversation.

- **Grounding.** Count recommendations with missing references. Have reviewers check a sample of valid references for unsupported claims, since a real quote can still be misinterpreted.
- **Risk.** Compare missed flags against reviewer labels. Investigate each new miss before promotion. A human reviewer decides how to handle a flagged call.
- **Latency and cost.** Compare the 95th percentile of upload-to-result time and model spend per completed call by transcript length. Include retries. A cheaper run that silently skips hard cases would fail this comparison.

[Why some models see only part of a call →](/decisions/#ADR-001)
