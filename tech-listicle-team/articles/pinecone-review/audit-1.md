VERDICT: REVISE

# Audit 1: pinecone-review (2026-11-15, speed mode)

Sources: cache fetched today (pricing cc9de61c626adf95, overview 6dc3ddde904773b4, integrations f69f3d67717fec81, SDKs a1b9cc1d0d61ba63). Pricing table cells all verbatim-supported by pricing page (Free / $20/month flat / $50/month min. / $500/month min.; Community Support via Discord; Increased usage limits; Choose your cloud and region; Backup and Restore; RBAC; SSO (SAML 2.0); HIPAA add-on; 99.95% Uptime SLA; BYOC; Private Endpoints; Audit Logs). Integrations (LangChain, LlamaIndex, Bedrock, Databricks, Vercel) and SDKs (Python, Node.js, Java, Go) verified. Excluded vendors: none named. Em dashes: none. Links: /vector-databases/ live; others correctly [LINK PENDING].

## Blocking issues
1. Rubric math: 0.25*9.0 + 0.20*9.5 + 0.20*7.5 + 0.15*8.5 + 0.10*9.0 + 0.10*7.0 = 8.525, rounds to 8.5, not 8.6.
2. Pricing page today headlines "Introducing pg_pinecone: Open-Source Search for Your Postgres Data". The flat "No self-hosted open source edition" / "No open source edition is offered" is stronger than sources; narrow to Pinecone Database.
3. Verdict superlative ("easiest") and "self-hosted options cheaper at scale" have no source. "Most production teams land on Standard" has no source.
4. WHY IT SCORES WELL paragraph is 3 sentences (max 2).

## Fixes (find -> replace)

[claim] `**Verdict:** 8.6 /10` -> `**Verdict:** 8.5 /10`
[claim] `| Score | 8.6 /10 |` -> `| Score | 8.5 /10 |`
[claim] `| **Total** | 100% | **8.6** |` -> `| **Total** | 100% | **8.5** |`
[claim] `Pinecone is the easiest managed vector database to start with, but its monthly minimums make self-hosted options cheaper at scale.` -> `Pinecone offers a free tier and fully managed search, but paid production plans carry $50 and $500 monthly minimums.`
[copy] `Keyword, semantic and sparse retrieval run as "hybrid search from one index", per the [docs](https://docs.pinecone.io/guides/get-started/overview). With integrated embedding,` -> `Keyword, semantic and sparse retrieval run as "hybrid search from one index", per the [docs](https://docs.pinecone.io/guides/get-started/overview).

With integrated embedding,`
[copy] `per the [SDK reference](https://docs.pinecone.io/reference/sdks).` -> `per the [SDK reference](https://docs.pinecone.io/reference/sdks/python/overview).`
[claim] `- No self-hosted open source edition` -> `- No self-hosted edition of Pinecone Database listed`
[claim] `- Usage billing gets hard to forecast at scale` -> `- Read and write units are billed per million on Standard and Enterprise`
[claim] `Most production teams land on Standard, which bills a $50 monthly minimum and then pay as you go.` -> `The pricing page describes Standard as "For production applications at any scale", with a $50 monthly minimum and then pay as you go.`
[claim] `No open source edition is offered. The closest option is Bring Your Own Cloud on Enterprise, where Pinecone runs inside your own cloud account.` -> `The pricing page lists no self-hosted edition of Pinecone Database. The closest option is Bring Your Own Cloud, which "runs Pinecone in your cloud account and VPC".`

## Non-blocking
- Weaviate, Qdrant, Chroma one-liners have no claim rows; acceptable as general descriptions, verify on next pass.
- frontmatter word_count (785) vs file count (841 incl. frontmatter): recount after fixes.
