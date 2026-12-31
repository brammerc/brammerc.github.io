---
layout: page
section: Writing
title: Haven’t we answered that objection before?
permalink: /writing/state-filing-assistant/
description: Finding a similar insurance filing is useful. Finding the passage that explains why the earlier response worked takes another step.
tags: [AI engineering, State filings]
last_modified_at: 2026-12-30 18:00:00 -0600
---

Have you ever spent more time looking for an answer you know you’ve written than it would have taken you to write it again?

Suppose a state insurance regulator raises an objection to a filing. You remember addressing much the same question in another state. You can even picture the paragraph you wrote. Which words would you type into the search box?

## What do you remember?

If you remember a form number or a distinctive phrase, I’d like to use it. If all you remember is what the regulator wanted clarified, insisting on an exact match could make the best example very difficult to find.

That’s why I designed both keyword and semantic search for a state filing assistant at Physicians Mutual. One lets us look for the words we remember. The other helps us find passages that address a similar issue in different language.

## Which part would you reuse?

Imagine that the search turns up two responses. One uses almost exactly the same words as the new objection but concerns a different product. The other uses different words and describes the provision you’re trying to explain.

I’d want to read the objection that prompted each response. I’d also want the wording of the provision in front of me before borrowing a sentence from either one.

The assistant uses retrieval-augmented generation to help staff draft a response from prior filings. The distinction I care about is a small one. “We’ve answered that question before” is a reason to go looking for the answer. Whether we’d give the same answer today is a separate question.
