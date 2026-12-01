# Research: Vector databases
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: vector-databases · url: https://thedevedit.com/vector-databases/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: vector databases
- secondary_keywords (proposed): best vector database, vector database for RAG, open source vector database, hybrid search vector database. Reason: the angle is RAG and semantic search builders comparing managed and self-hosted options.
- target_audience (proposed): developers and engineering leads building RAG, semantic search or AI agent memory, choosing a managed or self-hosted vector store.
- search_intent: commercial investigation (proposed in brief; kept). Searchers expect a ranked list with pricing, open-source vs managed, and hybrid search notes.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access needed beyond demo keywords). Expected format: ranked list of 7 to 10 databases, comparison table, managed vs open-source split, FAQ on "what is a vector database" and "vector database vs Postgres". Common gap in ranking pages: they keep naming excluded or rebranded products and quote stale plan prices; few score data controls (SSO, CMEK, private networking) the same way for every tool.

## Methodology
- Inclusion: a product whose main job (or a documented first-class feature) is storing and querying vector embeddings; public documentation; a published price or free tier readable on the vendor's pricing page today; actively maintained (docs fetched today show current features); not on excluded-vendors.md.
- Candidates from: general knowledge of the category, top "best vector database" pages, the RAG integrations of LangChain (allowed exception) and vendor comparisons. Each checked against excluded-vendors.md.
- Evaluation: official docs, pricing and trust pages fetched 2026-11-15. No hands-on testing, no benchmarks.
- Order: by weighted score, highest first; ties at one decimal go to the unrounded total, then admin and data, then alphabetical. Rounding: unrounded total to one decimal, half up.
- A missing element means we did not find it on the vendor pages we fetched, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Pinecone | Not listed | Ranked #1 |
| Weaviate | Not listed | Ranked #2 |
| Qdrant | Not listed | Ranked #3 |
| turbopuffer | Not listed | Ranked #4 |
| Supabase (pgvector) | Not listed (pgvector itself is linked only via Supabase docs; no github.com links) | Ranked #5 |
| Upstash Vector | Not listed (Upstash is a separate company; do not name Redis on the page) | Ranked #6 |
| Chroma | Not listed | Ranked #7 |
| LanceDB | Not listed | Missed: lancedb.com/pricing/ shows no plans or prices today, so pricing and entry criteria can't be scored |
| Vespa | Not listed | Missed: vespa.ai/pricing/ returned 403 and cloud.vespa.ai/pricing only redirects to a calculator; no price readable today |
| Azure AI Search | Microsoft allowed | Missed: azure.microsoft.com pricing page shows "$-" placeholders, so no price can be cited |
| Milvus / Zilliz Cloud | Milvus is a project of LF AI & Data (Linux Foundation, listed). Ownership unclear, so left out per the "when unsure, leave it out" rule | Excluded (uncertain) |
| MongoDB Atlas Vector Search | MongoDB listed | Excluded |
| Redis (vector search) | Redis listed | Excluded |
| Elasticsearch | Elastic listed | Excluded |
| ClickHouse, Databricks Vector Search, Snowflake Cortex, Oracle AI Vector Search, Neo4j vector index | All listed | Excluded |
| Tiger Data (pgvectorscale), ParadeDB, EDB, pgEdge, ScyllaDB vector search | All listed | Excluded |
| DataStax Astra DB | DataStax is owned by IBM (listed) | Excluded |

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Search features | 30% | Hybrid dense plus keyword or sparse search, metadata filtering, tenant partitions, server-side reranking or re-scoring, built-in embedding. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, deployment in your own cloud account (BYOC or hybrid). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier plus a paid plan from $50/mo or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, monthly minimum on the entry paid plan. |
| Admin and data controls | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, customer-managed keys, private networking, SOC 2 (floor 4). |

## Score sheet
| Tool | Search | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Pinecone | 10 | 8 | 10 | 9 | 10 | 9.55 | 9.6 |
| Weaviate | 10 | 10 | 10 | 8 | 9 | 9.45 | 9.5 |
| Qdrant | 10 | 10 | 8 | 7 | 9 | 9.00 | 9.0 |
| turbopuffer | 8 | 8 | 8 | 9 | 9 | 8.40 | 8.4 |
| Supabase | 7 | 8 | 10 | 9 | 8 | 8.15 | 8.2 |
| Upstash Vector | 9 | 6 | 10 | 9 | 4 | 7.45 | 7.5 |
| Chroma | 7 | 8 | 8 | 9 | 5 | 7.10 | 7.1 |

