---
title: "The 7 best CI/CD tools for 2026"
seo_title: "Best CI/CD tools | TheDevEdit"
meta_description: "The 7 best CI/CD tools for 2026, ranked from official docs on pipeline features, hosting options, free access, pricing and security. Prices checked Dec 7, 2026."
slug: ci-cd-tools
url: /ci-cd-tools/
canonical: https://thedevedit.com/ci-cd-tools/
robots: noindex (brief: ships noindex)
category: devops
content_type: tools
structure: page-structures.md section 1 (Cards layout of /ai-tools/; docs-based evaluation, no test sections, no reader-facing scores)
rubric: ci-cd-tools
primary_keyword: CI/CD tools
secondary_keywords:
  - best CI/CD tools (proposed)
  - continuous integration tools (proposed)
  - free CI/CD tools (proposed)
search_intent: "commercial investigation (brief: commercial)"
target_audience: "(proposed) engineering leads, platform and DevOps engineers choosing a hosted or self-hosted CI/CD service for a team"
last_updated: 2026-12-07
item_count: 7
word_count: 3193
read_time: "14 min"
revision: 1
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Azure Pipelines"
  - "GitLab CI/CD"
  - "Harness CI"
  - "AWS CodePipeline"
  - "Bitbucket Pipelines"
  - "Google Cloud Build"
  - "Woodpecker CI"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED DEC 7, 2026`

# The 7 best CI/CD tools for 2026

These 7 CI/CD tools cover hosted services, cloud-provider pipelines and a self-hosted open-source server. We ranked them on one rubric from vendor docs, pricing and trust pages, with no hands-on testing.

Sameer Misger · 14 min read · 7 tools ranked · prices checked Dec 7, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Azure Pipelines is the best CI/CD tool for most teams. It runs as a cloud service or on your own servers, and adds paid users at $6 a month after 5 free ones.

Pick GitLab CI/CD if you want code and pipelines in one product, or Woodpecker CI for a free self-hosted server.

- **BEST OVERALL** · `Az` **Azure Pipelines** · Cloud or on-premises, with a free tier for 5 users. · [Visit site ↗](https://azure.microsoft.com/en-us/products/devops/pipelines)
- **BEST ALL-IN-ONE** · `Gl` **GitLab CI/CD** · Code, pipelines and SLSA provenance in one product. · [Visit site ↗](https://about.gitlab.com/solutions/continuous-integration/)
- **BEST FREE SELF-HOST** · `Wp` **Woodpecker CI** · Open-source server and agents, free for any use. · [Visit site ↗](https://woodpecker-ci.org/)

<!-- 1.3 How we evaluated: not rendered on the page. It feeds the "How we rank" note. Rubric weights and every tool's scores stay in research.md (no weights or scores on the page). -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven tools, one rubric, every claim sourced.

On December 7, 2026 we read each tool's official docs, pricing page, trust page and release notes. We did not install or run any tool, and no vendor saw this article before publication.

Each tool had to run build and deploy pipelines, show a dated release or doc update from the last 12 months, and publish docs plus prices or licence terms on its own site.

The approved CI/CD rubric orders the list on five criteria:

- **Pipeline features:** pipelines as code, parallel and matrix jobs, caching, container jobs, approvals, secrets and reusable templates
- **Deployment options:** managed cloud, a self-hosted server, and your own runners connected to the cloud service
- **Free and entry access:** a free tier, plus a paid plan of $20 or less per user a month
- **Pricing clarity:** public prices, published usage rates and no forced annual terms
- **Admin and compliance:** SSO, RBAC, audit logs, OIDC or short-lived credentials, build provenance, and SOC 2 or ISO 27001

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best CI/CD tools compared

Filters: Free tier · Self-hosted option · Business plan with SSO. Sort: Our ranking · Price, low to high. Tick up to 3 tools to compare side by side.

<!-- The SCORE (INTERNAL) column exists only because final-to-content.mjs matches it against each lead line. It is never rendered (scores show only on review pages, user 2026-12-05). -->

| TOOL | BEST FOR | PRICING (as of Dec 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE (INTERNAL) | |
|---|---|---|---|---|---|---|---|
| #1 `Az` Azure Pipelines | Microsoft shops | Basic $6/user/mo after 5 free users | Yes (5 users, 1 hosted job) | Cloud, Self-hosted (Azure DevOps Server) | Yes (Microsoft Entra ID) | 9.8 | [Visit ↗](https://azure.microsoft.com/en-us/products/devops/pipelines) |
| #2 `Gl` GitLab CI/CD | Code and CI in one | Premium $29/user/mo, billed annually | Yes (400 compute min/mo) | Cloud, Self-hosted | Yes (Premium and up, SAML) | 9.4 | [Visit ↗](https://about.gitlab.com/solutions/continuous-integration/) |
| #3 `Ha` Harness CI | Usage-based teams | Free; Enterprise by quote | Yes (25 users, 1,000 units/mo) | Cloud, Self-hosted (Enterprise) | Yes (SAML) | 9.1 | [Visit ↗](https://www.harness.io/products/continuous-integration) |
| #4 `Aw` AWS CodePipeline | AWS workloads | $0.002 per action minute (V2) | Free allowance (100 min/mo) | Cloud | Yes (IAM Identity Center) | 8.9 | [Visit ↗](https://aws.amazon.com/codepipeline/) |
| #5 `Bb` Bitbucket Pipelines | Jira and Bitbucket teams | Standard $3.65/user/mo | Yes (5 users, 50 build min) | Cloud (self-hosted runners) | Yes (via Atlassian Guard) | 8.9 | [Visit ↗](https://www.atlassian.com/software/bitbucket/features/pipelines) |
| #6 `Gc` Google Cloud Build | Container builds on Google Cloud | $0.006/min (e2-standard-2) | Free allowance (2,500 min/mo, promotional) | Cloud | Yes (Cloud Identity SAML) | 8.5 | [Visit ↗](https://cloud.google.com/build) |
| #7 `Wp` Woodpecker CI | Free self-hosting | Free, open source | Yes (free for any use) | Self-hosted | Not listed | 7.3 | [Visit ↗](https://woodpecker-ci.org/) |

Prices checked by hand on Dec 7, 2026 from each vendor's pricing page, in USD. Azure, Bitbucket and GitLab bill per user; AWS and Google bill per minute; Harness bills in units.

GitLab Premium bills yearly, and Harness Enterprise runs on an annual contract. Google calls its 2,500 free build-minutes a promotional tier that may change.

**How we rank:** we compare pipeline features, deployment options, free and entry access, pricing clarity, and admin and compliance from official docs and pricing, not hands-on tests. "We found no" means we did not find it in the vendor's docs. Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

<!-- 1.4 cards. The lead-line score and SCORE BREAKDOWN are internal (lint reads them); the page never shows them. -->

`// THE REVIEWS`

