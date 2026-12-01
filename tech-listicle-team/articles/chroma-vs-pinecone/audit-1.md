VERDICT: REVISE

# Audit 1: chroma-vs-pinecone/final.md (2026-11-15, speed mode)

Sources: cache fetched 2026-11-14 20:02 UTC (2026-11-15 local), docs intro pages and both pricing pages. All prices and plan cells match the pricing page text verbatim (Chroma $0 + usage, $5 credits, Team $250/month + usage, $0.33 storage, Enterprise Custom, Single tenant clusters, Dedicated support, SLAs; Pinecone Free, Up to 2 GB, Up to 5 indexes, Up to 2 users, us-east-1, $20/month flat, $50/month min. usage, $500/month min. usage, SSO (SAML 2.0) on Standard and Enterprise, SCIM on Enterprise, BYOC "Pinecone in your cloud account"). Apache 2.0 confirmed in Chroma docs intro cache.
Rubric math: Chroma 8.0 (7.999), Pinecone 8.8 (8.775). OK.
Excluded vendors: none. Em dashes: none. Paragraphs within limits. Links: /vector-databases/ and /ai-tools/ are live pages. OK.

## Fixes

1. claim: "no local self-hosting" is not in any source (Pinecone pricing page also announces open-source pg_pinecone).
FIND: - Not open source, no local self-hosting
REPLACE: - Not open source; self-managed option is BYOC on Enterprise

2. claim: absence of RAG tooling in Chroma is asserted without a source.
FIND: Chroma leaves the RAG layer to your own code or framework.
REPLACE: The Chroma pages we reviewed list no hosted RAG assistant.

3. claim: same unsupported absence, in cons.
FIND: - No hosted RAG assistant
REPLACE: - No hosted RAG assistant listed in docs reviewed
