# Blync product review — 1 November 2026

## Findings from your Search Console export

Source: `https___www.cognitivegames.me_-Performance-on-Search-2026-11-01.xlsx`. The daily data covers **31 July–30 October 2026**, even though the export filename is dated 1 November. These are Google Web Search results, not visitors, signups or purchases.

| Metric | Result | What it suggests |
| --- | --- | --- |
| Clicks | 2,911 | Existing demand for placement preparation |
| Impressions | 37,475 | Enough visibility to prioritize existing pages |
| CTR | 7.77% | Baseline calculated as total clicks / impressions |
| Homepage clicks | 2,389 (82.1% of total clicks) | Build more useful entry points into individual games |
| India clicks | 2,727 (93.7%) | Prioritize Indian placement preparation and clear INR pricing |
| Desktop clicks | 2,051 (70.5%) | Keep timed games comfortable on laptops |
| Mobile clicks | 832 (28.6%) | Discovery, guides and checkout must work well on phones |

Daily chart totals: August 1,010 clicks; September 893; October 1–30 984. These periods have different lengths and the export does not establish a technical traffic collapse. Query totals may omit anonymized queries; do not equate query sums with the daily totals.

### Pages to work on first

| Page | Clicks | Impressions | CTR | Average position | Next improvement |
| --- | ---: | ---: | ---: | ---: | --- |
| `/games` | 222 | 3,573 | 6.21% | 14.60 | Searchable library with clear descriptions and internal links |
| `/games/cognitive` | 142 | 2,693 | 5.27% | 12.24 | Review company intent, game selection and introduction |
| `/games/cognitive/switch-challenge` | 16 | 652 | 2.45% | 10.83 | Worked example, operator diagrams, rules, honest access terms |
| `/games/cognitive/grid-challenge` | 42 | 444 | 9.46% | 10.37 | Practice examples and visible links from homepage |
| `/rules/digit-challenge` | 4 | 352 | 1.14% | 14.32 | Make examples and explanation more useful; clarify title intent |
| `/cognizant-games` | 37 | 772 | 4.79% | 12.40 | Explain preparation tracks and link to relevant games |

These are prioritization signals, not proof that changing titles alone will improve CTR. Ranking position, query mix and search layout also influence clicks.

## Changes implemented locally

### SEO and discovery

- Changed homepage title and description to focus on cognitive ability games without duplicating the inherited brand suffix or relying on a student-count claim.
- Added four visible game links immediately after the homepage hero: Switch, Grid, Digit and Motion. This also gives visitors a concrete starting point.
- Pointed the hero's main action at the public game library and clarified that timed practice requires Pro.
- Shortened the library title and clarified its description.
- Replaced generated game descriptions containing misleading free/no-signup promises with descriptions that disclose Pro access.
- Marked authentication pages `noindex, follow`; these appeared in the export and are not acquisition content.
- Removed sitemap timestamps that changed on every generation without a content update. Dates should return when a trustworthy content update field exists.
- Added the missing Google Analytics loader alongside the existing configuration. Delivery, consent requirements, event deduplication and collection still need browser verification.

### UI and design system

- Rebuilt the library with search by game, company or skill; category filters; counts; and a recoverable empty state.
- Derived available categories and game cards from the live registry, including communication games that the old category summary omitted.
- Used existing theme tokens for card surfaces, borders and text instead of white-only opacity styles that disappeared in light mode.
- Added session duration, difficulty and access labels to cards. Card links accurately say “View challenge” because they open a guide page.
- Added a beginner entry point to Switch Challenge rules.
- Added shared visible keyboard focus and balanced headings.
- Restored native scrollbars, added swap behavior to two local font faces and fixed the reduced-motion fade class so content remains readable.

### Admin

- Replaced the always-visible mobile sidebar with a modal navigation drawer using the existing Radix sheet component.
- Made desktop navigation sticky with its own scrolling, larger navigation targets and active-page announcements.
- Added accessible names and pressed states to table selection controls, keyboard sorting and Enter access for clickable rows.
- Kept bulk actions restricted to selected records on the current page; cleared selection on search, sorting, filter and pagination interactions.
- Clamped table pagination when the dataset shrinks to avoid a misleading empty page.
- Improved text sorting to handle numeric strings naturally and removed `any` from table property access.
- Made table controls wrap on small screens and exposed horizontal overflow with a visible scrollbar.
- Corrected the admin clock to actually display UTC and removed the hardcoded “Production” claim.
- Corrected the overview revenue timeline to count succeeded/refunded payments, matching the overview total. Failed and pending payments previously inflated that chart.

## Remaining audit findings and next actions

| Priority | Finding and evidence | Recommendation |
| --- | --- | --- |
| High | `/play/layout.tsx` gates play behind Pro while some older marketing and guide copy still implies exact exam equivalence or free access | Review all published company pages, FAQs, guides and social previews for accurate access and independence claims. Distinguish practice simulations from official assessments. |
| High | Acquisition is concentrated on homepage and ranking game pages use largely generic explanatory sections | Add original worked examples, mistakes, controls and solution reasoning to Switch/Grid/Digit/Motion guides. Keep examples visible without purchase. |
| High | Export contains historical review snippets | Verify every rating/review against actual user evidence and visible page content. The export alone does not prove current markup is valid or invalid. |
| High | `overviewActions.ts` counts Pro users from the user flag and normalizes MRR from active subscription counts with hardcoded prices | Define paid, gifted, expired, refunded and recurring revenue consistently. Review against actual subscription expiry and billing records before using figures for financial decisions. |
| Medium | Overview performs many independent database queries sequentially | Batch read queries where safe and add appropriate database indexes after examining query plans. |
| Medium | Admin tables receive arrays and filter in the browser | Add server pagination, search, filters and bounded exports as records grow. Preserve filters in the URL. |
| Medium | Root loads advertising, multiple analytics providers and a chatbot across routes | Measure script cost; scope tools to relevant routes and review consent handling. Avoid chat/ad interruptions during a timed assessment. |
| Medium | Font families and branding vary across legacy components | Apply the documented system incrementally, beginning with pricing, login, game onboarding and results. |
| Medium | Source contains existing auth and role checks, but no authenticated flow was exercised here | Walk through support/admin/super-admin visibility and every privileged action using separate test accounts. UI hiding cannot replace server authorization. |

