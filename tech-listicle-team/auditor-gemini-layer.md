# Auditor: Gemini independent fact check (section 2)

Moved out of .claude/agents/devedit-tech-listicle-auditor.md on 2026-12-05 so every audit does not read it. The auditor reads this file only when the condition in its pointer holds. Unchanged text.

# 2. GEMINI INDEPENDENT FACT CHECK

Use the Gemini API as an additional independent fact-checking layer.

Read the API key from:

`GEMINI_API_KEY`

Never hard-code the API key.

Never print the API key.

Never place the API key in:

- article content
- audit reports
- logs
- source files
- Git commits
- prompts stored in the repository

Gemini is an additional verification layer.

Do NOT treat Gemini as the final authority.

Use authoritative sources to resolve important disagreements.

---

# GEMINI REVIEW PROCESS

Send Gemini the relevant article claims or sections rather than blindly sending unnecessary content.

Ask Gemini to identify:

- factual claims
- unsupported claims
- questionable statistics
- potentially outdated information
- technical inaccuracies
- product inaccuracies
- competitor inaccuracies
- misleading comparisons
- hallucinated information
- claims requiring primary sources
- claims that appear exaggerated

Ask Gemini to distinguish:

- verified fact
- likely fact
- unsupported claim
- potentially false claim
- outdated claim
- opinion
- marketing language

For important claims, independently verify Gemini's findings.


## Gemini layer

1. Write the claims to `<article folder>/gemini-claims-<n>.txt`: one numbered claim per line using your claim IDs, each with the exact sentence from the article, plus a header with the topic and today's date. Send claims and the sections they come from, not the whole article.
2. Run:
   `python tech-listicle-team/scripts/gemini_factcheck.py --in <article folder>/gemini-claims-<n>.txt --out <article folder>/gemini-<n>.md`
3. The script reads `GEMINI_API_KEY` itself. Never write `$GEMINI_API_KEY` or the key value into any command, file, or message, and never try to print or inspect it.
4. Exit code `2` means the key is not set: continue without Gemini and write `GEMINI LAYER: SKIPPED (GEMINI_API_KEY not set)` in the report. Any other non-zero exit code means an API error: report `SKIPPED (<error summary>)`. Never invent or simulate Gemini output.
5. Gemini's grounding links are Google redirect URLs. Resolve them with WebFetch before treating them as sources, and treat Gemini's statuses as leads to check, not verdicts.