Reasoning:
- **Pinecone.** Search 10: hybrid (P2), filtering (P2), one namespace per tenant (P3), hosted reranking (P4), integrated embedding (P2). Deploy 8: managed + BYOC (P1), no self-host. Free/entry 10: Starter free, Builder $20/mo (P1). Clarity 9: BYOC is "Contact us" (-1); Builder is flat, no minimum. Admin 10: SSO, RBAC, audit logs, CMEK, Private Endpoints, SOC 2 (P1).
- **Weaviate.** Search 10: hybrid BM25F fusion (W2), filter section (W2), tenant per shard (W3), MMR rerank (W2), built-in vectorizers (W5, W6). Deploy 10: cloud, self-managed (W4), "in our cloud or yours" (W5). Free/entry 10: Free plan, Flex from $45/mo (W1). Clarity 8: Premium contact sales (-1), Flex $45 minimum (-1). Admin 9: RBAC, SSO, customer keys, PrivateLink, SOC 2 (W1); audit logs not found (-1).
- **Qdrant.** Search 10: dense+sparse fusion and two-stage re-scoring (Q2), payload filtering (Q4), tenant partitioning (Q3), cloud inference (Q1). Deploy 10: Cloud, Hybrid Cloud, Private Cloud/self-hosted (Q5, Q4). Free/entry 8: free tier, but Standard has no published dollar entry price. Clarity 7: Premium on request (-1), no entry price (-1), usage rates not on page (-1). Admin 9: SSO, private links (Q7), RBAC (Q6), custom-key disk encryption (Q1), SOC 2 (Q5); audit logs not found (-1).
- **turbopuffer.** Search 9 (corrected from 8, 2026-11-15): hybrid with BM25, server-side RRF and native rerank (T2), filters (T3), built-in embedding (T9); tenant partitions not found (-1). Total 8.7, rank #4 unchanged. Deploy 8: cloud + BYOC (T3, T4); no self-host. Free/entry 8: no free tier; launch $16/mo minimum (T1). Clarity 9: every tier priced incl. enterprise; entry has a minimum (-1). Admin 9: SSO, audit logs, CMEK, private networking, SOC 2 (T1); RBAC not found (-1).
- **Supabase.** Search 7: hybrid tsvector + pgvector RRF (S2), RLS-restricted vector search counted as filtering (S4), Edge Functions embedding (S3); tenant partitions and reranking not found (-2). Deploy 8: cloud + self-host via Docker/CLI (S1); no BYOC. Free/entry 10: Free, Pro from $25/mo (S1). Clarity 9: Enterprise custom (-1). Admin 8: SSO (pricing page ambiguous for Team: tier list says "SSO for Supabase Dashboard", security table says "Contact Us"; Enterprise "Contact Us"; draft states only SOC 2/ISO on Team and SSO contact-sales), platform audit logs, SOC 2, PrivateLink on Team (S1); RBAC and CMEK not found (-2).
- **Upstash Vector.** Search 9: hybrid indexes (U2), SQL-like filters (U4), namespaces (U3), hosted embedding models (U2); server-side reranking not found (-1, docs say bring your own reranker). Deploy 6: managed only. Free/entry 10: Free, pay as you go $0.4 per 100K requests (U1). Clarity 9: Pro "Contact Us" (-1). Admin 4: none of the six found on the fetched pages (floor).
- **Chroma.** Search 7: dense+sparse RRF (C2), filters in RRF (C2); tenant partitions, server-side rerank, built-in embedding not found on fetched pages (-3). Deploy 8: Chroma Cloud + local/self-host (C3); no BYOC. Free/entry 8: Starter $0 with $5 credits; Team $250/mo (C1). Clarity 9: Enterprise custom (-1). Admin 5: SOC 2 Type II (C4); other five not found.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| P1 | Pinecone plans: Starter free; Builder $20/mo flat; Standard $50/mo min usage; Enterprise $500/mo min; BYOC contact us; SSO on Standard+, audit logs and CMEK on Enterprise; SOC 2 all plans | https://www.pinecone.io/pricing/ | 1 (vendor pricing) | 2026-11-15 | "$20/month flat" ; "$50/month min. usage" ; "$500/month min. usage" ; "Private Endpoints" |
| P2 | Pinecone hybrid search, filtering, integrated embedding | https://docs.pinecone.io/guides/search/hybrid-search | 1 (vendor docs) | 2026-11-15 | "Hybrid search combines two or more retrieval signals so your results benefit from each." ; "metadata filtering narrows the candidate pool before ranking" ; "Pinecone indexes the text for full-text search and embeds it for semantic search." |
| P3 | Pinecone namespace per tenant, physical isolation | https://docs.pinecone.io/guides/data/implement-multitenancy | 1 | 2026-11-15 | "To achieve this in Pinecone, use one namespace per tenant." ; "each namespace is stored separately, so using namespaces provides physical isolation of data between tenants" |
| P4 | Pinecone hosted reranking | https://docs.pinecone.io/guides/search/rerank-results | 1 | 2026-11-15 | "Pinecone provides hosted reranking models so it's easy to manage two-stage vector retrieval on a single platform." |
| W1 | Weaviate plans: Free $0; Flex from $45/mo pay-as-you-go; Premium contact sales, from $400/mo; RBAC all plans; SSO Premium; customer keys and PrivateLink on Premium Dedicated; SOC 2 audited | https://weaviate.io/pricing | 1 | 2026-11-15 | "Always free — 1 cluster per user, upgrade to paid anytime." ; "Encrypted volumes (customer keys)" ; "Weaviate Cloud is SOC 2 audited" |
| W2 | Weaviate hybrid search, MMR rerank | https://docs.weaviate.io/weaviate/search/hybrid | 1 | 2026-11-15 | "Hybrid search combines the results of a vector search and a keyword (BM25F) search by fusing the two result sets." ; "Maximal Marginal Relevance (MMR) reranks that list to balance relevance with diversity." |
| W3 | Weaviate multi-tenancy | https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy | 1 | 2026-11-15 | "Each tenant is stored on a separate shard." ; "Data stored in one tenant is not visible to another tenant." |
| W4 | Weaviate hosted or self-managed | https://docs.weaviate.io/deploy | 1 | 2026-11-15 | "Weaviate is available as a hosted service, Weaviate Cloud (WCD), or as a self managed instance." |
| W5 | Weaviate open source, your cloud, built-in vectors | https://weaviate.io/ | 1 | 2026-11-15 | "Vector search, RAG, and Agentic AI - all in one open-source platform." ; "in our cloud or yours" ; "Built-in vector generation from text, images, and more. No external embedding pipeline required." |
| W6 | Weaviate embedding providers (OpenAI, Cohere, Google, AWS, Voyage AI, Mistral, Hugging Face, Ollama) | https://docs.weaviate.io/weaviate/model-providers | 1 | 2026-11-15 | "Weaviate integrates with a variety of self-hosted and API-based models from a range of providers." (do not name Databricks: excluded) |
| Q1 | Qdrant plans: Free "Free forever" (0.5 vCPU, 1GB RAM, 4GB disk); Standard usage-based, billed hourly; Premium minimum spend, on request; Hybrid/Private Cloud talk to engineers; free cloud inference; custom-key disk encryption listed | https://qdrant.tech/pricing/ | 1 | 2026-11-15 | "Free forever" ; "Usage-based pricing" ; "Minimum spend required" ; "Free Cloud Inference With Selected Models" |
| Q2 | Qdrant hybrid dense+sparse fusion, RRF, re-scoring | https://qdrant.tech/documentation/search/hybrid-queries/ | 1 | 2026-11-15 | "You can fuse any combination of queries as prefetches." ; "Then, re-score the candidates using the larger and more accurate representation." |
| Q3 | Qdrant multitenancy, tiered | https://qdrant.tech/documentation/manage-data/multitenancy/ | 1 | 2026-11-15 | "To partition data in a shared collection, add a payload field that identifies the tenant to each point." ; "Isolate large tenants into their own dedicated shards." |
| Q4 | Qdrant filtering during search; self-hosted | https://qdrant.tech/documentation/overview/ | 1 | 2026-11-15 | "it extends the HNSW graph, allowing filtering criteria to be applied during the semantic search phase" ; "In self-hosted deployments, you must manually create or drop replicas and move shards between nodes as you scale." |
| Q5 | Qdrant deployment options, Rust, SOC 2/HIPAA | https://qdrant.tech/ | 1 | 2026-11-15 | "Bring your own Kubernetes with decoupled control and data planes." ; "Maximum control with air-gapped, compliant deployments." ; "SOC2 & HIPAA compliant" |
| Q6 | Qdrant Cloud RBAC | https://qdrant.tech/documentation/cloud-rbac/ | 1 | 2026-11-15 | "Qdrant Cloud enables you to manage granular permissions for your cloud resources." ; "Current permissions control access to ALL clusters." |
| Q7 | Qdrant Premium SSO, private links, SLA, minimum spend | https://qdrant.tech/documentation/cloud-premium/ | 1 | 2026-11-15 | "Premium clusters can accept traffic from your own virtual network" ; "Premium is a committed-usage plan with a minimum spend that you agree with Qdrant." |
| T1 | turbopuffer plans: launch $16/mo min; scale $256/mo min; enterprise from $4,096/mo with 35% usage premium; SSO and audit logs from scale; CMEK, private networking, BYOC on enterprise; SOC 2 all | https://turbopuffer.com/pricing | 1 | 2026-11-15 | "$16/month minimum usage" ; "$256/month minimum usage" ; "CMEK (Per Namespace)" ; "Unused amounts don't roll over to the next month." |
| T2 | turbopuffer hybrid, RRF, native rerank | https://turbopuffer.com/docs/hybrid | 1 | 2026-11-15 | "turbopuffer also provides server-side rank fusion via RRF" ; "With native reranking, set `rerank_by` on the multi-query to score and reorder" |
| T3 | turbopuffer filters, object storage architecture, deployments | https://turbopuffer.com/docs | 1 | 2026-11-15 | "Filters, against an inverted index" ; "Multi-tenant (default), single-tenant, or BYOC deployments." |
| T4 | turbopuffer BYOC in AWS, GCP, Azure | https://turbopuffer.com/docs/byoc | 1 | 2026-11-15 | "Deploy turbopuffer into your own AWS, GCP, or Azure account with turbopuffer BYOC (Bring Your Own Cloud)." |
| S1 | Supabase plans: Free $0 (pause after 1 week inactive); Pro from $25/mo; Team from $599/mo; Enterprise custom; dashboard SSO, platform audit logs, SOC 2, ISO 27001, PrivateLink on Team; self-host via Docker or CLI | https://supabase.com/pricing | 1 | 2026-11-15 | "Our Pro Plan is charged up front, and billed on a monthly basis." ; "Yes, you can use the Docker setup or the Supabase CLI." |
| S2 | Supabase hybrid search with tsvector + pgvector, RRF | https://supabase.com/docs/guides/ai/hybrid-search | 1 | 2026-11-15 | "Implement hybrid search in Postgres using `tsvector` (keyword search) and `pgvector` (semantic search)." |
| S3 | Supabase AI toolkit on pgvector; embeddings in Edge Functions | https://supabase.com/docs/guides/ai | 1 | 2026-11-15 | "Supabase provides an open source toolkit for developing AI applications using Postgres and pgvector." ; "An embedding generation process using open source models directly in Edge Functions." |
| S4 | Supabase RLS restricts vector search results | https://supabase.com/docs/guides/ai/rag-with-permissions | 1 | 2026-11-15 | "This means you can restrict which documents are returned during a vector similarity search to users that have access to them." |
| U1 | Upstash Vector plans: Free $0 (10K daily queries/updates, 1GB); Pay as You Go $0.4 per 100K requests; Fixed $60/mo; Pro contact us | https://upstash.com/pricing/vector | 1 | 2026-11-15 | "$0.4 per 100K requests" ; "$60/month" ; "Contact Us" |
| U2 | Upstash hybrid indexes, RRF/DBSF, hosted embedding models | https://upstash.com/docs/vector/features/hybridindexes | 1 | 2026-11-15 | "Upstash supports hybrid indexes that manage a dense and a sparse index component for you." ; "Upstash provides some hosted models and allows you to upsert and query text data." |
| U3 | Upstash namespaces | https://upstash.com/docs/vector/features/namespaces | 1 | 2026-11-15 | "Upstash Vector allows you to partition a single index into multiple isolated namespaces." |
| U4 | Upstash SQL-like metadata filters | https://upstash.com/docs/vector/features/filtering | 1 | 2026-11-15 | "A filter has a syntax that resembles SQL, which consists of operators on object keys and boolean operators to combine them." |
| C1 | Chroma plans: Starter $0 + usage with $5 free credits; Team $250/mo + usage with $100 credits; Enterprise custom; usage rates (write $2.50/GiB, storage $0.33/GiB/mo) | https://www.trychroma.com/pricing | 1 | 2026-11-15 | "$5 in free credits" ; "$250/month" ; "$100 credits then usage-based pricing" |
| C2 | Chroma hybrid dense+sparse with RRF; filters | https://docs.trychroma.com/cloud/search-api/hybrid-search | 1 | 2026-11-15 | "The most common RRF use case is combining dense semantic embeddings with sparse keyword embeddings." ; "Each Knn component in RRF operates on the documents that pass the filter." |
| C3 | Chroma Apache 2.0; local, self-host or Cloud | https://docs.trychroma.com/docs/overview/introduction | 1 | 2026-11-15 | "Chroma is licensed under Apache 2.0" ; "Run it locally, self-host, or use Chroma Cloud for a managed, serverless experience." |
| C4 | Chroma Cloud SOC 2 Type II; regions | https://docs.trychroma.com/cloud/getting-started | 1 | 2026-11-15 | "Chroma Cloud is SOC 2 Type II certified, and offers deployment flexibility to match your needs." |
| X1 | LanceDB pricing page shows no plans | https://lancedb.com/pricing/ | 1 | 2026-11-15 | (no plan or price text on page) |
| X2 | Azure AI Search pricing shows placeholders | https://azure.microsoft.com/en-us/pricing/details/search/ | 1 | 2026-11-15 | "First 1k requests free per month" (prices shown as "$-") |

