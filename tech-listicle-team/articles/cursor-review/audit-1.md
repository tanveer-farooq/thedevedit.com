VERDICT: REVISE

# Audit 1: cursor-review/final.md (2026-11-15, speed mode)

Sources: cursor.com/pricing from the cache (fetched 2026-11-14 20:54 UTC, which is 2026-11-15 local time); cursor.com/download fetched today ("The Cursor desktop app is available for macOS, Windows, and Linux."); features and Bugbot quotes marked OK in source-check.md today.
Checks that passed: the rubric works out to 2.7+1.275+1.7+1.4+1.275 = 8.35, which rounds to 8.4. No em dashes. No excluded vendors (GitHub Copilot is an allowed exception; Claude Code and Grok are not on the exclusion list). /ai-coding-assistants/ and /open-source-llms/ are live. The other links are correctly marked [LINK PENDING]. Free, Plus, Premium, Teams and Enterprise cells are verbatim-supported by the plan table.

## Fixes (find -> replace)

1. [claim] SCIM and audit logs are Enterprise-only ("SCIM seat management" and "Audit logs and service accounts" are ticked only for Enterprise). This also fixes the 3-sentence paragraph [copy].
FIND: The same agent works across the editor, terminal, Slack and GitHub PRs. SSO, SCIM and audit logs are listed for team plans.
REPLACE: The same agent works across the editor, terminal, Slack and GitHub PRs, with SAML/OIDC SSO on Teams and SCIM and audit logs on Enterprise.

2. [claim] The Super cell comes from a summary. The source says "Everything in Premium, and: 15x more usage compared to Plus" and "Priority model access at peak times".
FIND: | Super | $100/month | Premium features with a larger usage pool |
REPLACE: | Super | $100/month | Everything in Premium, 15x Plus usage, priority model access at peak times |

3. [claim] The Ultra cell comes from a summary. The source says "50x more usage compared to Plus" and "Earliest access to all products & models".
FIND: | Ultra | $200/month | Largest pool and earliest access to products and models |
REPLACE: | Ultra | $200/month | Everything in Super, 50x Plus usage, earliest access to all products and models |

4. [claim] Bugbot is not on every paid plan. Plus shows "—" for "AI code reviews via Bugbot".
FIND:   - Bugbot adds PR review on paid plans.
REPLACE:   - Bugbot adds PR review on Premium and above.

5. [claim] The source does not say top-offs are paid. It says "you can keep going with top-offs".
FIND:   - Weekly usage refresh with paid top-offs.
REPLACE:   - Weekly usage refresh, with top-offs if you run out.

6. [claim] Cite the download page, whose final URL is cursor.com/download, for the platforms row.
FIND: | Deployment | Desktop app for macOS, Windows and Linux, plus cloud agents |
REPLACE: | Deployment | Desktop app for macOS, Windows and Linux ([download page](https://cursor.com/download)), plus cloud agents |

7. [claim] Add C13 evidence in research-v2.md (outside final.md): replace "Download for macOS" with "The Cursor desktop app is available for macOS, Windows, and Linux."
