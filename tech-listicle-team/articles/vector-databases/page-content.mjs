// Generated from vector-databases/final.md by final-to-content.mjs. Edit final.md, not this file.
export default {
 "cat": "ai",
 "crumb": "Best vector databases",
 "updated": "UPDATED NOV 15, 2026",
 "h1": "The 7 best vector databases",
 "h1Muted": "for 2026",
 "dek": "Vector databases store embeddings and return the closest matches for RAG, semantic search and agent memory. We ranked 7 from vendor docs and pricing pages, scoring search features, deployment, entry price and admin controls.",
 "meta": "12 min read · 7 tools reviewed · prices checked Nov 15, 2026",
 "seo": {
  "title": "Best vector databases | TheDevEdit",
  "description": "The 7 best vector databases for RAG and semantic search in 2026, scored from vendor docs on search features, deployment, pricing and data controls. Prices checked Nov 15, 2026.",
  "canonical": "https://thedevedit.com/vector-databases/",
  "datePublished": "2026-11-15",
  "dateModified": "2026-11-15"
 },
 "author": {
  "name": "Sameer Misger",
  "role": "Writer and reviewer, AI and developer tools",
  "bio": "Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first."
 },
 "shortAnswer": "Pinecone is the best vector database for most teams on our rubric (9.6/10). It documents hybrid search, tenant namespaces, hosted reranking and integrated embedding, and lists SSO, audit logs and customer-managed keys. Pick Weaviate for open source or Qdrant for self-hosting.",
 "toc": [
  {
   "href": "#summary",
   "label": "The short answer"
  },
  {
   "href": "#how-we-evaluated",
   "label": "How we evaluated"
  },
  {
   "href": "#compare",
   "label": "Comparison table"
  },
  {
   "href": "#reviews",
   "label": "The 7 best vector databases, reviewed"
  },
  {
   "href": "#choose",
   "label": "How to choose"
  },
  {
   "href": "#faq",
   "label": "FAQ"
  }
 ],
 "quickPicks": [
  {
   "id": "pinecone",
   "label": "BEST OVERALL",
   "line": "All five search features, plus a free Starter plan."
  },
  {
   "id": "weaviate",
   "label": "BEST OPEN SOURCE",
   "line": "Open source, with vectors built in from text and images."
  },
  {
   "id": "qdrant",
   "label": "BEST SELF-HOSTED",
   "line": "Self-host, Hybrid Cloud, or managed cloud on one engine."
  }
 ],
 "method": {
  "h2": "Seven vector databases,",
  "h2Muted": "one published rubric.",
  "body": [
   "On November 15, 2026 we reviewed each database's official docs, pricing pages and security pages. We did not install, run or benchmark any of them, and no vendor saw this article before publication.",
   "Each candidate needed a published price or free tier and current docs. LanceDB, Vespa and Azure AI Search missed because their pricing pages showed no readable prices that day."
  ],
  "rubric": [
   {
    "k": "Search features",
    "w": "30%",
    "d": "Hybrid dense plus keyword or sparse search, metadata filtering, tenant partitions, server-side reranking or re-scoring, built-in embedding. 10 = all five, minus 1 each missing."
   },
   {
    "k": "Deployment options",
    "w": "15%",
    "d": "Managed cloud, self-hosted, deployment in your own cloud account. 10 = all three, 8 = two, 6 = one."
   },
   {
    "k": "Free and entry access",
    "w": "15%",
    "d": "10 = free tier plus a paid plan from $50/mo or less. 8 = one holds; 6 = neither."
   },
   {
    "k": "Pricing clarity",
    "w": "15%",
    "d": "From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, monthly minimum on the entry paid plan."
   },
   {
    "k": "Admin and data controls",
    "w": "25%"
   }
  ],
  "after": [
   "|"
  ]
 },
 "table": {
  "h2": "Best vector databases compared",
  "note": "Prices checked by hand on Nov 15, 2026 from vendor pricing pages, in USD, for the entry paid plans; most plans add usage charges.\n\nHow we score: search features 30% · deployment options 15% · free and entry access 15% · pricing clarity 15% · admin and data controls 25%. Editorial scores from official docs and pricing, not hands-on tests.\n\nVendors can't pay for a ranking. Some links earn us a commission."
 },
 "filters": [
  {
   "key": "free",
   "label": "Free tier",
   "field": "freeTier"
  },
  {
   "key": "self",
   "label": "Self-hosted option",
   "field": "deployment",
   "match": "both|self"
  },
  {
   "key": "sso",
   "label": "Business plan with SSO",
   "field": "sso"
  }
 ],
 "reviewsH2": "The 7 best vector databases, reviewed",
 "tools": [
  {
   "id": "pinecone",
   "name": "Pinecone",
   "initial": "Pi",
   "bestFor": "Best for managed RAG search",
   "bestForShort": "Managed RAG search",
   "score": 9.6,
   "price": "Builder $20/mo flat; Standard $50/mo minimum usage",
   "priceSort": 20,
   "freeTier": true,
   "freeLabel": "Yes (Starter)",
   "deployment": "Cloud + BYOC",
   "sso": true,
   "ssoLabel": "Yes (Standard)",
   "site": "https://www.pinecone.io/pricing/",
   "scores": [
    [
     "Search features",
     10
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and data",
     10
    ]
   ],
   "summary": "Pinecone is a fully managed vector database with hybrid search, hosted reranking and the strongest admin controls in this list.",
   "summaryRest": [],
   "whoFor": "Teams that want production RAG search without running database servers themselves.",
   "pricingDetail": "As of Nov 2026, Starter is free, [Builder is $20/month flat](https://www.pinecone.io/pricing/), Standard $50/month minimum usage, Enterprise $500/month minimum; BYOC is by quote.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Pinecone scores full marks on search features, entry access and admin controls. Its docs cover hybrid search, tenant namespaces, hosted reranking and integrated embedding, and the [pricing page](https://www.pinecone.io/pricing/) lists SSO, audit logs, CMEK, private endpoints and SOC 2."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want production RAG search without running database servers themselves."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hybrid search:** it [\"indexes the text for full-text search and embeds it for semantic search.\"](https://docs.pinecone.io/guides/search/hybrid-search)",
      "**Namespaces per tenant:** [\"each namespace is stored separately\"](https://docs.pinecone.io/guides/data/implement-multitenancy), giving physical isolation between tenants.",
      "**Hosted reranking:** [hosted reranking models](https://docs.pinecone.io/guides/search/rerank-results) handle two-stage retrieval on one platform.",
      "**Metadata filtering:** filtering [\"narrows the candidate pool before ranking\"](https://docs.pinecone.io/guides/search/hybrid-search)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include LangChain, LlamaIndex, Haystack, n8n, Zapier, Vercel, OpenAI and Cohere, per [Pinecone's integrations docs](https://docs.pinecone.io/integrations/overview)."
    ],
    [
     "PRICING",
     "As of Nov 2026, Starter is free, [Builder is $20/month flat](https://www.pinecone.io/pricing/), Standard $50/month minimum usage, Enterprise $500/month minimum; BYOC is by quote."
    ],
    [
     "PROS",
     [
      "Builder is a flat $20 a month, no minimum.",
      "RBAC and SAML SSO start on the Standard plan.",
      "BYOC runs Pinecone inside your own cloud account."
     ]
    ],
    [
     "CONS",
     [
      "We found no self-hosted option in its docs.",
      "Audit logs, CMEK and private endpoints need Enterprise.",
      "BYOC pricing is \"Contact us\" only."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "weaviate",
   "name": "Weaviate",
   "initial": "We",
   "bestFor": "Best open source with built-in embeddings",
   "bestForShort": "Open source with built-in embeddings",
   "score": 9.5,
   "price": "Flex from $45/mo, pay as you go; Premium from $400/mo",
   "priceSort": 45,
   "freeTier": true,
   "freeLabel": "Yes (1 cluster)",
   "deployment": "Cloud + self-hosted",
   "sso": true,
   "ssoLabel": "Yes (Premium)",
   "site": "https://weaviate.io/pricing",
   "scores": [
    [
     "Search features",
     10
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     8
    ],
    [
     "Admin and data",
     9
    ]
   ],
   "summary": "Weaviate is an open-source vector database that builds embeddings for you and runs in its cloud, yours, or on your servers.",
   "summaryRest": [],
   "whoFor": "Developers who want open-source vector search without building a separate embedding pipeline.",
   "pricingDetail": "As of Nov 2026, Free is $0 for one cluster, [Flex starts at $45/mo](https://weaviate.io/pricing) pay as you go, and Premium is by sales.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Weaviate takes full marks on search, deployment and entry access. It runs [as Weaviate Cloud or self-managed](https://docs.weaviate.io/deploy), offers [\"built-in vector generation\"](https://weaviate.io/), and has a free cluster plus Flex from $45 a month."
    ],
    [
     "WHO IT'S FOR",
     "Developers who want open-source vector search without building a separate embedding pipeline."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hybrid search:** it fuses [vector and BM25F keyword results](https://docs.weaviate.io/weaviate/search/hybrid) into one ranked list.",
      "**MMR reranking:** [Maximal Marginal Relevance reranks results](https://docs.weaviate.io/weaviate/search/hybrid) to balance relevance with diversity.",
      "**Multi-tenancy:** [\"Each tenant is stored on a separate shard\"](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy), invisible to other tenants.",
      "**Built-in vectorizers:** text and images become vectors with [\"no external embedding pipeline required.\"](https://weaviate.io/)"
     ]
    ],
    [
     "INTEGRATIONS",
     "Model integrations include OpenAI, Anthropic, Cohere, Google, AWS, Mistral, Hugging Face and Ollama, per [Weaviate's model provider docs](https://docs.weaviate.io/weaviate/model-providers)."
    ],
    [
     "PRICING",
     "As of Nov 2026, Free is $0 for one cluster, [Flex starts at $45/mo](https://weaviate.io/pricing) pay as you go, and Premium is by sales."
    ],
    [
     "PROS",
     [
      "RBAC is included on every plan, Free too.",
      "Self-host it or use Weaviate Cloud.",
      "[Weaviate Cloud is SOC 2 audited](https://weaviate.io/pricing)."
     ]
    ],
    [
     "CONS",
     [
      "We found no audit logs in its docs.",
      "SSO needs Premium; customer keys need Premium dedicated.",
      "Flex carries a $45 monthly minimum."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "qdrant",
   "name": "Qdrant",
   "initial": "Qd",
   "bestFor": "Best for self-hosting and hybrid cloud",
   "bestForShort": "Self-hosting and hybrid cloud",
   "score": 9,
   "price": "Standard usage-based, billed hourly; Premium by minimum spend",
   "priceSort": 999,
   "freeTier": true,
   "freeLabel": "Yes (1GB cluster)",
   "deployment": "Cloud + Hybrid Cloud + self-hosted",
   "sso": true,
   "ssoLabel": "Yes (Premium)",
   "site": "https://qdrant.tech/pricing/",
   "scores": [
    [
     "Search features",
     10
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     7
    ],
    [
     "Admin and data",
     9
    ]
   ],
   "summary": "Qdrant is a vector database you can run in its cloud, on your own Kubernetes, or fully air-gapped on your own servers.",
   "summaryRest": [],
   "whoFor": "Platform teams that must keep vector data on their own infrastructure or Kubernetes clusters.",
   "pricingDetail": "As of Nov 2026, Free is a [1GB single-node cluster](https://qdrant.tech/pricing/), Standard is usage-based and billed hourly, and Premium needs a minimum spend.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Qdrant scores full marks on search and deployment. Its Hybrid Cloud lets you [\"bring your own Kubernetes\"](https://qdrant.tech/), Private Cloud supports air-gapped setups, and its query API fuses dense and sparse search with re-scoring."
    ],
    [
     "WHO IT'S FOR",
     "Platform teams that must keep vector data on their own infrastructure or Kubernetes clusters."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hybrid queries:** you can [fuse any combination of queries](https://qdrant.tech/documentation/search/hybrid-queries/), then re-score candidates with a richer vector.",
      "**Filtered search:** filters apply [during the HNSW search phase](https://qdrant.tech/documentation/overview/), not only afterwards.",
      "**Tiered multitenancy:** tenants share collections by payload field; large ones get [dedicated shards](https://qdrant.tech/documentation/manage-data/multitenancy/).",
      "**Cloud inference:** [free cloud inference with selected models](https://qdrant.tech/pricing/) creates embeddings inside Qdrant Cloud."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include LangChain, LangGraph, LlamaIndex, Haystack, CrewAI, Mastra, DSPy and Mem0, per [Qdrant's frameworks docs](https://qdrant.tech/documentation/frameworks/)."
    ],
    [
     "PRICING",
     "As of Nov 2026, Free is a [1GB single-node cluster](https://qdrant.tech/pricing/), Standard is usage-based and billed hourly, and Premium needs a minimum spend."
    ],
    [
     "PROS",
     [
      "Cloud, Hybrid Cloud and air-gapped Private Cloud options.",
      "[Granular RBAC](https://qdrant.tech/documentation/cloud-rbac/) for Qdrant Cloud resources.",
      "Homepage states [\"SOC2 & HIPAA compliant\"](https://qdrant.tech/)."
     ]
    ],
    [
     "CONS",
     [
      "Standard shows no published dollar price on the pricing page.",
      "SSO and private VPC links need Premium.",
      "We found no audit logs in its docs."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "turbopuffer",
   "name": "turbopuffer",
   "initial": "tp",
   "bestFor": "Best for large search on object storage",
   "bestForShort": "Large search on object storage",
   "score": 8.7,
   "price": "Launch $16/mo minimum usage; Scale $256/mo minimum",
   "priceSort": 16,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Cloud + BYOC",
   "sso": true,
   "ssoLabel": "Yes (Scale)",
   "site": "https://turbopuffer.com/pricing",
   "scores": [
    [
     "Search features",
     9
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and data",
     9
    ]
   ],
   "summary": "turbopuffer is an object-storage native search engine that pairs vector search with BM25 full-text search and server-side rank fusion.",
   "summaryRest": [
    "turbopuffer says it uses [\"only object storage for state and NVMe SSD with memory cache for compute\"](https://turbopuffer.com/docs)."
   ],
   "whoFor": "Teams with large or fast-growing indexes that want search costs tied to object storage, not memory.",
   "pricingDetail": "As of Nov 2026, [launch has a $16/mo minimum usage](https://turbopuffer.com/pricing); scale has a $256/mo minimum; enterprise starts at $4,096/mo with a 35% usage premium.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Its docs cover hybrid search, with [\"server-side rank fusion via RRF\"](https://turbopuffer.com/docs/hybrid) and native reranking. Pricing clarity scores 9 because [every tier has a published price](https://turbopuffer.com/pricing), enterprise included."
    ],
    [
     "WHO IT'S FOR",
     "Teams with large or fast-growing indexes that want search costs tied to object storage, not memory."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Native reranking:** [set `rerank_by` on the multi-query](https://turbopuffer.com/docs/hybrid) to score and reorder combined candidates.",
      "**Filtered search:** filters run [\"against an inverted index\"](https://turbopuffer.com/docs) alongside vector and full-text queries.",
      "**Built-in embedding:** the [quickstart](https://turbopuffer.com/docs/quickstart) says [\"turbopuffer embeds your text on writes and queries\"](https://turbopuffer.com/docs/quickstart).",
      "**BYOC:** deploy [into your own AWS, GCP, or Azure account](https://turbopuffer.com/docs/byoc) with Standard or Managed BYOC."
     ]
    ],
    [
     "INTEGRATIONS",
     "Optional client-side embedding models include Cohere, Google Gemini and Voyage AI, shown in the [turbopuffer quickstart](https://turbopuffer.com/docs/quickstart), plus SDKs for languages including Python, TypeScript, Go, Java and Ruby."
    ],
    [
     "PRICING",
     "As of Nov 2026, [launch has a $16/mo minimum usage](https://turbopuffer.com/pricing); scale has a $256/mo minimum; enterprise starts at $4,096/mo with a 35% usage premium."
    ],
    [
     "PROS",
     [
      "[SOC 2 report and GDPR-ready DPA](https://turbopuffer.com/pricing) on every plan.",
      "[SSO and audit logs](https://turbopuffer.com/pricing) start on the scale plan.",
      "[Per-namespace CMEK](https://turbopuffer.com/pricing) and private networking on enterprise."
     ]
    ],
    [
     "CONS",
     [
      "We found no free tier on its [pricing page](https://turbopuffer.com/pricing).",
      "[Unused minimum amounts](https://turbopuffer.com/pricing) don't roll over to next month.",
      "We found no RBAC in its [docs](https://turbopuffer.com/docs) or pricing page."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "supabase",
   "name": "Supabase",
   "initial": "Su",
   "bestFor": "Best for vectors inside Postgres",
   "bestForShort": "Vectors inside Postgres",
   "score": 8.2,
   "price": "Pro from $25/mo; Team from $599/mo",
   "priceSort": 25,
   "freeTier": true,
   "freeLabel": "Yes (pauses after 1 week idle)",
   "deployment": "Cloud + self-hosted",
   "sso": false,
   "ssoLabel": "Contact sales (Team)",
   "site": "https://supabase.com/pricing",
   "scores": [
    [
     "Search features",
     7
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and data",
     8
    ]
   ],
   "summary": "Supabase is a Postgres platform that adds vector search through pgvector, with hybrid keyword search and row-level security on results.",
   "summaryRest": [
    "Supabase calls it [\"an open source toolkit for developing AI applications using Postgres and pgvector.\"](https://supabase.com/docs/guides/ai)"
   ],
   "whoFor": "Teams already on Postgres that want embeddings next to their app data, auth and permissions.",
   "pricingDetail": "As of Nov 2026, [Free is $0, Pro is from $25/mo](https://supabase.com/pricing), Team is from $599/mo and Enterprise is custom.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Entry access scores full marks: a [Free plan and Pro from $25/mo](https://supabase.com/pricing). Its docs show [hybrid search with `tsvector` and `pgvector`](https://supabase.com/docs/guides/ai/hybrid-search) in plain Postgres."
    ],
    [
     "WHO IT'S FOR",
     "Teams already on Postgres that want embeddings next to their app data, auth and permissions."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Permission-aware search:** row-level security can [restrict which documents a vector similarity search returns](https://supabase.com/docs/guides/ai/rag-with-permissions).",
      "**Embeddings in Edge Functions:** generate embeddings [using open source models directly in Edge Functions](https://supabase.com/docs/guides/ai).",
      "**Self-hosting:** run it yourself with [the Docker setup or the Supabase CLI](https://supabase.com/pricing)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include OpenAI, Hugging Face, LangChain and LlamaIndex, listed in the [Supabase AI and vectors docs](https://supabase.com/docs/guides/ai)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Free is $0, Pro is from $25/mo](https://supabase.com/pricing), Team is from $599/mo and Enterprise is custom."
    ],
    [
     "PROS",
     [
      "[Team adds SOC 2, ISO 27001 and listed dashboard SSO](https://supabase.com/pricing).",
      "[Platform audit logs](https://supabase.com/pricing) are included on Team and Enterprise.",
      "Vectors, auth and app tables share [one Postgres database](https://supabase.com/docs/guides/ai)."
     ]
    ],
    [
     "CONS",
     [
      "[Free projects pause](https://supabase.com/pricing) after one week of inactivity.",
      "We found no customer-managed keys in its [pricing page](https://supabase.com/pricing).",
      "We found no tenant partitions or reranking in its [AI docs](https://supabase.com/docs/guides/ai)."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "upstash-vector",
   "name": "Upstash Vector",
   "initial": "Up",
   "bestFor": "Best for serverless pay per request",
   "bestForShort": "Serverless pay per request",
   "score": 7.5,
   "price": "$0.4 per 100K requests; Fixed $60/mo",
   "priceSort": 0.4,
   "freeTier": true,
   "freeLabel": "Yes (10K queries a day)",
   "deployment": "Cloud",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://upstash.com/pricing/vector",
   "scores": [
    [
     "Search features",
     9
    ],
    [
     "Deployment options",
     6
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and data",
     4
    ]
   ],
   "summary": "Upstash Vector is a serverless vector database billed per request, with hybrid indexes, namespaces and hosted embedding models.",
   "summaryRest": [],
   "whoFor": "Developers on serverless apps who want vector search priced by request, not by cluster.",
   "pricingDetail": "As of Nov 2026, [Free is $0 with 10K daily queries and 1 GB](https://upstash.com/pricing/vector); pay as you go is $0.4 per 100K requests; Fixed is $60/mo; Pro is \"Contact Us.\"",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Search scores 9 because [hybrid indexes \"manage a dense and a sparse index component for you\"](https://upstash.com/docs/vector/features/hybridindexes). Entry access is full marks: a free plan plus [pay as you go at $0.4 per 100K requests](https://upstash.com/pricing/vector)."
    ],
    [
     "WHO IT'S FOR",
     "Developers on serverless apps who want vector search priced by request, not by cluster."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hybrid indexes:** one index holds [dense and sparse components](https://upstash.com/docs/vector/features/hybridindexes), so keyword and semantic search share it.",
      "**Hosted embedding:** Upstash [\"provides some hosted models\"](https://upstash.com/docs/vector/features/hybridindexes) so you can upsert and query raw text.",
      "**Namespaces:** you can [partition a single index into multiple isolated namespaces](https://upstash.com/docs/vector/features/namespaces).",
      "**SQL-like filters:** metadata filters use a [syntax that resembles SQL](https://upstash.com/docs/vector/features/filtering)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include [LangChain](https://upstash.com/docs/vector/integrations/langchain), [LlamaIndex](https://upstash.com/docs/vector/integrations/llamaindex), [LlamaParse](https://upstash.com/docs/vector/integrations/llamaparse), the [Vercel AI SDK](https://upstash.com/docs/vector/integrations/ai-sdk), [Flowise](https://upstash.com/docs/vector/integrations/flowise) and [Langflow](https://upstash.com/docs/vector/integrations/langflow), all documented in Upstash's own docs."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Free is $0 with 10K daily queries and 1 GB](https://upstash.com/pricing/vector); pay as you go is $0.4 per 100K requests; Fixed is $60/mo; Pro is \"Contact Us.\""
    ],
    [
     "PROS",
     [
      "[Free plan](https://upstash.com/pricing/vector) allows 100 namespaces and 1 GB of data.",
      "[Fixed plan](https://upstash.com/pricing/vector) adds a 99.9% uptime SLA.",
      "Hosted models remove a separate embedding pipeline."
     ]
    ],
    [
     "CONS",
     [
      "We found no server-side reranking in its docs.",
      "Managed only; we found no self-hosted or BYOC option.",
      "We found no SSO, RBAC or SOC 2 on fetched pages."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "chroma",
   "name": "Chroma",
   "initial": "Ch",
   "bestFor": "Best for local-first prototyping",
   "bestForShort": "Local-first prototyping",
   "score": 7.1,
   "price": "Starter $0 plus usage; Team $250/mo plus usage",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes ($5 monthly credits)",
   "deployment": "Cloud + self-hosted",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://www.trychroma.com/pricing",
   "scores": [
    [
     "Search features",
     7
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and data",
     5
    ]
   ],
   "summary": "Chroma is an Apache 2.0 vector database you can run locally, self-host or use as the managed Chroma Cloud.",
   "summaryRest": [],
   "whoFor": "Developers prototyping RAG on a laptop who want the same API in a managed cloud later.",
   "pricingDetail": "As of Nov 2026, [Starter is $0/mo plus usage with $5 free credits](https://www.trychroma.com/pricing); Team is $250/mo plus usage with $100 credits; Enterprise is custom.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Chroma says you can [\"run it locally, self-host, or use Chroma Cloud\"](https://docs.trychroma.com/docs/overview/introduction), which suits prototypes that later move to production. Chroma Cloud also adds [dense plus sparse hybrid search with RRF](https://docs.trychroma.com/cloud/search-api/hybrid-search)."
    ],
    [
     "WHO IT'S FOR",
     "Developers prototyping RAG on a laptop who want the same API in a managed cloud later."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Open source:** [\"Chroma is licensed under Apache 2.0\"](https://docs.trychroma.com/docs/overview/introduction).",
      "**Hybrid RRF:** Cloud search combines [dense semantic and sparse keyword embeddings](https://docs.trychroma.com/cloud/search-api/hybrid-search) with rank fusion.",
      "**Filtered ranking:** each RRF component [\"operates on the documents that pass the filter\"](https://docs.trychroma.com/cloud/search-api/hybrid-search).",
      "**SOC 2 cloud:** [Chroma Cloud is SOC 2 Type II certified](https://docs.trychroma.com/cloud/getting-started)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include OpenAI, Cohere, Hugging Face, Ollama, LangChain, LlamaIndex and Haystack, per [Chroma's integrations docs](https://docs.trychroma.com/integrations/chroma-integrations)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Starter is $0/mo plus usage with $5 free credits](https://www.trychroma.com/pricing); Team is $250/mo plus usage with $100 credits; Enterprise is custom."
    ],
    [
     "PROS",
     [
      "[Usage rates are published](https://www.trychroma.com/pricing): $2.50 per GiB written.",
      "Storage costs [$0.33 per GiB per month](https://www.trychroma.com/pricing).",
      "Same database runs locally, self-hosted or in Cloud."
     ]
    ],
    [
     "CONS",
     [
      "[Team plan](https://www.trychroma.com/pricing) jumps to $250/mo plus usage.",
      "We found no SSO, RBAC or audit logs in its docs.",
      "We found no tenant partitions or server-side reranking documented."
     ]
    ]
   ],
   "more": []
  }
 ],
 "also": {
  "h2": "Reviewed, but not in the top 7",
  "items": [
   {
    "name": "LanceDB",
    "initial": "La",
    "why": "Not scored: its pricing page [redirects to a contact form](https://www.lancedb.com/contact), with no plans or prices, as of Nov 15, 2026."
   },
   {
    "name": "Vespa",
    "initial": "Ve",
    "why": "Not scored: its pricing page returned an error and showed no readable price on Nov 15, 2026."
   },
   {
    "name": "Azure AI Search",
    "initial": "Az",
    "why": "Not scored: its [pricing page](https://azure.microsoft.com/en-us/pricing/details/search/) showed placeholders, not prices, on Nov 15, 2026."
   }
  ]
 },
 "choose": {
  "h2": "",
  "h2Muted": "",
  "steps": []
 },
 "faqs": [
  {
   "q": "What is a vector database?",
   "a": "A vector database stores embeddings, the number arrays a model makes from text or images, and returns the items closest to a query. Most on this list also filter by metadata and mix in keyword search, which RAG apps use to fetch the right passages."
  },
  {
   "q": "Do I need a separate vector database if I already use Postgres?",
   "a": "Not always: pgvector adds vector search to Postgres, and Supabase documents [hybrid search with `tsvector` and `pgvector`](https://supabase.com/docs/guides/ai/hybrid-search) in one database. A dedicated database adds features we found no Supabase docs for, such as tenant partitions and server-side reranking."
  },
  {
   "q": "Which vector database is free to start?",
   "a": "Pinecone, Weaviate, Qdrant, Supabase, Upstash Vector and Chroma all list a free tier as of Nov 2026; turbopuffer does not. Supabase pauses free projects after one week idle, and Chroma's free Starter plan comes with $5 in monthly credits."
  },
  {
   "q": "What is hybrid search in a vector database?",
   "a": "Hybrid search runs a vector search and a keyword search, then fuses the two result lists into one ranking. Every database here documents a form of it, and several fuse results with reciprocal rank fusion (RRF)."
  },
  {
   "q": "Which vector databases can I self-host?",
   "a": "Weaviate, Qdrant, Supabase and Chroma document self-hosting. Pinecone and turbopuffer instead offer BYOC, deployment into your own cloud account. We found only managed cloud for Upstash Vector."
  }
 ],
 "cta": {
  "title": "Built a vector database?",
  "body": "Send it in. We review every submission against the same rubric. Listing is free.",
  "label": "Get your tool listed",
  "href": "/submit-a-tool/"
 }
};