## Recommended features, in order

These are product hypotheses based on the export and source review. They are proposals, not features implemented in this change.

| Order | Feature | Smallest useful version | How to evaluate it |
| --- | --- | --- | --- |
| 1 | Guided sample before purchase | One short, clearly labeled example round with solution reasoning, then transparent plan options | Guide → sample completion → pricing → paid activation |
| 2 | Company and exam-date study plan | Choose target company, date and daily minutes; suggest three relevant exercises | First-session completion and seven-day return rate |
| 3 | Useful result explanations | Show mistakes, correct reasoning, time per question and a “Practise this skill” action | Next-session starts and repeat mistakes |
| 4 | Continue practising | Return to last game and show a short next action on dashboard | Returning visitors who start another session |
| 5 | Progress by skill | Compare personal accuracy and speed over time; use enough attempts before summarizing | Weekly practice frequency and improvement |
| 6 | Admin attention queue | Pending/failed payments, expiring access and unresolved support, each linked to its record | Time to resolve a payment/access issue |
| 7 | Transparent subscription management | Expiry, next billing amount/date, invoice history and cancellation status | Billing tickets and checkout completion |
| 8 | Placement preparation collections | Company-specific guides and curated paths built from real live games | Organic clicks to deeper pages and practice starts |

Avoid adding more games before validating whether users understand the current ones, complete a first session and return. A useful initial journey is:

**Search → relevant guide → worked example → transparent Pro offer → timed practice → explanation → next exercise.**

## Measurement plan

Track anonymous aggregate funnel events where appropriate: `game_guide_view`, `rules_open`, `sample_complete` (if built), `pricing_view`, `checkout_start`, `subscription_activated`, `game_start`, `game_complete`, `next_practice_start`. Do not send emails, names, raw answers or payment identifiers as analytics properties. Define a completed session consistently and deduplicate payment activation server-side.

Record the release date. Compare matching Search Console page/query groups after roughly four weeks, allowing for recruitment seasonality and indexing delay. Track search clicks, first-session completion, seven-day return rate and paid activation together. Traffic alone does not establish product success.

## Validation and limits

- Reviewed source, metadata, registry, admin components and the supplied workbook.
- Validation passed: `tsc --noEmit --incremental false`, targeted ESLint on the changed admin/catalog/SEO components, and `git diff --check`. The hero already contained unused declarations before this work and was not included in the targeted lint set.
- Live website fetching timed out in the web tool; shell requests could not resolve the host. This is a limitation of this environment, not evidence of a production outage.
- No browser rendering, Lighthouse/Core Web Vitals measurement, rich-results validation, real checkout or authenticated admin walkthrough was completed. No SEO ranking gain or WCAG conformance is claimed.
- Changes are local; nothing was deployed and no production records were changed.
- Existing workspace edits were preserved; the hero received small additional copy/link edits.

## SEO references

Google recommends concise descriptive titles, canonical URLs in sitemaps, and accurate modification dates:

- [Title links](https://developers.google.com/search/docs/appearance/title-link)
- [Sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

## Continuation: guides, samples and admin triage

Implemented locally after the initial review:

- Added free, untimed learning samples for Switch, Grid, Digit and Motion with answer checking, explanations, reset controls and a worked solution available without answering. These samples do not save scores or unlock paid gameplay.
- Added game-specific solving steps and common mistakes to both the guide landing pages and matching rules pages. Examples are original teaching exercises, not official assessment questions.
- Replaced the rules-page streaming background and white-only styles with the shared theme, clearer ordered steps and accurate practice/plan actions.
- Removed unsupported exact-exam equivalence from the shared game introduction. Category FAQs now avoid unsourced claims about employer providers, guaranteed outcomes and general cognitive benefits.
- Fixed the category-card overlay by containing it within its card; improved light-theme difficulty labels and action target sizes.
- Added read-only admin attention counts for unresolved/high-priority support, pending payments and failures within seven days. Counts retain the existing support-level server authorization and link to the relevant management area. They are snapshots, not live notifications or automatic retries.
- Added scoped admin loading and error states. Moved the new-user growth comparison to the corresponding metric, corrected nested button/link markup and exposed selected chart ranges to assistive technology.
- Clarified that Pro account share uses stored flags and monthly plan value is an estimate based on configured rates. Billing reconciliation and gift/expiry handling remain future work.

The first roadmap item now has teaching samples for four games; a complete playable trial funnel remains a separate extension. The admin attention feature now has summary counts; record-specific queues and persistent URL filters remain future improvements. Study plans and result analysis remain proposals.

Validation: TypeScript, targeted ESLint and whitespace checks. Browser and authenticated database verification remain outstanding; no production records were changed and no deployment was performed.
