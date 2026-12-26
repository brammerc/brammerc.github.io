---
title: Measuring human performance
description: How KINS 580 at Humboldt State paired physiological instrumentation with R programming and reproducible research.
---

In 2018, as a lecturer at Humboldt State University, I taught **KINS 580, Measurement of Human Performance**. I ran much of the graduate course as a lab. Students followed a measurement from the instrument that produced it to the conclusion they could defend.

We studied how sensors convert physical changes into electrical signals and how sampling turns those signals into numbers. I paired that work with programming so students could see what each choice meant for their analysis.

## Getting started in R

I started with the interactive *swirl* exercises in RStudio. Students could try a command and get feedback immediately. We then used a table of NFL quarterback salaries and performance to explore data types and structures. Before asking how pay related to performance, students had to work out what each column contained and how R represented it.

## Where does an exhalation begin?

A spirometer recorded airflow 500 times per second. In the forced vital capacity assignment, students summarized flow and volume, plotted the maneuver and identified the highest and lowest lung volumes. The difference gave them the volume of air expelled in a full forced breath.

Then I asked how much air came out in the first second. A short pause after inhaling makes the time of peak volume a questionable starting point. Students had to connect the shape of the trace to what the person actually did and show their calculations in R Markdown.

## A project someone else could repeat

For the capstone, students chose a question and a dataset they had permission to share. They explored the data and wrote an R Markdown report for readers unfamiliar with the topic. They supplied the source notebook, rendered HTML and supporting files so a classmate could reproduce the analysis.

An eight-minute presentation required a different decision. Which results did the audience need to see to understand the answer?

## Teaching colleagues

At Indiana University I coordinated exercise physiology labs and taught biomechanics labs. Later, at Physicians Mutual, I taught Python and Docker workshops and mentored colleagues on reusable ML pipelines. I keep coming back to a practical test of my teaching. Can someone else run the work, explain it and change it when the question changes?
