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

## Add bsport links later

Until verified Early Bird checkout URLs are supplied, every membership card
links to an email enquiry with its term in the subject. The primary trial and
schedule actions link to their existing localized website routes. No checkout
is simulated or substituted with a regular Unlimited product.

To enable purchasing, add `checkoutUrl` to each matching `officeMemberships`
entry. Use the dedicated Early Bird subscription URL from bsport. Each card
then uses its checkout URL and purchase label. Confirm the price, term,
eligible weekday access and complete fees/contract conditions in bsport before
enabling the link. Any eligibility restrictions must also be managed in bsport.

Do not add an incoming `/office` link to the public website when wiring these
checkout URLs.
