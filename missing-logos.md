# Tools without a logo

Tools that still show initials instead of a logo on live thedevedit.com pages, as of 2026-12-05. 4 tools. Simple Icons and Devicon don't have them: LDPlayer's site blocks automated downloads, Visual Studio's and Theia IDE's logos are Microsoft and Eclipse assets with no clean download, and Grok Build was renamed from Cursor, so its logo needs a decision. Save each one by hand from the vendor's site or press kit.

To add a logo: save the official SVG to `/logos/`, add the tool name to `LOGOS` in `content.js`, and on each page listed replace `<span class="lg-ini">..</span>` with `<img src="/logos/<file>.svg" alt="" width="60" height="60">`.

| # | Tool | Pages | Where it appears |
|---|---|---|---|
| 1 | Grok Build (formerly Cursor) | 1 | /vs-code-alternatives/ |
| 2 | LDPlayer | 1 | /android-emulators/ |
| 3 | Theia IDE | 1 | /vs-code-alternatives/ |
| 4 | Visual Studio | 1 | /vs-code-alternatives/ |
