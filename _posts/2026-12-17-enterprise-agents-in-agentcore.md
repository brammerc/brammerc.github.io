---
layout: page
section: Writing
title: Enterprise agents in Amazon Bedrock AgentCore
permalink: /writing/enterprise-agents-in-agentcore/
description: An insurance agent asks whether a product rule applies in a particular state. What should the assistant look up, check and cite?
tags: [AI engineering, AgentCore]
last_modified_at: 2026-12-30 18:00:00 -0600
---

Suppose a licensed insurance agent asks whether a product rule applies in Nebraska. The assistant finds the right product, quotes the rule word for word and provides a link to the document.

You follow the link. At the top of the page, in fairly large type, is the word *Iowa*.

How much credit would you give the assistant for getting the quotation right?

I’ve made up the example. It illustrates a distinction that mattered when I designed knowledge assistants for licensed agents and service representatives at Physicians Mutual.

## What can a search tell us?

In the [state filing assistant](/writing/state-filing-assistant/), a response from another state might be exactly what I’d hoped to find. It could give me a useful precedent to examine. In our Nebraska example, I still owe the agent an answer about Nebraska.

For the assistants I designed with Amazon Bedrock AgentCore, I combined hybrid search with tools to check state-specific product rules. Here’s how I’d explain the division of labor to someone reviewing an answer.

| Question | What I’d look for |
|---|---|
| Did we find the right material? | A match on the product name or identifier, along with passages that address the question in the agent’s own words. |
| Does the rule apply here? | A check for the product and state the agent actually asked about. |
| Can I verify the answer? | A citation that takes me to the passage supporting the answer for that state. |

One test I’d run is to keep the product and the wording of the question fixed and change just the state. I’d pick a pair of states where I already knew the rules differed. Then I’d check both the answer and the document the assistant sent me to.

## Who wrote the page?

There’s another person involved in our little exercise. Someone had to write the resource the representative consults.

I built a working prototype of an editorial assistant in two days using AgentCore in an AWS development environment. It helped editors create and update online resources for service representatives. For an editor, I’d change the test. Give the assistant an existing page and a change that applies to one state. Which sentences did it revise? Which ones did it leave alone?

I’d pay particular attention to what happened to the paragraph about Iowa.
