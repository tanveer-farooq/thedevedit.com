VERDICT: REVISE

# Audit 1, group A (#1 Pinecone, #2 Weaviate, #3 Qdrant + page sections), 2026-11-15

Lint: 0 FAIL, 6 WARN (meta 176 chars; INTEGRATIONS counts). Sources: cache pages fetched 2026-11-15.

## Checked OK
- Rubric math: Pinecone 9.55 -> 9.6; Weaviate 9.45 -> 9.5; Qdrant 9.0. Per-criterion deductions match the pricing and docs pages (Pinecone BYOC contact-only -1 clarity; Weaviate Premium sales + Flex $45 minimum -2; Qdrant no entry price, no usage rates, sales top tier -3; no audit logs for Weaviate/Qdrant).
- Pinecone: $20/month flat Builder, $50 and $500 min usage, BYOC "Contact Us", RBAC + SSO (SAML 2.0) on Standard, audit logs/CMEK/private endpoints on Enterprise; quotes on hybrid-search and multitenancy pages verbatim.
- Weaviate: Flex $45/mo, Premium from $400/mo (FAQ), RBAC all plans, SSO Premium, customer keys Premium Dedicated, SOC 2 audited; deploy page text present (W4 MISSING was a false alarm); homepage, hybrid (BM25F, MMR) and multi-tenancy quotes verbatim.
- Qdrant: 1GB free cluster, free cloud inference, Premium minimum spend with SSO and private VPC links; "Bring your own Kubernetes", air-gapped, "SOC2 & HIPAA compliant", fuse queries, dedicated shards, granular RBAC all present; HNSW filter line is a fair paraphrase.
- Integrations: all names present on cited pages; none on excluded-vendors.md (LangChain/LangGraph allowed).
- Dek, short answer, quick picks, table rows #1-#3 and FAQ within limits and sources. E-E-A-T: docs-based method stated, house byline, no "tested". Intent: commercial investigation served.

## Fixes
1. claim: Pinecone pricing page text shows SOC 2 only in a feature table with no per-plan text, so "covers every plan" is stronger than the source.
find: `  - SAML SSO starts on Standard; SOC 2 covers every plan.`
replace: `  - RBAC and SAML SSO start on the Standard plan.`
