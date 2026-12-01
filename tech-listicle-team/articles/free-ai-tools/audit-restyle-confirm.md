VERDICT: PASS
CYCLE: restyle-confirm (2026-11-15). Checked diff-fixes.txt (final-pre-fixes.md to final.md) against audit-restyle.md R1 to R8. lint.md: 0 FAIL.

- R1 (claim): KEEP the shortened line "We found no Copilot Free certification or individual retention setting." It keeps the "we found" hedge and the Free-only scope, and it matches the Dec 6, 2024 GitHub changelog, which names only Copilot Business and Enterprise. Still open: research.md row R10 with that changelog quote. It is an internal record and doesn't affect the page, but add it before the commit.
- R2 (claim): fixed, word for word.
- R3 (claim): fixed, word for word. New lint WARN "INTEGRATIONS names 12 items" comes from repeating the three names. Optional copy change to clear it: replace "; Dropbox, Airtable and Linear are US-only" with "; the last three are US-only".
- R4 (claim): fixed, word for word.
- R5 (claim): KEEP "chats "are not used to improve OpenAI models" but "may be retained for up to 30 days."" The source sentence is "may be retained for up to 30 days for safety purposes". Cutting the purpose keeps the meaning: chats are retained for up to 30 days. The link still attributes the line to OpenAI.
- R6 (claim): KEEP "Only the instance owner and their creators can access workflows and credentials." "Their" refers forward to workflows and credentials, which matches the source "the user who creates them". It is clunky, but it is accurate and fits the 12-word cap.
- R7 (copy): fixed, word for word.
- R8 (copy): fixed, word for word.
- "How we score" caveat: noted but not verified. build-tools-page.mjs line 97 does not have the "not found" wording yet. This PASS does not depend on it, because each "we found no" line now carries its own hedge.
