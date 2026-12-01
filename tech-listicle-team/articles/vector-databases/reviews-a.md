`#1` `Pi`

## Pinecone

**Best for managed RAG search** · **9.6 /10** (editorial score) · [Visit Pinecone ↗](https://www.pinecone.io/pricing/)

Pinecone is a fully managed vector database with hybrid search, hosted reranking and the strongest admin controls in this list.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Pinecone homepage screenshot, caption "Pinecone homepage, captured <date>", domain pinecone.io shown]

- **WHY WE PICKED IT:** Pinecone scores full marks on search features, entry access and admin controls. Its docs cover hybrid search, tenant namespaces, hosted reranking and integrated embedding, and the [pricing page](https://www.pinecone.io/pricing/) lists SSO, audit logs, CMEK, private endpoints and SOC 2.
- **WHO IT'S FOR:** Teams that want production RAG search without running database servers themselves.
- **STANDOUT FEATURES:**
  - **Hybrid search:** it ["indexes the text for full-text search and embeds it for semantic search."](https://docs.pinecone.io/guides/search/hybrid-search)
  - **Namespaces per tenant:** ["each namespace is stored separately"](https://docs.pinecone.io/guides/index-data/implement-multitenancy), giving physical isolation between tenants.
  - **Hosted reranking:** [hosted reranking models](https://docs.pinecone.io/guides/search/rerank-results) handle two-stage retrieval on one platform.
  - **Metadata filtering:** filtering ["narrows the candidate pool before ranking"](https://docs.pinecone.io/guides/search/hybrid-search).
- **INTEGRATIONS:** Integrations include LangChain, LlamaIndex, Haystack, n8n, Zapier, Vercel, OpenAI and Cohere, per [Pinecone's integrations docs](https://docs.pinecone.io/integrations/overview).
- **PRICING:** As of Nov 2026, Starter is free, [Builder is $20/month flat](https://www.pinecone.io/pricing/), Standard $50/month minimum usage, Enterprise $500/month minimum; BYOC is by quote.
- **PROS:**
  - Builder is a flat $20 a month, no minimum.
  - SAML SSO starts on Standard; SOC 2 covers every plan.
  - BYOC runs Pinecone inside your own cloud account.
- **CONS:**
  - We found no self-hosted option in its docs.
  - Audit logs, CMEK and private endpoints need Enterprise.
  - BYOC pricing is "Contact us" only.
- **SCORE BREAKDOWN:** Search features 10 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 10

`#2` `We`

## Weaviate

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

## Qdrant

**Best for self-hosting and hybrid cloud** · **9.0 /10** (editorial score) · [Visit Qdrant ↗](https://qdrant.tech/pricing/)

Qdrant is a vector database you can run in its cloud, on your own Kubernetes, or fully air-gapped on your own servers.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Qdrant homepage screenshot, caption "Qdrant homepage, captured <date>", domain qdrant.tech shown]

- **WHY WE PICKED IT:** Qdrant scores full marks on search and deployment. Its Hybrid Cloud lets you ["bring your own Kubernetes"](https://qdrant.tech/), Private Cloud supports air-gapped setups, and its query API fuses dense and sparse search with re-scoring.
- **WHO IT'S FOR:** Platform teams that must keep vector data on their own infrastructure or Kubernetes clusters.
- **STANDOUT FEATURES:**
  - **Hybrid queries:** you can [fuse any combination of queries](https://qdrant.tech/documentation/concepts/hybrid-queries/), then re-score candidates with a richer vector.
  - **Filtered search:** filters apply [during the HNSW search phase](https://qdrant.tech/documentation/overview/), not only afterwards.
  - **Tiered multitenancy:** tenants share collections by payload field; large ones get [dedicated shards](https://qdrant.tech/documentation/guides/multiple-partitions/).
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
