# Source check: playwright-review (2026-12-05 15:20)

**Links:** 25 URLs (23 in draft.md) · 0 broken or blocked · 0 redirect · 0 with little text · 2 read in headless Chrome (JavaScript-filled)
**research.md quotes:** 37 rows · 37 OK · 0 PARTIAL · 0 MISSING · 0 NO-TEXT (check by hand)
**draft.md quotes beside a link:** 21 · 21 OK · 0 MISSING · 0 NO-TEXT (check by hand)

Cached page text for every URL: tech-listicle-team/cache/ (index.json maps URL to file). Read the cache before refetching.

## Pages still showing price placeholders after rendering ($-, {{...}}, NaN)
Never write a claim from a placeholder ("shows $-", "lists no price"). Find the figure on another vendor page, or leave the claim out.
- https://playwright.dev/docs/test-sharding (in draft)

A MISSING quote can be a real error or text the page loads with scripts; NO-TEXT means the page blocked us or renders with scripts. Both need a manual look (curl or WebFetch) before they count as verified.