---
title: Selected work
description: Insurance AI systems at Physicians Mutual, a public call coaching demo and research in human performance.
---

At Physicians Mutual, I build software for people who need to check the evidence behind a recommendation. Here’s what that looks like for investigators, licensed agents and service teams.

## Medicare claims review
{: #medicare-claims}

Which provider should an investigator review first? I built a system in Snowflake and Streamlit that combines supervised learning with anomaly detection to rank providers by risk. When use of a billing code spikes, an alert takes the investigator to the claims behind it.

## Insurance knowledge assistants

Does a product rule apply in this state? I designed Amazon Bedrock AgentCore assistants that help licensed agents and service representatives check the rule and find the supporting document. The assistants combine keyword and semantic search with tools that check state-specific rules.

For staff responding to regulators’ objections, I built a separate filing assistant that searches prior filings across states. For editors maintaining service resources, I delivered a working AgentCore prototype in two days.

## Call analysis and coaching

**Physicians Mutual pilot** · I built an event-driven workflow with Amazon S3, SQS and AWS Lambda to identify customer objections and coaching opportunities in transcripts. Processing averaged less than one cent per call.

**[CallLens public demo](/work/calllens/)** · Follow a coaching recommendation back to the call transcript. Explore model routing, evidence checks and a proposed release benchmark.

## [Automating paper claims](/work/claims/)

**Production ML** · A document classification and OCR pipeline saved 40 hours of manual work per week at Physicians Mutual.

## [Scoring leads in real time](/work/scoring/)

**Production services** · How I separated lead attributes from scoring to make a change in predictions easier to investigate.

## Research and teaching

- [Lane bias in elite swimming](/topics/lanebias/) · Could race times reveal a current? [Analysis on GitHub](https://github.com/brammerc/Pool_lane_bias)
- [The high-tech swimsuit era](/topics/suitbias/) · Using earlier Games to put the 2008 Olympics in context.
- [Measuring human performance](/teaching/) · Teaching graduate students to work from raw signals to reproducible reports.
