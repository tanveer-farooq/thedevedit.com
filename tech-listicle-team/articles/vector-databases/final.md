---
title: "The 7 best vector databases for 2026"
seo_title: "Best vector databases | TheDevEdit"
meta_description: "The 7 best vector databases for RAG and semantic search in 2026, scored from vendor docs on search features, deployment, pricing and data controls. Prices checked Nov 15, 2026."
slug: vector-databases
url: /vector-databases/
canonical: https://thedevedit.com/vector-databases/
robots: noindex (brief Human input 7, for now)
category: ai
content_type: tools
structure: page-structures.md section 1 (layout of 2026-11-15; docs-based evaluation, house byline)
primary_keyword: vector databases
secondary_keywords:
  - best vector database
  - vector database for rag
  - open source vector database
  - hybrid search vector database
search_intent: "commercial investigation (proposed)"
target_audience: "(proposed) developers and engineering leads building RAG, semantic search or agent memory"
last_updated: 2026-11-15
item_count: 7
word_count: 2854
read_time: "12 min"
revision: 0
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Pinecone"
  - "Weaviate"
  - "Qdrant"
  - "turbopuffer"
  - "Supabase"
  - "Upstash Vector"
  - "Chroma"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED NOV 15, 2026`

# The 7 best vector databases for 2026

Vector databases store embeddings and return the closest matches for RAG, semantic search and agent memory. We ranked 7 from vendor docs and pricing pages, scoring search features, deployment, entry price and admin controls.

Sameer Misger · 12 min read · 7 tools reviewed · prices checked Nov 15, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Pinecone is the best vector database for most teams on our rubric (9.6/10). It documents hybrid search, tenant namespaces, hosted reranking and integrated embedding, and lists SSO, audit logs and customer-managed keys.

Pick Weaviate for open source or Qdrant for self-hosting.

- **BEST OVERALL** · `Pi` **Pinecone** · All five search features, plus a free Starter plan. · [Visit site ↗](https://www.pinecone.io/pricing/) · Read review [LINK PENDING: /pinecone-review/]
- **BEST OPEN SOURCE** · `We` **Weaviate** · Open source, with vectors built in from text and images. · [Visit site ↗](https://weaviate.io/pricing) · Read review [LINK PENDING: /weaviate-review/]
- **BEST SELF-HOSTED** · `Qd` **Qdrant** · Self-host, Hybrid Cloud, or managed cloud on one engine. · [Visit site ↗](https://qdrant.tech/pricing/) · Read review [LINK PENDING: /qdrant-review/]

<!-- 1.3 rubric table only; feeds the "How we score" note -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven vector databases, one published rubric.

On November 15, 2026 we reviewed each database's official docs, pricing pages and security pages. We did not install, run or benchmark any of them, and no vendor saw this article before publication.

Each candidate needed a published price or free tier and current docs. LanceDB, Vespa and Azure AI Search missed because their pricing pages showed no readable prices that day.

| Criterion | Weight | How it is scored |
|---|---|---|
| Search features | 30% | Hybrid dense plus keyword or sparse search, metadata filtering, tenant partitions, server-side reranking or re-scoring, built-in embedding. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, deployment in your own cloud account. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier plus a paid plan from $50/mo or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, monthly minimum on the entry paid plan. |
| Admin and data controls | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, customer-managed keys, private networking, SOC 2 (floor 4). |

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best vector databases compared

Filters: Free tier · Self-hosted option · Business plan with SSO. Sort: Our ranking · Rating · Price low to high. Tick up to 3 tools to compare side by side.

| TOOL | BEST FOR | PRICING (as of Nov 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE | |
|---|---|---|---|---|---|---|---|
| #1 `Pi` Pinecone | Managed RAG search | Builder $20/mo flat; Standard $50/mo minimum usage | Yes (Starter) | Cloud + BYOC | Yes (Standard) | 9.6 | [Visit ↗](https://www.pinecone.io/pricing/) |
| #2 `We` Weaviate | Open source with built-in embeddings | Flex from $45/mo, pay as you go; Premium from $400/mo | Yes (1 cluster) | Cloud + self-hosted | Yes (Premium) | 9.5 | [Visit ↗](https://weaviate.io/pricing) |
| #3 `Qd` Qdrant | Self-hosting and hybrid cloud | Standard usage-based, billed hourly; Premium by minimum spend | Yes (1GB cluster) | Cloud + Hybrid Cloud + self-hosted | Yes (Premium) | 9.0 | [Visit ↗](https://qdrant.tech/pricing/) |
| #4 `tp` turbopuffer | Large search on object storage | Launch $16/mo minimum usage; Scale $256/mo minimum | No | Cloud + BYOC | Yes (Scale) | 8.7 | [Visit ↗](https://turbopuffer.com/pricing) |
| #5 `Su` Supabase | Vectors inside Postgres | Pro from $25/mo; Team from $599/mo | Yes (pauses after 1 week idle) | Cloud + self-hosted | Contact sales (Team) | 8.2 | [Visit ↗](https://supabase.com/pricing) |
| #6 `Up` Upstash Vector | Serverless pay per request | $0.4 per 100K requests; Fixed $60/mo | Yes (10K queries a day) | Cloud | Not documented | 7.5 | [Visit ↗](https://upstash.com/pricing/vector) |
| #7 `Ch` Chroma | Local-first prototyping | Starter $0 plus usage; Team $250/mo plus usage | Yes ($5 monthly credits) | Cloud + self-hosted | Not documented | 7.1 | [Visit ↗](https://www.trychroma.com/pricing) |

Prices checked by hand on Nov 15, 2026 from vendor pricing pages, in USD, for the entry paid plans; most plans add usage charges.

How we score: search features 30% · deployment options 15% · free and entry access 15% · pricing clarity 15% · admin and data controls 25%. Editorial scores from official docs and pricing, not hands-on tests.

Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

`// THE REVIEWS`