## The 7 best CI/CD tools, reviewed

`#1` `Az`

### Azure Pipelines

**Best overall** · **9.8 /10** · [Visit Azure Pipelines ↗](https://azure.microsoft.com/en-us/products/devops/pipelines)

Azure Pipelines is Microsoft's CI/CD service in Azure DevOps, with YAML pipelines, environment approvals and an on-premises server edition.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Azure Pipelines product page screenshot, caption "Azure Pipelines product page on azure.microsoft.com, captured <date>"]

Microsoft's docs say you "can run these apps in parallel on Linux, macOS, and Windows" ([Azure Pipelines overview](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines?view=azure-devops)).

- **WHY WE PICKED IT:** It ranks #1 of 7 on our rubric. It covers all seven pipeline features we check, runs as a cloud service, on-premises or on your own agents, and pairs a free tier with a $6 user plan. Its one gap on our criteria: we found no built-in build provenance.
- **WHO IT'S FOR:** Teams on Microsoft Entra ID and Azure that want cloud CI/CD with an on-premises fallback.
- **STANDOUT FEATURES:**
  - **Environment approvals:** a [manual approval check](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops) holds a deployment until the designated user reviews it.
  - **YAML templates:** "Templates let you define reusable content, logic, and parameters in YAML pipelines" ([template docs](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/templates?view=azure-devops)).
  - **Matrix jobs:** one job fans out into matrix legs, with a cap on how many run at once.
  - **Workload identity federation:** connects to Azure without stored secrets ([service connections](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure?view=azure-devops)).
- **INTEGRATIONS:** Integrations include Azure Repos, Azure Boards, Azure Artifacts, Azure Key Vault and Microsoft Entra ID, per Microsoft's pricing page and docs.
- **PRICING:** As of Dec 2026, [Azure DevOps pricing](https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/) lists "First 5 users free, then $6 per user per month", plus $40 per extra hosted parallel job.
- **PROS:**
  - Free grant: 1 hosted job with 1,800 minutes a month.
  - Self-hosted parallel jobs cost $15 a month each.
  - Holds an ISO 27001:2022 certification.
- **CONS:**
  - [Auditing](https://learn.microsoft.com/en-us/azure/devops/organizations/audit/azure-devops-auditing?view=azure-devops) is still in public preview.
  - Container jobs need a Windows or Ubuntu agent.
  - Free private-project jobs stop after 60 minutes per run.
- **SCORE BREAKDOWN:** Pipeline features 10 · Deployment options 10 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 9

`#2` `Gl`

### GitLab CI/CD

**Best all-in-one platform** · **9.4 /10** · [Visit GitLab CI/CD ↗](https://about.gitlab.com/solutions/continuous-integration/)

GitLab CI/CD is the pipeline engine built into GitLab, run on GitLab.com or your own servers, with SLSA provenance from its runners.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: GitLab CI/CD product page screenshot, caption "GitLab CI/CD product page on about.gitlab.com, captured <date>"]

GitLab's install docs say "You can install GitLab on most GNU/Linux distributions" ([install docs](https://docs.gitlab.com/install/)). Its new Secrets Manager is in closed beta, so masked CI/CD variables remain the standard way to store secrets.

- **WHY WE PICKED IT:** It ranks #2 of 7 on our rubric. It matches Azure Pipelines on features and hosting and beats it on admin controls, with SLSA provenance built in. It sits lower on cost: Premium is $29 a user, billed yearly, and Ultimate is priced by quote.
- **WHO IT'S FOR:** Teams that want source control, CI/CD and security scanning in one product, hosted or self-managed.
- **STANDOUT FEATURES:**
  - **Matrix jobs:** "Jobs can use parallel:matrix to run a job multiple times in parallel in a single pipeline" ([YAML reference](https://docs.gitlab.com/ci/yaml/)).
  - **CI/CD components:** "A CI/CD component is a reusable single pipeline configuration unit" ([component docs](https://docs.gitlab.com/ci/components/)).
  - **SLSA provenance:** runners can generate SLSA provenance statements bound to every build artifact.
  - **OIDC tokens:** jobs get cloud credentials through OpenID Connect ([cloud services](https://docs.gitlab.com/ci/cloud_services/)).
- **INTEGRATIONS:** Integrations include AWS, Azure, Google Cloud, Azure Key Vault, AWS Secrets Manager and GCP Secret Manager, per GitLab's [secrets docs](https://docs.gitlab.com/ci/secrets/).
- **PRICING:** As of Dec 2026, [GitLab pricing](https://about.gitlab.com/pricing/) lists Free with 400 compute minutes, and Premium at $29 per user per month, billed annually.
- **PROS:**
  - Extra compute costs $10 per 1,000 minutes.
  - Your own runners keep working after the minute quota runs out.
  - SOC 2 Type 2 report covers GitLab.com.
- **CONS:**
  - [Deployment approvals](https://docs.gitlab.com/ci/environments/deployment_approvals/) need Premium or Ultimate.
  - Free tier audit events cover sign-ins only.
  - SAML SSO for GitLab.com groups needs Premium.
- **SCORE BREAKDOWN:** Pipeline features 10 · Deployment options 10 · Free and entry access 8 · Pricing clarity 8 · Admin and compliance 10

`#3` `Ha`

### Harness CI

**Best for usage-based billing** · **9.1 /10** · [Visit Harness CI ↗](https://www.harness.io/products/continuous-integration)

Harness CI is the build module of the Harness delivery platform, billed in usage units rather than seats, on its cloud or yours.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Harness CI product page screenshot, caption "Harness CI product page on harness.io, captured <date>"]

The November 2026 CI release "Added Cargo (Rust) registry and git dependency caching support to Cache Intelligence" ([CI release notes](https://developer.harness.io/release-notes/software-delivery-agent/continuous-integration)).

- **WHY WE PICKED IT:** It ranks #3 of 7 on our rubric. It matches the top two on pipeline features and hosting options, and GitLab on admin controls. It drops on pricing: the only paid plan is Enterprise by quote, on an annual contract, and the dollar price of a unit isn't public.
- **WHO IT'S FOR:** Platform teams that want CI, CD and approvals in one product and prefer usage billing to per-seat licences.
- **STANDOUT FEATURES:**
  - **Cache Intelligence:** "Harness automatically caches and restores software dependencies" ([caching docs](https://developer.harness.io/continuous-integration/use-harness-ci/use-harness-ci/caching-ci-data/cache-intelligence)).
  - **Matrix strategies:** run a step or stage across combinations of inputs ([looping docs](https://developer.harness.io/harness-platform/use-harness-platform/pipelines/looping-strategies/looping-strategies-matrix-repeat-and-parallelism)).
  - **Approval stages:** manual Harness approvals, plus Jira and ServiceNow approval steps.
  - **SLSA provenance:** view provenance and verification status for artifacts ([artifact docs](https://developer.harness.io/software-supply-chain-assurance/use-scs/artifact-security/overview)).
- **INTEGRATIONS:** Integrations include Jira, ServiceNow, CyberArk Conjur, AWS Secrets Manager, Azure Key Vault and Google Cloud Secret Manager, per Harness's platform docs.
- **PRICING:** As of Dec 2026, [Harness pricing](https://www.harness.io/pricing) lists a $0 Free plan for "Up to 25 users Includes 1,000 units / month"; Enterprise is by quote.
- **PROS:**
  - Builds run on Harness Cloud, your VMs or a local runner.
  - SOC 2 Type II and ISO 27001 listed on its security page.
  - An AWS OIDC plugin replaces long-lived access keys.
- **CONS:**
  - Enterprise prepaid units expire at the end of the annual term.
  - [Self-Managed Enterprise Edition](https://developer.harness.io/self-managed-enterprise-edition/new-to-self-managed-enterprise-edition/smp-overview) comes with Enterprise only.
  - Builds bill in units per build minute, by resource class.
- **SCORE BREAKDOWN:** Pipeline features 10 · Deployment options 10 · Free and entry access 8 · Pricing clarity 6 · Admin and compliance 10

`#4` `Aw`

### AWS CodePipeline

**Best for AWS workloads** · **8.9 /10** · [Visit AWS CodePipeline ↗](https://aws.amazon.com/codepipeline/)

AWS CodePipeline is Amazon's pay-per-minute release service, with build steps run in AWS CodeBuild and manual approval actions between stages.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: AWS CodePipeline product page screenshot, caption "AWS CodePipeline product page on aws.amazon.com, captured <date>"]

CodePipeline and CodeBuild are separate services with separate bills. AWS calls CodeBuild "a fully managed build service in the cloud" ([CodeBuild guide](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)), so there are no build servers to run.

- **WHY WE PICKED IT:** It ranks #4 of 7 on our rubric, tied with Bitbucket Pipelines and placed first alphabetically. It covers all seven pipeline features, but runs only as an AWS-managed service, has no per-user plan, and we found no build provenance feature.
- **WHO IT'S FOR:** Teams that already deploy to AWS and want IAM roles, CloudTrail and billing in one account.
- **STANDOUT FEATURES:**
  - **Build matrix:** "A build matrix defines tasks with different configurations that run in parallel" ([batch builds](https://docs.aws.amazon.com/codebuild/latest/userguide/batch-build.html)).
  - **Manual approvals:** a pipeline pauses until an approver responds; when "Approved: The pipeline execution resumes" ([approval docs](https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html)).
  - **Secrets mapping:** buildspec files pull values from Secrets Manager or Parameter Store.
  - **Static templates:** create a pipeline from a console template for common use cases.
- **INTEGRATIONS:** Integrations include CodeBuild, CodeDeploy, CloudFormation, Secrets Manager, Parameter Store, Amazon S3 and CloudTrail, per AWS's user guides and pricing page.
- **PRICING:** As of Dec 2026, [CodePipeline pricing](https://aws.amazon.com/codepipeline/pricing/) says "You pay $0.002 per action execution minute" on V2 pipelines, with 100 free minutes a month.
- **PROS:**
  - CodeBuild's free tier adds 100 build minutes a month.
  - Caching uses Amazon S3 or the local build host.
  - CodeBuild and CodePipeline are in AWS SOC report scope.
- **CONS:**
  - No self-hosted server edition.
  - An unanswered approval fails after seven days.
  - CodeBuild per-minute rates are billed on top.
- **SCORE BREAKDOWN:** Pipeline features 10 · Deployment options 6 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 9

`#5` `Bb`

### Bitbucket Pipelines

**Best for Jira teams** · **8.9 /10** · [Visit Bitbucket Pipelines ↗](https://www.atlassian.com/software/bitbucket/features/pipelines)

Bitbucket Pipelines is the CI/CD service inside Bitbucket Cloud, with Docker-based builds, self-hosted runners and a $3.65 per-user plan.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Bitbucket Pipelines product page screenshot, caption "Bitbucket Pipelines product page on atlassian.com, captured <date>"]

Atlassian describes it as "an integrated CI/CD service built into Bitbucket Cloud" ([getting started](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)). Pipelines is a Bitbucket Cloud feature, so self-hosting means runners, not the whole service.

- **WHY WE PICKED IT:** It ranks #5 of 7 on our rubric, tied with AWS CodePipeline. It has the cheapest paid plan here and published minute rates. It loses ground on features: we found no matrix builds, and deployment permissions restrict who deploys without adding an approval step.
- **WHO IT'S FOR:** Small and mid-size teams on Bitbucket and Jira that want CI/CD billed with their repo seats.
- **STANDOUT FEATURES:**
  - **Docker builds:** "Bitbucket Pipelines runs your builds in Docker containers" ([image docs](https://support.atlassian.com/bitbucket-cloud/docs/use-docker-images-as-build-environments/)).
  - **Self-hosted runners:** run steps on your own infrastructure with no build-minute charge ([runner docs](https://support.atlassian.com/bitbucket-cloud/docs/runners/)).
  - **Parallel steps:** run self-contained steps at the same time to cut build time.
  - **OIDC:** reach AWS or Google Cloud "without storing credentials in Bitbucket" ([OIDC docs](https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/)).
- **INTEGRATIONS:** Integrations include Jira, AWS, Google Cloud, Docker and Atlassian Guard, per Atlassian's Bitbucket pages and docs.
- **PRICING:** As of Dec 2026, [Bitbucket pricing](https://www.atlassian.com/software/bitbucket/pricing) lists Free for up to 5 users, Standard at $3.65 and Premium at $8 per user per month.
- **PROS:**
  - Extra build minutes cost $10 per 1,000 a month.
  - Secured variables are masked in build logs.
  - Atlassian lists ISO/IEC 27001:2022 among its certifications.
- **CONS:**
  - The free plan includes only 50 build minutes.
  - [Shared pipeline configs](https://support.atlassian.com/bitbucket-cloud/docs/share-pipelines-configurations/) need the Premium plan.
  - SAML SSO and detailed audit logs need Atlassian Guard.
- **SCORE BREAKDOWN:** Pipeline features 8 · Deployment options 8 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 9

`#6` `Gc`

### Google Cloud Build

**Best for container builds** · **8.5 /10** · [Visit Google Cloud Build ↗](https://cloud.google.com/build)

Google Cloud Build is a serverless build service on Google Cloud that runs each step in a container and generates SLSA level 3 provenance.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Google Cloud Build product page screenshot, caption "Google Cloud Build product page on cloud.google.com, captured <date>"]

Google's docs say "For each build step, Cloud Build executes a docker container as an instance of docker run" ([Cloud Build overview](https://docs.cloud.google.com/build/docs/overview)). The newest [release note](https://docs.cloud.google.com/build/docs/release-notes) is dated November 11, 2026.

- **WHY WE PICKED IT:** It ranks #6 of 7 on our rubric. It covers every admin and compliance item we check and publishes per-minute rates. It sits lower because it runs only on Google-managed workers, and we found no matrix builds or reusable pipeline templates.
- **WHO IT'S FOR:** Teams on Google Cloud that build container images and need signed provenance for supply-chain audits.
- **STANDOUT FEATURES:**
  - **SLSA provenance:** generates "build provenance that meets Supply-chain Levels for Software Artifacts (SLSA) level 3 assurance" ([provenance docs](https://docs.cloud.google.com/build/docs/securing-builds/generate-validate-build-provenance)).
  - **Build approvals:** builds wait for a user with the Cloud Build Approver role ([approval docs](https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval)).
  - **Private pools:** dedicated workers with more control over the build environment and private network access.
  - **Concurrent steps:** steps run in order by default, but can be set to run concurrently.
- **INTEGRATIONS:** Integrations include Secret Manager, Artifact Registry, Cloud Storage, Cloud Audit Logs and Cloud Identity, per Google Cloud's Cloud Build docs.
- **PRICING:** As of Dec 2026, [Cloud Build pricing](https://cloud.google.com/build/pricing) lists 2,500 free build-minutes a month per billing account, then $0.006 a minute on e2-standard-2.
- **PROS:**
  - Cloud Audit Logs track admin and data-access operations.
  - Pulls secrets from Secret Manager at build time.
  - Listed in Google Cloud's SOC 2 scope.
- **CONS:**
  - Google calls the free tier promotional and subject to change.
  - Private pools are still Google-run workers.
  - Approvals can't act on builds older than 2 months.
- **SCORE BREAKDOWN:** Pipeline features 8 · Deployment options 6 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 10

`#7` `Wp`

### Woodpecker CI

**Best free self-hosted** · **7.3 /10** · [Visit Woodpecker CI ↗](https://woodpecker-ci.org/)

Woodpecker CI is an open-source CI/CD server you host yourself, with container-based steps, matrix workflows and a central secret store.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Woodpecker CI homepage screenshot, caption "Woodpecker CI homepage on woodpecker-ci.org, captured <date>"]

Version 3.20.1 shipped on October 29, 2026, per the [versions page](https://woodpecker-ci.org/versions), and the 3.21.x docs are current. A Woodpecker install has a server for the UI and webhooks, plus agents that run the steps.

- **WHY WE PICKED IT:** It ranks #7 of 7 on our rubric. It is free for any use and covers most pipeline features. We found no SAML SSO, audit log or compliance report in its docs, and caching comes from plugins rather than a built-in feature.
- **WHO IT'S FOR:** Small teams on forges such as Forgejo, Gitea, GitLab and Bitbucket that want a free CI server on their own hardware.
- **STANDOUT FEATURES:**
  - **Container steps:** "Every step of your workflow executes commands inside a specified container" ([workflow syntax](https://woodpecker-ci.org/docs/usage/workflow-syntax)).
  - **Matrix workflows:** "Woodpecker executes a separate workflow for each combination in the matrix" ([matrix docs](https://woodpecker-ci.org/docs/usage/matrix-workflows)).
  - **Approval gate:** pipelines can wait for approval before they run ([project settings](https://woodpecker-ci.org/docs/usage/project-settings)).
  - **Secret store:** named secrets live in a central store and pass to chosen steps.
- **INTEGRATIONS:** Integrations include forges such as Forgejo, Gitea, GitLab, Bitbucket and Bitbucket Data Center, plus an sccache plugin, per Woodpecker's [forge docs](https://woodpecker-ci.org/docs/administration/configuration/forges/overview).
- **PRICING:** As of Dec 2026, the [Woodpecker homepage](https://woodpecker-ci.org/) says "Woodpecker is and always will be totally free"; there is no paid plan.
- **PROS:**
  - Steps run in parallel through depends_on.
  - Ten releases in 2026, the latest on October 29.
  - Pipelines and secrets are configured in YAML.
- **CONS:**
  - A matrix creates at most 64 workflows.
  - No vendor-run cloud service.
  - No built-in dependency cache.
- **SCORE BREAKDOWN:** Pipeline features 8 · Deployment options 6 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 4

<!-- 1.5 -->

`// FAQ`

## FAQs about CI/CD tools

**Which CI/CD tools are free?**
Woodpecker CI is free for any use with no paid plan. Azure Pipelines, GitLab CI/CD, Harness CI and Bitbucket Pipelines have $0 tiers with user or minute limits. AWS and Google give free monthly build minutes, then bill per minute.

**Which CI/CD tools can I self-host?**
Azure DevOps Server, GitLab Self-Managed and Woodpecker CI run the whole service on your servers. Harness offers a Self-Managed Enterprise Edition on its Enterprise plan. Bitbucket lets you self-host runners only, while AWS CodePipeline and Google Cloud Build are cloud services.

**What is the difference between CI and CD?**
Continuous integration builds and tests every change as it lands. Continuous delivery takes a tested build and releases it to an environment, often behind an approval. Every tool here does both, though CodePipeline hands the build itself to CodeBuild.

**Which CI/CD tools produce SLSA build provenance?**
GitLab CI/CD, Harness CI and Google Cloud Build document SLSA provenance. Google's docs claim SLSA level 3 for Cloud Build. For tools that scan code and pipelines for security issues, see our [DevOps security tools](/devops-security-tools/) list.

**Do these tools work with any Git host?**
Mostly yes. GitLab CI/CD runs pipelines for repos on other Git servers on Premium and Ultimate ([external repos docs](https://docs.gitlab.com/ci/ci_cd_for_external_repos/)), while Bitbucket Pipelines builds only Bitbucket Cloud repos and Woodpecker connects to forges such as Forgejo, Gitea, GitLab and Bitbucket. For desktop Git apps to pair with any of them, see our [Git clients](/git-clients/) list.

<!-- 1.6 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

**Built a CI/CD tool? Send it in.** We review every submission against the same rubric. Listing is free. [Get your tool listed](/submit-a-tool/)