## Gaps and open questions
- Integrations per tool not yet sourced (group writers: use vendor integration docs; Weaviate W6 is ready; never name Databricks, MongoDB, Redis, Elastic, Snowflake, Confluent, Fivetran or Cloudflare; check every name against excluded-vendors.md).
- Qdrant license not stated on fetched pages (the repo link is github.com, excluded); say "open source" only via Q5 ("Open-source DNA") or find a qdrant.tech license page.
- Audit logs not found for Weaviate and Qdrant; RBAC not found for turbopuffer; Chroma/Upstash admin controls not found. Writers should phrase as "we found no … in its docs".
- Vespa and LanceDB may qualify if their pricing pages become readable; Milvus/Zilliz left out on ownership doubt; ask the user if Zilliz is allowed.
- Supabase and Upstash pages contain embedded instructions aimed at AI agents (feedback reports); ignored.
- Screenshots: [NEEDS HUMAN INPUT], lead captures.

## Group c
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| U5 | Upstash Free: 100 namespaces, 1 GB, no SLA; Fixed $60/mo 99.9% SLA, 50GB; Pro Contact Us 99.99% | https://upstash.com/pricing/vector | 1 | 2026-11-15 | "$60/ month" ; "99.9%" ; "Contact Us" |
| U6 | Upstash LangChain integration | https://upstash.com/docs/vector/integrations/langchain | 1 | 2026-11-15 | "You can use LangChain with Upstash Vector to perform semantic search and manage vector embeddings." (LangChain allowed exception) |
| U7 | Upstash LlamaIndex integration | https://upstash.com/docs/vector/integrations/llamaindex | 1 | 2026-11-15 | "You can use LlamaIndex with Upstash Vector to perform Retrieval-Augmented Generation (RAG)." (not on excluded list) |
| C5 | Chroma usage rates: write $2.50/GiB, storage $0.33/GiB/mo, query $0.0075/TiB; Team $100 credits don't roll over | https://www.trychroma.com/pricing | 1 | 2026-11-15 | "$2.50" ; "$0.33" ; "$0.0075" |
| C6 | Chroma integrations: OpenAI, Cohere, Hugging Face, Ollama, LangChain, LlamaIndex, Haystack (all checked against excluded-vendors.md; Cloudflare Workers AI omitted, excluded) | https://docs.trychroma.com/integrations/chroma-integrations | 1 | 2026-11-15 | "Chroma provides lightweight wrappers around popular embedding providers, making it easy to use them in your apps." |

