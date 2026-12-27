---
title: Writing & publications
description: Illustrated guides to paper claims, software architecture notes and swimming research by Chris Brammer.
---

For my engineering writing, start with the [architecture decision records](/decisions/) and the [CallLens evaluation plan](/work/calllens/#how-id-evaluate-a-release).

## Reading paper claims

[Explore both illustrated series](/writing/claims/) on the CMS-1500 and UB-04, or [follow a synthetic claim through the AWS demo](/writing/claims/claimlens-aws.html).

- [CMS-1500 · From scan to fields](/writing/claims/from-scan-to-fields.html)
- [UB-04 · Reading a hospital bill](/writing/claims/reading-the-ub04.html)

## Research essays

I started Swim Performance Analytics to share the methods and questions behind my work in sport.

- [Lane Bias in Elite-Level Swimming · All six essays](/topics/lanebias/#series)
- [The problem of pool currents]({{ '/topics/lanebias/introduction.html' | relative_url }})
- [The bodysuit problem]({{ '/topics/suitbias/introduction.html' | relative_url }})

## Article archive

{% for post in site.posts %}{% unless post.series == "Lane Bias in Elite-Level Swimming" %}
[{{ post.title }}]({{ post.url | relative_url }}) · {{ post.date | date: "%B %d, %Y" }}  
{{ post.description }}
{% endunless %}
{% endfor %}

## Selected publications
{: #publications}

[Lane bias in elite-level swimming competition](https://pubmed.ncbi.nlm.nih.gov/27019224/)  
C. Brammer, A. Cornett & J. Stager (2017). *Journal of Sports Sciences*, 35(3), 283–289.

[Current Controversy: Analysis of the 2013 FINA World Swimming Championships](https://pubmed.ncbi.nlm.nih.gov/25003776/)  
A. Cornett, C. Brammer & J. Stager (2015). *Medicine & Science in Sports & Exercise*, 47(3), 649–654.

[Beyond the “High-Tech” Suits: Predicting 2012 Olympic Swim Performances](https://doi.org/10.1080/1091367X.2012.700253)  
C. L. Brammer, J. M. Stager & D. A. Tanner (2012). *Measurement in Physical Education and Exercise Science*, 16, 183–193.
