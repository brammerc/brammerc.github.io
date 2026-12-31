---
layout: page
section: Writing
title: Which claims would you open first?
permalink: /writing/medicare-claims-review/
description: A provider moves up the risk list. How does an investigator get from that ranking to the claims worth reading?
tags: [Machine learning, Medicare claims]
last_modified_at: 2026-12-30 18:00:00 -0600
---

Suppose I handed you a list of providers in order of the likelihood that you’d want to review their Medicare claims. You pick the first name on the list. I hand you several thousand claims.

How much work have I saved you?

I’ve helped you decide whose claims to look at. I’ve left you with the question of which one to open first.

## Two questions for the model

In the Medicare fraud detection and triage system I built at Physicians Mutual, I combined supervised learning and anomaly detection to rank providers for review. The two approaches let me ask different questions.

- How much does this pattern resemble cases we’ve seen before?
- How unusual is the pattern, even if I can’t give you a good example of a previous case that looks like it?

A high ranking gives an investigator a place to start. It still leaves us a long way from explaining what happened.

## Show me the claims

Suppose a provider billed a particular code 10 times last month and 40 times this month. I’ve made up the numbers. The increase sounds impressive. What happened to the number of patients the provider saw?

That’s the sort of question I’d like an investigator to be able to pursue while looking at the change. In the system I built with Snowflake and Streamlit, an alert about a spike in the use of a billing code links to the underlying claims.

Now I can hand you the 40 claims that prompted the question. You may have a perfectly good explanation for all 40. Either way, we’ve made some progress on which ones to open first.