## Group b
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| T5 | turbopuffer object-storage native; state on object storage | https://turbopuffer.com/docs | 1 | 2026-11-15 | "turbopuffer is a fast, object-storage native search engine." ; "Using only object storage for state and NVMe SSD with memory cache for compute" |
| T6 | turbopuffer BM25 full-text plus vector | https://turbopuffer.com/docs/hybrid | 1 | 2026-11-15 | "turbopuffer supports vector search and BM25 full-text search." |
| T7 | turbopuffer integrations: Cohere, Google Gemini, Voyage AI embeddings; SDKs Python, TypeScript, Go, Java, Ruby, Rust, C#. Fireworks also shown but excluded (not named). All named checked against excluded-vendors.md | https://turbopuffer.com/docs/quickstart | 1 | 2026-11-15 | "pip install turbopuffer" ; model "embed-v4.0" ; "gemini-embedding-001" ; "voyage-4-lite" |
| T8 | turbopuffer SOC 2 report on all plans; Audit Logs and SSO on scale+; enterprise >=$4,096/mo, 35% usage premium | https://turbopuffer.com/pricing | 1 | 2026-11-15 | "SOC2 report, GDPR-ready DPA" ; "35% usage premium" |
| S5 | Supabase integrations: OpenAI, Hugging Face, LangChain, LlamaIndex (Amazon Bedrock and Fireworks AI also listed; Fireworks excluded, Bedrock not used). Checked against excluded-vendors.md | https://supabase.com/docs/guides/ai | 1 | 2026-11-15 | named on page; "Supabase provides an open source toolkit for developing AI applications using Postgres and pgvector." |
| S6 | Supabase Team SOC2 & ISO 27001, dashboard SSO; platform audit logs Team+; Free paused after 1 week | https://supabase.com/pricing | 1 | 2026-11-15 | "SOC2 & ISO 27001" ; "SSO for Supabase Dashboard" ; "Free projects are paused after 1 week of inactivity." |

