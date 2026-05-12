# URL keep / redirect plan

The current KUKUI sitemap exposes **181 URLs**. Most are templated boilerplate. We don't have GSC
traffic data to be precise, so this plan is built on:

- The URL inventory (scraped from `https://www.midatlanticautoworks.com/sitemap.xml`)
- A spot-check of templated content (BMW vehicle page is generic Wikipedia-style copy reused across
  70+ brand pages — Google likely discounts these heavily)
- Common-sense local-SEO intent (which queries actually drive auto-repair leads in DC metro)
- The revenue-priority rule: Honda, Mercedes-Benz, Hyundai are paid-traffic landing pages →
  Quality Score lift; transmission flush + brake flush are upsell pushes

If GSC data ever surfaces showing a "redirect" page actually drives traffic, we can promote it
back to a real page. The downside of being wrong on a few of these is small.

## Bucket A — Custom rebuild (built or queued)

These exist on the new site with real, MAAW-voice copy:

| URL | Status |
|---|---|
| `/` | Built ✓ |
| `/about` | Built ✓ |
| `/contact` | Built ✓ |
| `/reviews` | Built ✓ |
| `/services` | Built ✓ (hub) |
| `/vehicles` | Built ✓ (hub) |
| `/services/transmission-flush` | Built ✓ (high-margin upsell) |
| `/services/brake-flush` | Built ✓ (high-margin upsell, bundles with brake jobs) |
| `/vehicles/honda` | Built ✓ (Google Ads ad group — Quality Score lever) |
| `/vehicles/mercedes-benz` | Built ✓ (Google Ads ad group — Quality Score lever) |
| `/vehicles/hyundai` | Built ✓ (Google Ads ad group — Quality Score lever) |

## Bucket B — Custom rebuild (queued, not yet built)

These get real custom copy in upcoming build passes. Each is justified by intent volume or
business priority:

### Service pages (top-intent searches)
- `/services/general-repair`
- `/services/brakes`
- `/services/transmission`
- `/services/alignment`
- `/services/oil-change`
- `/services/ac-service`
- `/services/engine-diagnostics`
- `/services/state-inspection` (MD-specific, captures registration-renewal traffic)
- `/services/preventive-maintenance`
- `/services/auto-body`
- `/services/fleet`

### Vehicle pages (DC-area volume)
- `/vehicles/toyota`
- `/vehicles/bmw`
- `/vehicles/subaru`
- `/vehicles/audi`
- `/vehicles/lexus`
- `/vehicles/ford`
- `/vehicles/acura`
- `/vehicles/volkswagen`
- `/vehicles/mazda`

## Bucket C — 301 redirect to hub or homepage

The remaining ~150 URLs from the KUKUI sitemap fall into one of these patterns and redirect via
`vercel.json`:

| Pattern | Redirect to | Rationale |
|---|---|---|
| `/our-services/transmission-flush` | `/services/transmission-flush` | Specific match |
| `/our-services/brake-flush` | `/services/brake-flush` | Specific match |
| `/our-services/*` (catch-all) | `/services` | All other KUKUI service pages → hub |
| `/vehicles/saab`, `/vehicles/hummer`, `/vehicles/geo`, `/vehicles/eagle`, `/vehicles/plymouth`, `/vehicles/mercury`, `/vehicles/scion`, `/vehicles/daewoo`, `/vehicles/smart`, `/vehicles/saturn`, `/vehicles/pontiac`, `/vehicles/oldsmobile`, `/vehicles/isuzu`, `/vehicles/suzuki` | `/vehicles` | Discontinued / very low DC-area volume |
| `/vehicles/mercedes` | `/vehicles/mercedes-benz` | Slug alias |
| `/coupons` | `/` | KUKUI feature; we'll add coupons later if it's a lead driver |
| `/opt-in` | `/contact` | Email-list capture; route to contact form |
| `/image-credits` | `/` | KUKUI footer link, no inbound traffic |
| `/insurance-services` | `/services` | Not a search-intent landing page; mention on services hub |
| `/directions` | `/contact` | Hours + directions live on contact page now |
| `/blog`, `/blog/*` | `/` | Two posts on KUKUI; not worth migrating yet |
| `/about-us` | `/about` | Slug normalization |
| `/leave-a-review`, `/write-a-review` | `/reviews` | Slug normalization |

## What to revisit later

- If GSC data ever shows up: cross-reference the redirected URLs against actual click volume.
  Anything redirected that turns out to drive >10 clicks/month gets promoted to a real page.
- If KUKUI sends Google Ads copy (Honda/MB/Hyundai), the existing landing pages get tightened to
  mirror the ads — Quality Score lift.
- If Google LSA performance changes after cutover (better or worse), inspect the booking flow and
  make sure leads are reaching Mayra inside the 5-minute SLA.
