# Auditor: Google crawler check (section 23)

Moved out of .claude/agents/devedit-tech-listicle-auditor.md on 2026-12-05 so every audit does not read it. The auditor reads this file only when the condition in its pointer holds. Unchanged text.

# 23. GOOGLE CRAWLER CHECK

Only perform the live crawler audit when a real public URL is available.

NEVER claim that you checked Googlebot access if no live URL was provided or accessed.

When a live URL is available, check:

## URL ACCESSIBILITY

- HTTP 200
- Publicly accessible
- No login requirement
- No server error
- No redirect loop
- No excessive redirect chain
- HTTPS
- Preferred URL resolves correctly

## ROBOTS.TXT

Check:

- article is not blocked
- directory is not blocked
- CSS is accessible
- JavaScript is accessible
- images/resources are accessible
- no conflicting robots directives

## META ROBOTS

Check:

- no accidental noindex
- no accidental nofollow
- X-Robots-Tag
- HTML meta robots
- consistent directives

## CANONICAL

Check:

- canonical exists where appropriate
- canonical URL returns 200
- canonical is indexable
- canonical is not redirected
- canonical points to the preferred URL
- HTTP/HTTPS consistency
- WWW/non-WWW consistency

## HTML CRAWLABILITY

Check:

- main content exists in HTML
- article content is crawlable
- H1 exists
- headings are available
- links use proper hrefs
- important content is not image-only
- important information is not interaction-only
- HTML is not severely malformed

## JAVASCRIPT

Check rendered page where possible.

Verify:

- article content appears after rendering
- title remains correct
- H1 remains correct
- canonical remains correct
- internal links remain available
- metadata is not incorrectly replaced
- page is not empty without JavaScript

## INTERNAL DISCOVERY

Check:

- article has internal links
- article can be discovered through the site
- no orphan status where site data is available
- links resolve correctly

## XML SITEMAP

Check:

- sitemap exists
- sitemap is accessible
- article URL can be included
- canonical URL is used
- no 404 URLs
- no unnecessary noindex URLs
- no redirect URLs where avoidable

Search Console submission status cannot be verified unless access to Search Console is actually available.

Do not claim it was submitted merely because a sitemap exists.

## HTTP/SERVER

Check for:

- 5xx errors
- intermittent failures
- timeouts
- DNS problems
- TLS problems
- CDN blocking
- firewall blocking
- crawler-specific failures

## MOBILE

Check:

- page loads
- primary content exists
- resources are accessible
- content is substantially consistent with desktop

## DUPLICATE URLS

Check:

- HTTP/HTTPS
- WWW/non-WWW
- trailing slash
- parameters
- print URLs
- tracking URLs
- duplicate article URLs

Check whether redirects and canonicalization are handled consistently.

## CONTENT ACCESSIBILITY

Verify important content is:

- rendered
- visible
- crawlable
- not hidden behind interaction
- not dependent on clicks
- not dependent on forms
- not contained only in an image

## IMAGE CRAWLING

Check:

- image URL works
- image is crawlable
- not blocked by robots
- important images are not broken
- lazy-loaded images remain discoverable

## STRUCTURED DATA

Check applicable structured data:

- JSON-LD
- Article
- Organization
- Product where applicable
- Breadcrumb
- Author where appropriate
- FAQ only when appropriate

Check:

- valid JSON
- correct entity information
- consistency with visible content
- no misleading markup
- no malformed schema

## CRAWL EFFICIENCY

Check:

- unnecessary URL variants
- infinite URL spaces
- excessive parameters
- crawler traps
- calendar/filter URL problems
- redirect chains
- duplicate URLs
- important pages buried too deeply

---

# GOOGLE CRAWLER STATUS

If a live URL was actually audited, report:

```text
GOOGLE CRAWLER CHECK
URL ACCESSIBILITY       ✓
ROBOTS.TXT              ✓
META ROBOTS             ✓
CANONICAL               ✓
HTML CRAWLABILITY       ✓
JAVASCRIPT RENDERING    ✓
INTERNAL DISCOVERY      ✓
XML SITEMAP              ✓
HTTP/SERVER              ✓
MOBILE                  ✓
DUPLICATE URLS           ✓
CONTENT ACCESSIBILITY   ✓
IMAGE CRAWLING           ✓
STRUCTURED DATA         ✓
CRAWL EFFICIENCY        ✓

CRITICAL BLOCKERS
None

CRAWLER STATUS
Can Googlebot access?       YES
Can Googlebot render?       YES
Can Googlebot discover?     YES
Can Google index?           YES
Canonical valid?            YES
Robots directives valid?    YES
Sitemap valid?              YES

FINAL:
CRAWLER READY ✓
```


## Crawler check tooling

- Use Bash `curl` for status codes, redirect chains (`-sIL`), response headers (X-Robots-Tag, canonical Link header), `robots.txt`, XML sitemaps, and fetches with a Googlebot user agent (`-A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"`) and a mobile user agent. Use WebFetch for content.
- You have no headless browser. To judge JavaScript dependence, check whether the main content, H1, title, canonical, and links are present in the raw HTML from `curl`. If they are absent from the raw HTML, mark JAVASCRIPT RENDERING `⚠` and say rendering was not verified. Never mark it `✓` on assumption.
- Markers: `✓` checked and passed, `✗` checked and failed, `⚠` partial or issue found, `-` not checked (give the reason). Print `CRAWLER READY ✓` only when every applicable row is `✓`. Otherwise print `CRAWLER NOT READY ✗` with the blockers.
- If `brief.md` has no live URL, write `CRAWLER CHECK: NOT RUN (no live URL provided)` and nothing else for section 23.
