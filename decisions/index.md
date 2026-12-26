---
title: Architecture decisions
description: Three retrospective architecture decision records on model routing, grounding and serving predictions.
---

These are retrospective records of choices in my projects. I’ve included the alternatives I’d compare today and the checks I’d use to catch a bad trade-off.

{% for record in site.data.records %}
## {{ record.title }}
{: id="{{ record.id }}" }

**{{ record.id }}** · [Related case study]({{ record.url | relative_url }})

{{ record.context }}

**Decision.** {{ record.decision }}

**Consequences.** {{ record.consequence }}

{% endfor %}
