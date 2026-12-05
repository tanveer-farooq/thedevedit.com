# Tools without a logo

Tools that still show initials instead of a logo on live thedevedit.com pages, as of 2026-12-05. 1 tool. LDPlayer's site (ldplayer.net) blocks automated downloads and it has no official GitHub organization, so its logo has to be saved by hand from the site or its press kit.

To add a logo: save the official SVG to `/logos/`, add the tool name to `LOGOS` in `content.js`, and on each page listed replace `<span class="lg-ini">..</span>` with `<img src="/logos/<file>.svg" alt="" width="60" height="60">`.

| # | Tool | Pages | Where it appears |
|---|---|---|---|
| 1 | LDPlayer | 1 | /android-emulators/ |
