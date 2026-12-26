---
title: Automating paper claims
description: How document classification and optical character recognition reduced manual work at Physicians Mutual.
section: Work
flow:
  - [Scanned claim, "A page arrives as pixels. Its layout and the text on it carry different kinds of information."]
  - [Classification, "Convolutional networks supply image predictions. Logistic regression combines those predictions into a document label."]
  - [Text extraction, "OpenCV prepares the scan for Tesseract. Check extracted values against the page independently of its label."]
---

I led the automation of paper claims processing at Physicians Mutual. The pipeline I built saved **40 hours of manual work per week**.

## What can a scan tell us?

A scanned claim gives you an image. To make it useful for processing, I needed to answer two questions. What kind of document is this? What does it say?

Select each stage to explore the two tasks in this simplified view.

{% include flow.html %}

## Two different kinds of errors

For the first question, I used a stack of convolutional neural networks and logistic regression classifiers. That let me combine the predictions of image models into a document classification.

For the second, I used OpenCV to process the images and Tesseract for optical character recognition (OCR). This distinction matters when evaluating the pipeline. A page can be classified correctly even when the software misreads a digit. Checking the document label alone would miss that error.

The trade-off is an extra set of models to maintain. An OCR-only approach could use text to infer the document type, but then a hard-to-read scan could undermine both decisions at once.

## What changed

The weekly time saving measures the manual work the pipeline displaced. It doesn’t tell us the error rate for individual fields or how long a claim took from submission to payment.

## Reading paper claims

[Explore both illustrated series](/writing/claims/) on the CMS-1500 and UB-04, or [follow a synthetic claim through the AWS demo](/writing/claims/claimlens-aws.html).

[Next case study · Scoring leads in real time →]({{ '/work/scoring/' | relative_url }})

