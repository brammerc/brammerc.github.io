---
title: Scoring leads in real time
description: Deploying lead attribute and scoring services with FastAPI, Redis and Docker.
section: Work
flow:
  - [Incoming lead, "The request starts with the business information available when a prospective customer enters the process."]
  - [Attributes, "The attribute service supplies the model inputs. A change in the calculation can change a prediction even with the model held fixed."]
  - [Scoring, "The scoring service applies the trained model and returns a propensity score. Campaign performance needs its own evaluation."]
---

A propensity model can help a marketing team decide which prospective customers to reach. At Physicians Mutual I designed and built the process that made a score available when a lead came in.

## Where does the model begin?

A lead arrives as business data. A trained model expects a specific set of inputs. If the way an attribute is calculated changes, the same model can give a different answer.

I separated the work of providing lead attributes from the work of scoring them. That gave us a useful distinction when investigating a score. Did the inputs change, or did the model’s response to those inputs change?

Select a step to trace the request.

{% include flow.html %}

Separating the services introduces a network dependency. If a request is slow, I’d measure time spent waiting for attributes separately from model execution. [Read the decision record](/decisions/#ADR-003).

## From Python to production

I worked with scikit-learn and XGBoost for modeling and built the services with FastAPI and Redis. I packaged them in Docker containers and integrated them into production. Packaging the Python dependencies alongside each service made the runtime part of what we could maintain.

The result was a working real-time scoring process. Measuring its effect on a campaign would require a separate comparison of targeting strategies.

[More on the infrastructure and standards behind my work →]({{ '/resume/' | relative_url }})

