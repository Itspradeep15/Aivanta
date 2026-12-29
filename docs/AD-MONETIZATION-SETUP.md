# Aivanta AI — Ad Monetization Setup

Last reviewed: 29 December 2026

## Objective
Monetize genuine human visits to https://aivanta.itspradeep1506.workers.dev with compliant display advertising. The traffic goal is 200,000 real visitors per day; this is a target, not a forecast or guarantee.

## Network order
1. Google AdSense — apply and wait for site review. Do not insert guessed or copied publisher IDs.
2. Adsterra — add and verify the domain in the publisher dashboard; use one conservative format first (prefer a non-intrusive native/banner placement). Avoid popunders, forced redirects, deceptive overlays, and aggressive formats.
3. Monetag — add and verify the domain; start with a conservative format and test only after reviewing the actual ad experience.

Do not stack multiple networks in the same ad slot. Do not run overlapping scripts or formats until compatibility, policy compliance, and performance are checked. Start with one approved network/placement, measure it, then make a deliberate decision about adding another.

## Current verified status
- Website is a static Astro site hosted on Cloudflare Workers.
- Google Analytics 4 is present and optional consent currently controls analytics loading.
- Existing privacy policy says advertising features are not currently enabled.
- No verified AdSense publisher ID, Adsterra publisher ID/script, or Monetag publisher ID/script is available in the repository context.
- No approval status for any of these three ad networks has been verified.
- Therefore no live ad scripts have been inserted. Never fabricate publisher IDs, verification tags, ads.txt entries, or ad scripts.

## Implementation gate
Before enabling any network:
- Owner completes signup and payment-profile / tax / identity steps directly in the provider dashboard. Never send passwords, OTPs, bank credentials, or tax IDs in chat.
- Obtain the exact site-verification instructions and official ad code from that network's authenticated dashboard.
- Verify the domain and approval status.
- Review the exact ad format, destinations, mobile behavior, and content category.
- Update the privacy and cookie disclosures to accurately describe the actual providers, cookies/identifiers, purposes, consent controls, and data sharing. Do not claim consent is handled until it is technically implemented.
- Add only the official supplied code, scoped to approved placements; preserve clear separation between content, navigation, and ads.
- Add the provider's ads.txt lines only when the provider supplies the exact authorized seller records.
- Test on desktop and mobile, check console/network behavior, and verify reporting in the provider dashboard.

## Traffic growth — quality-first
- Publish genuinely useful, original, task-focused guides and tool comparisons. Do not mass-generate thin doorway pages.
- Build internal links from the homepage, directory, finder, and relevant guides.
- Use Search Console to monitor impressions, clicks, indexing, and queries; fix crawl/indexing issues before scaling content.
- Distribute useful pages through legitimate social/community sharing; no bots, click exchanges, incentivized visits, purchased traffic, or asking users to click ads.
- Track organic sessions, engaged sessions, page views, geography, device, and ad RPM once monetization is approved.
- Treat 200,000 daily visitors as a long-term operating target. Report measured numbers only.

## Revenue math
Ad revenue is not paid simply because a visitor opens the site. It depends on eligible ad impressions, fill, geography, device, ad format, advertiser demand, invalid-traffic filtering, payout threshold, and payment schedule. Calculate revenue from actual dashboard RPM and eligible pageviews, not generic CPM promises.

## Official policy references
- Google AdSense site readiness: https://support.google.com/adsense/answer/7299563
- Google AdSense program policies: https://support.google.com/adsense/answer/48182
- Adsterra publisher setup: https://adsterra.com/blog/set-up-publishers-dashboard/
- Monetag site verification: https://help.monetag.com/en/articles/6726312-how-do-i-get-started-as-a-publisher-add-and-verify-your-website-s
- Monetag content rules: https://help.monetag.com/en/articles/6726292-website-content-main-rules-for-publishers