## Group a
Writer check 2026-11-15: P1, W1 and Q1 pricing pages refetched today; prices and plan features unchanged. Every integration name below was checked against excluded-vendors.md and none is listed. Left out on purpose: Databricks, Confluent, Snowflake and Apify (listed), Terraform (HashiCorp, owned by IBM, which is listed) and Spring AI (VMware/Broadcom, listed).

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| P5 | Pinecone integrations: LangChain, LlamaIndex, Haystack, n8n, Zapier, Vercel, OpenAI, Cohere | https://docs.pinecone.io/integrations/overview | 1 | 2026-11-15 | Frameworks list "Haystack", "LangChain", "LlamaIndex", "n8n"; Infrastructure "Vercel", "Zapier"; Models "Cohere", "OpenAI" |
| W7 | Weaviate model providers: OpenAI, Anthropic, Cohere, Google, AWS, Mistral, Hugging Face, Ollama | https://docs.weaviate.io/weaviate/model-providers | 1 | 2026-11-15 | "Weaviate integrates with a variety of self-hosted and API-based models from a range of providers." |
| Q8 | Qdrant frameworks: LangChain, LangGraph, LlamaIndex, Haystack, CrewAI, Mastra, DSPy, Mem0 | https://qdrant.tech/documentation/frameworks/ | 1 | 2026-11-15 | Frameworks table lists each name |
| Q9 | Qdrant free tier specs; SSO and Private VPC Links on Premium | https://qdrant.tech/pricing/ | 1 | 2026-11-15 | "0.5 vCPU / 1GB RAM/ 4 GB Disk." ; "Single Node Cluster" ; "Private VPC Links" |
| T9 | turbopuffer server-side (native) embedding on writes and queries | https://turbopuffer.com/docs/quickstart | 1 | 2026-11-15 | "turbopuffer embeds your text on writes and queries" |
| S7 | Supabase Platform Security table: SSO "Contact Us" on Team and Enterprise; Free/Pro "Not included" | https://supabase.com/pricing | 1 | 2026-11-15 | "Contact Us" |

## Re-fetch log (2026-11-15, page writer)
- P2–P4, W2–W5, Q2–Q7, U2–U4, C2–C4 re-fetched today by source-check.mjs; quotes matched automatically except below.
- W4, S2: script MISSING (JS-rendered); confirmed verbatim by manual WebFetch today.
- T2, T3: PARTIAL due to inline link markup; confirmed verbatim by WebFetch today.
- T7: model-name strings sit in a dropdown; WebFetch today confirms Cohere, Gemini, Voyage options and default server-side embedding (T9).
- X1: lancedb.com/pricing/ now redirects to www.lancedb.com/contact. Vespa pricing returned 403 today; link removed from draft.
