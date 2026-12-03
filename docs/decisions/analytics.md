# D5a · Analytics

Written by: Casper (English version: Gilles)

## The question

Do students find the methods and the mentor-meeting page, and which devices do they use?

## Options considered

No analytics: simple, but no signal about use. Vercel: fits our hosting. Matomo: extra maintenance of our own.

## The decision

Decided on 24 November 2026: Vercel Web Analytics for page views, without paid custom events.

The question: do students find the methods and the mentor-meeting page, and on which devices do they look at them? No analytics is the simplest but gives no signal about use. Vercel fits our hosting and works without tracking cookies. A self-hosted Matomo needs extra maintenance outside our scope.

`NEXT_PUBLIC_ANALYTICS=vercel` is set in .env.production. `SiteAnalytics` removes query parameters and fragments before sending, so that search terms are not sent. Tokens are never in URLs. If needed, we count appointments in our own CMS; no names, joining codes or personal access codes go to analytics. A visit to /afspraak does not prove a completed transaction.

## Why

Page views are enough for our current question and need no analytics server of our own.

## Consequences

According to the documentation we read, Hobby has 50,000 events per month shared across projects, one month of retention and no custom events. We do not upgrade automatically. When we reach the limit or our goal changes, we reconsider this choice. The privacy text mentions the external processing.

## Facts read on

Sources, read on 24 November 2026: [Vercel Analytics limits](https://vercel.com/docs/analytics/limits-and-pricing), [Privacy](https://vercel.com/docs/analytics/privacy-policy), [beforeSend](https://vercel.com/docs/analytics/redacting-sensitive-data).

## Review when

When our plans change, when we reach the limits, or when we need to measure conversions. The dashboard check is recorded in D6; no conclusions about real users yet.
