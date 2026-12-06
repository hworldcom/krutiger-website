# Office campaign

The standalone landing page is `/office` (German) and `/office/en` (English).
Its own root layout provides the approved compact header and footer, separate
from the public website shell. It is intentionally absent from `siteRoutes`,
all public navigation, promotions, homepage buttons, and the sitemap. Both
languages return `noindex, nofollow` metadata. Crawlers can fetch the page to
read that directive; this is an unlisted page, not authenticated access.

The approved campaign copy lives in `src/content/office.ts`. The supplied gym
photo is `public/images/office/gym.jpg`. Classes and Open Gym are advertised
Monday to Friday until 16:00. Specific class times remain in the live schedule.

The four approved terms/prices are isolated in
`src/lib/bsport/office-memberships.ts`: 24 months / €69, 12 months / €79,
6 months / €89 and 3 months / €99 per month. These products are not included in
the regular membership catalogue or Sanity membership cards.

## bsport checkout links

The gym supplied these dedicated Early Bird Unlimited subscriptions on
6 December 2026. Both languages use the same corresponding checkout URLs:

| Contract length | bsport subscription ID |
| --------------- | ---------------------- |
| 24 months       | 56149                  |
| 12 months       | 56148                  |
| 6 months        | 56147                  |
| 3 months        | 56146                  |

Each card links to
`https://backoffice.bsport.io/checkout/6720/subscription/<ID>?force=true`
and displays its localized purchase label. The primary trial and schedule
actions still link to their existing localized website routes. Actual product
conditions, payments and eligibility restrictions remain managed in bsport.

If a checkout URL is temporarily removed from `officeMemberships`, that card
falls back to an email enquiry with its contract length in the subject.

Do not add an incoming `/office` link to the public website when maintaining
these checkout URLs.