## The 7 best vector databases, reviewed

`#1` `Pi`

### Pinecone

**Best for managed RAG search** · **9.6 /10** (editorial score) · [Visit Pinecone ↗](https://www.pinecone.io/pricing/)

Pinecone is a fully managed vector database with hybrid search, hosted reranking and the strongest admin controls in this list.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Pinecone homepage screenshot, caption "Pinecone homepage, captured <date>", domain pinecone.io shown]

- **WHY WE PICKED IT:** Pinecone scores full marks on search features, entry access and admin controls. Its docs cover hybrid search, tenant namespaces, hosted reranking and integrated embedding, and the [pricing page](https://www.pinecone.io/pricing/) lists SSO, audit logs, CMEK, private endpoints and SOC 2.
- **WHO IT'S FOR:** Teams that want production RAG search without running database servers themselves.
- **STANDOUT FEATURES:**
  - **Hybrid search:** it ["indexes the text for full-text search and embeds it for semantic search."](https://docs.pinecone.io/guides/search/hybrid-search)
  - **Namespaces per tenant:** ["each namespace is stored separately"](https://docs.pinecone.io/guides/data/implement-multitenancy), giving physical isolation between tenants.
  - **Hosted reranking:** [hosted reranking models](https://docs.pinecone.io/guides/search/rerank-results) handle two-stage retrieval on one platform.
  - **Metadata filtering:** filtering ["narrows the candidate pool before ranking"](https://docs.pinecone.io/guides/search/hybrid-search).
- **INTEGRATIONS:** Integrations include LangChain, LlamaIndex, Haystack, n8n, Zapier, Vercel, OpenAI and Cohere, per [Pinecone's integrations docs](https://docs.pinecone.io/integrations/overview).
- **PRICING:** As of Nov 2026, Starter is free, [Builder is $20/month flat](https://www.pinecone.io/pricing/), Standard $50/month minimum usage, Enterprise $500/month minimum; BYOC is by quote.
- **PROS:**
  - Builder is a flat $20 a month, no minimum.
  - RBAC and SAML SSO start on the Standard plan.
  - BYOC runs Pinecone inside your own cloud account.
- **CONS:**
  - We found no self-hosted option in its docs.
  - Audit logs, CMEK and private endpoints need Enterprise.
  - BYOC pricing is "Contact us" only.
- **SCORE BREAKDOWN:** Search features 10 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 10

`#2` `We`

### Weaviate

**Best open source with built-in embeddings** · **9.5 /10** (editorial score) · [Visit Weaviate ↗](https://weaviate.io/pricing)

Weaviate is an open-source vector database that builds embeddings for you and runs in its cloud, yours, or on your servers.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Weaviate homepage screenshot, caption "Weaviate homepage, captured <date>", domain weaviate.io shown]

- **WHY WE PICKED IT:** Weaviate takes full marks on search, deployment and entry access. It runs [as Weaviate Cloud or self-managed](https://docs.weaviate.io/deploy), offers ["built-in vector generation"](https://weaviate.io/), and has a free cluster plus Flex from $45 a month.
- **WHO IT'S FOR:** Developers who want open-source vector search without building a separate embedding pipeline.
- **STANDOUT FEATURES:**
  - **Hybrid search:** it fuses [vector and BM25F keyword results](https://docs.weaviate.io/weaviate/search/hybrid) into one ranked list.
  - **MMR reranking:** [Maximal Marginal Relevance reranks results](https://docs.weaviate.io/weaviate/search/hybrid) to balance relevance with diversity.
  - **Multi-tenancy:** ["Each tenant is stored on a separate shard"](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy), invisible to other tenants.
  - **Built-in vectorizers:** text and images become vectors with ["no external embedding pipeline required."](https://weaviate.io/)
- **INTEGRATIONS:** Model integrations include OpenAI, Anthropic, Cohere, Google, AWS, Mistral, Hugging Face and Ollama, per [Weaviate's model provider docs](https://docs.weaviate.io/weaviate/model-providers).
- **PRICING:** As of Nov 2026, Free is $0 for one cluster, [Flex starts at $45/mo](https://weaviate.io/pricing) pay as you go, and Premium is by sales.
- **PROS:**
  - RBAC is included on every plan, Free too.
  - Self-host it or use Weaviate Cloud.
  - [Weaviate Cloud is SOC 2 audited](https://weaviate.io/pricing).
- **CONS:**
  - We found no audit logs in its docs.
  - SSO needs Premium; customer keys need Premium dedicated.
  - Flex carries a $45 monthly minimum.
- **SCORE BREAKDOWN:** Search features 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 8 · Admin and data 9

`#3` `Qd`

### Qdrant

**Best for self-hosting and hybrid cloud** · **9.0 /10** (editorial score) · [Visit Qdrant ↗](https://qdrant.tech/pricing/)

Qdrant is a vector database you can run in its cloud, on your own Kubernetes, or fully air-gapped on your own servers.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Qdrant homepage screenshot, caption "Qdrant homepage, captured <date>", domain qdrant.tech shown]

- **WHY WE PICKED IT:** Qdrant scores full marks on search and deployment. Its Hybrid Cloud lets you ["bring your own Kubernetes"](https://qdrant.tech/), Private Cloud supports air-gapped setups, and its query API fuses dense and sparse search with re-scoring.
- **WHO IT'S FOR:** Platform teams that must keep vector data on their own infrastructure or Kubernetes clusters.
- **STANDOUT FEATURES:**
  - **Hybrid queries:** you can [fuse any combination of queries](https://qdrant.tech/documentation/search/hybrid-queries/), then re-score candidates with a richer vector.
  - **Filtered search:** filters apply [during the HNSW search phase](https://qdrant.tech/documentation/overview/), not only afterwards.
  - **Tiered multitenancy:** tenants share collections by payload field; large ones get [dedicated shards](https://qdrant.tech/documentation/manage-data/multitenancy/).
  - **Cloud inference:** [free cloud inference with selected models](https://qdrant.tech/pricing/) creates embeddings inside Qdrant Cloud.
- **INTEGRATIONS:** Integrations include LangChain, LangGraph, LlamaIndex, Haystack, CrewAI, Mastra, DSPy and Mem0, per [Qdrant's frameworks docs](https://qdrant.tech/documentation/frameworks/).
- **PRICING:** As of Nov 2026, Free is a [1GB single-node cluster](https://qdrant.tech/pricing/), Standard is usage-based and billed hourly, and Premium needs a minimum spend.
- **PROS:**
  - Cloud, Hybrid Cloud and air-gapped Private Cloud options.
  - [Granular RBAC](https://qdrant.tech/documentation/cloud-rbac/) for Qdrant Cloud resources.
  - Homepage states ["SOC2 & HIPAA compliant"](https://qdrant.tech/).
- **CONS:**
  - Standard shows no published dollar price on the pricing page.
  - SSO and private VPC links need Premium.
  - We found no audit logs in its docs.
- **SCORE BREAKDOWN:** Search features 10 · Deployment options 10 · Free and entry 8 · Pricing clarity 7 · Admin and data 9

`#4` `tp`

### turbopuffer

**Best for large search on object storage** · **8.7 /10** (editorial score) · [Visit turbopuffer ↗](https://turbopuffer.com/pricing)

turbopuffer is an object-storage native search engine that pairs vector search with BM25 full-text search and server-side rank fusion.

<!-- END OF CARD -->

turbopuffer says it uses ["only object storage for state and NVMe SSD with memory cache for compute"](https://turbopuffer.com/docs).

[NEEDS HUMAN INPUT: turbopuffer homepage screenshot, caption "turbopuffer homepage, captured <date>", domain turbopuffer.com shown]

- **WHY WE PICKED IT:** Its docs cover hybrid search, with ["server-side rank fusion via RRF"](https://turbopuffer.com/docs/hybrid) and native reranking. Pricing clarity scores 9 because [every tier has a published price](https://turbopuffer.com/pricing), enterprise included.
- **WHO IT'S FOR:** Teams with large or fast-growing indexes that want search costs tied to object storage, not memory.
- **STANDOUT FEATURES:**
  - **Native reranking:** [set `rerank_by` on the multi-query](https://turbopuffer.com/docs/hybrid) to score and reorder combined candidates.
  - **Filtered search:** filters run ["against an inverted index"](https://turbopuffer.com/docs) alongside vector and full-text queries.
  - **Built-in embedding:** the [quickstart](https://turbopuffer.com/docs/quickstart) says ["turbopuffer embeds your text on writes and queries"](https://turbopuffer.com/docs/quickstart).
  - **BYOC:** deploy [into your own AWS, GCP, or Azure account](https://turbopuffer.com/docs/byoc) with Standard or Managed BYOC.
- **INTEGRATIONS:** Optional client-side embedding models include Cohere, Google Gemini and Voyage AI, shown in the [turbopuffer quickstart](https://turbopuffer.com/docs/quickstart), plus SDKs for languages including Python, TypeScript, Go, Java and Ruby.
- **PRICING:** As of Nov 2026, [launch has a $16/mo minimum usage](https://turbopuffer.com/pricing); scale has a $256/mo minimum; enterprise starts at $4,096/mo with a 35% usage premium.
- **PROS:**
  - [SOC 2 report and GDPR-ready DPA](https://turbopuffer.com/pricing) on every plan.
  - [SSO and audit logs](https://turbopuffer.com/pricing) start on the scale plan.
  - [Per-namespace CMEK](https://turbopuffer.com/pricing) and private networking on enterprise.
- **CONS:**
  - We found no free tier on its [pricing page](https://turbopuffer.com/pricing).
  - [Unused minimum amounts](https://turbopuffer.com/pricing) don't roll over to next month.
  - We found no RBAC in its [docs](https://turbopuffer.com/docs) or pricing page.
- **SCORE BREAKDOWN:** Search features 9 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 9

`#5` `Su`

### Supabase

**Best for vectors inside Postgres** · **8.2 /10** (editorial score) · [Visit Supabase ↗](https://supabase.com/pricing)

Supabase is a Postgres platform that adds vector search through pgvector, with hybrid keyword search and row-level security on results.

<!-- END OF CARD -->

Supabase calls it ["an open source toolkit for developing AI applications using Postgres and pgvector."](https://supabase.com/docs/guides/ai)

[NEEDS HUMAN INPUT: Supabase homepage screenshot, caption "Supabase homepage, captured <date>", domain supabase.com shown]

- **WHY WE PICKED IT:** Entry access scores full marks: a [Free plan and Pro from $25/mo](https://supabase.com/pricing). Its docs show [hybrid search with `tsvector` and `pgvector`](https://supabase.com/docs/guides/ai/hybrid-search) in plain Postgres.
- **WHO IT'S FOR:** Teams already on Postgres that want embeddings next to their app data, auth and permissions.
- **STANDOUT FEATURES:**
  - **Permission-aware search:** row-level security can [restrict which documents a vector similarity search returns](https://supabase.com/docs/guides/ai/rag-with-permissions).
  - **Embeddings in Edge Functions:** generate embeddings [using open source models directly in Edge Functions](https://supabase.com/docs/guides/ai).
  - **Self-hosting:** run it yourself with [the Docker setup or the Supabase CLI](https://supabase.com/pricing).
- **INTEGRATIONS:** Integrations include OpenAI, Hugging Face, LangChain and LlamaIndex, listed in the [Supabase AI and vectors docs](https://supabase.com/docs/guides/ai).
- **PRICING:** As of Nov 2026, [Free is $0, Pro is from $25/mo](https://supabase.com/pricing), Team is from $599/mo and Enterprise is custom.
- **PROS:**
  - [Team adds SOC 2, ISO 27001 and listed dashboard SSO](https://supabase.com/pricing).
  - [Platform audit logs](https://supabase.com/pricing) are included on Team and Enterprise.
  - Vectors, auth and app tables share [one Postgres database](https://supabase.com/docs/guides/ai).
- **CONS:**
  - [Free projects pause](https://supabase.com/pricing) after one week of inactivity.
  - We found no customer-managed keys in its [pricing page](https://supabase.com/pricing).
  - We found no tenant partitions or reranking in its [AI docs](https://supabase.com/docs/guides/ai).
- **SCORE BREAKDOWN:** Search features 7 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 8

`#6` `Up`

### Upstash Vector

**Best for serverless pay per request** · **7.5 /10** (editorial score) · [Visit Upstash Vector ↗](https://upstash.com/pricing/vector)

Upstash Vector is a serverless vector database billed per request, with hybrid indexes, namespaces and hosted embedding models.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Search scores 9 because [hybrid indexes "manage a dense and a sparse index component for you"](https://upstash.com/docs/vector/features/hybridindexes). Entry access is full marks: a free plan plus [pay as you go at $0.4 per 100K requests](https://upstash.com/pricing/vector).
- **WHO IT'S FOR:** Developers on serverless apps who want vector search priced by request, not by cluster.
- **STANDOUT FEATURES:**
  - **Hybrid indexes:** one index holds [dense and sparse components](https://upstash.com/docs/vector/features/hybridindexes), so keyword and semantic search share it.
  - **Hosted embedding:** Upstash ["provides some hosted models"](https://upstash.com/docs/vector/features/hybridindexes) so you can upsert and query raw text.
  - **Namespaces:** you can [partition a single index into multiple isolated namespaces](https://upstash.com/docs/vector/features/namespaces).
  - **SQL-like filters:** metadata filters use a [syntax that resembles SQL](https://upstash.com/docs/vector/features/filtering).
- **INTEGRATIONS:** Integrations include [LangChain](https://upstash.com/docs/vector/integrations/langchain), [LlamaIndex](https://upstash.com/docs/vector/integrations/llamaindex), [LlamaParse](https://upstash.com/docs/vector/integrations/llamaparse), the [Vercel AI SDK](https://upstash.com/docs/vector/integrations/ai-sdk), [Flowise](https://upstash.com/docs/vector/integrations/flowise) and [Langflow](https://upstash.com/docs/vector/integrations/langflow), all documented in Upstash's own docs.
- **PRICING:** As of Nov 2026, [Free is $0 with 10K daily queries and 1 GB](https://upstash.com/pricing/vector); pay as you go is $0.4 per 100K requests; Fixed is $60/mo; Pro is "Contact Us."
- **PROS:**
  - [Free plan](https://upstash.com/pricing/vector) allows 100 namespaces and 1 GB of data.
  - [Fixed plan](https://upstash.com/pricing/vector) adds a 99.9% uptime SLA.
  - Hosted models remove a separate embedding pipeline.
- **CONS:**
  - We found no server-side reranking in its docs.
  - Managed only; we found no self-hosted or BYOC option.
  - We found no SSO, RBAC or SOC 2 on fetched pages.
- **SCORE BREAKDOWN:** Search features 9 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and data 4

`#7` `Ch`

### Chroma

**Best for local-first prototyping** · **7.1 /10** (editorial score) · [Visit Chroma ↗](https://www.trychroma.com/pricing)

Chroma is an Apache 2.0 vector database you can run locally, self-host or use as the managed Chroma Cloud.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Chroma says you can ["run it locally, self-host, or use Chroma Cloud"](https://docs.trychroma.com/docs/overview/introduction), which suits prototypes that later move to production. Chroma Cloud also adds [dense plus sparse hybrid search with RRF](https://docs.trychroma.com/cloud/search-api/hybrid-search).
- **WHO IT'S FOR:** Developers prototyping RAG on a laptop who want the same API in a managed cloud later.
- **STANDOUT FEATURES:**
  - **Open source:** ["Chroma is licensed under Apache 2.0"](https://docs.trychroma.com/docs/overview/introduction).
  - **Hybrid RRF:** Cloud search combines [dense semantic and sparse keyword embeddings](https://docs.trychroma.com/cloud/search-api/hybrid-search) with rank fusion.
  - **Filtered ranking:** each RRF component ["operates on the documents that pass the filter"](https://docs.trychroma.com/cloud/search-api/hybrid-search).
  - **SOC 2 cloud:** [Chroma Cloud is SOC 2 Type II certified](https://docs.trychroma.com/cloud/getting-started).
- **INTEGRATIONS:** Integrations include OpenAI, Cohere, Hugging Face, Ollama, LangChain, LlamaIndex and Haystack, per [Chroma's integrations docs](https://docs.trychroma.com/integrations/chroma-integrations).
- **PRICING:** As of Nov 2026, [Starter is $0/mo plus usage with $5 free credits](https://www.trychroma.com/pricing); Team is $250/mo plus usage with $100 credits; Enterprise is custom.
- **PROS:**
  - [Usage rates are published](https://www.trychroma.com/pricing): $2.50 per GiB written.
  - Storage costs [$0.33 per GiB per month](https://www.trychroma.com/pricing).
  - Same database runs locally, self-hosted or in Cloud.
- **CONS:**
  - [Team plan](https://www.trychroma.com/pricing) jumps to $250/mo plus usage.
  - We found no SSO, RBAC or audit logs in its docs.
  - We found no tenant partitions or server-side reranking documented.
- **SCORE BREAKDOWN:** Search features 7 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 5

<!-- 1.7 Heading adapted from "Tested, but not in the top 10" (no tools were tested for this article). -->

`// ALSO CONSIDERED`

## Reviewed, but not in the top 7

- `La` **LanceDB**: Not scored: its pricing page [redirects to a contact form](https://www.lancedb.com/contact), with no plans or prices, as of Nov 15, 2026.
- `Ve` **Vespa**: Not scored: its pricing page returned an error and showed no readable price on Nov 15, 2026.
- `Az` **Azure AI Search**: Not scored: its [pricing page](https://azure.microsoft.com/en-us/pricing/details/search/) showed placeholders, not prices, on Nov 15, 2026.

<!-- 1.9 -->

`// FAQ`

## FAQs about vector databases

**What is a vector database?**
A vector database stores embeddings, the number arrays a model makes from text or images, and returns the items closest to a query. Most on this list also filter by metadata and mix in keyword search, which RAG apps use to fetch the right passages.

**Do I need a separate vector database if I already use Postgres?**
Not always: pgvector adds vector search to Postgres, and Supabase documents [hybrid search with `tsvector` and `pgvector`](https://supabase.com/docs/guides/ai/hybrid-search) in one database. A dedicated database adds features we found no Supabase docs for, such as tenant partitions and server-side reranking.

**Which vector database is free to start?**
Pinecone, Weaviate, Qdrant, Supabase, Upstash Vector and Chroma all list a free tier as of Nov 2026; turbopuffer does not. Supabase pauses free projects after one week idle, and Chroma's free Starter plan comes with $5 in monthly credits.

**What is hybrid search in a vector database?**
Hybrid search runs a vector search and a keyword search, then fuses the two result lists into one ranking. Every database here documents a form of it, and several fuse results with reciprocal rank fusion (RRF).

**Which vector databases can I self-host?**
Weaviate, Qdrant, Supabase and Chroma document self-hosting. Pinecone and turbopuffer instead offer BYOC, deployment into your own cloud account. We found only managed cloud for Upstash Vector.

<!-- 1.10 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

**Built a vector database? Send it in.** We review every submission against the same rubric. Listing is free. Get your tool listed [LINK PENDING: submit page, URL not set]
