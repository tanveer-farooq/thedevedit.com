`#6` `DS`

### Docker Scout

**Best for container image checks** · **7.6 /10** (editorial score) · [Visit Docker Scout ↗](https://www.docker.com/pricing/)

Docker Scout is Docker's image analysis tool that builds an SBOM and matches it against a continuously updated vulnerability database.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Pricing clarity scores 10 because [every Docker plan has a published price](https://www.docker.com/pricing/), from Personal at $0 to Business at $24. Admin scores 9: Business adds "Single Sign-On (SSO)" and "Image and Registry Access Management."
- **WHO IT'S FOR:** Teams already building and pushing Docker images who want vulnerability checks without adding another vendor.
- **STANDOUT FEATURES:**
  - **SBOM inventory:** Scout ["compiles an inventory of components, also known as a Software Bill of Materials (SBOM)"](https://docs.docker.com/scout/).
  - **Live vulnerability matching:** the SBOM is ["matched against a continuously updated vulnerability database"](https://docs.docker.com/scout/).
  - **Three entry points:** use it from [Docker Hub, the Docker CLI and the Docker Scout Dashboard](https://docs.docker.com/scout/).
  - **Access controls:** Business includes [Image and Registry Access Management](https://www.docker.com/pricing/).
- **PRICING:** As of Nov 2026, [Personal is $0; Pro $9 annual or $11 monthly; Team $15 or $16; Business $24 per user/mo](https://www.docker.com/pricing/).
- **PROS:**
  - [Personal plan](https://www.docker.com/pricing/) includes one Scout-enabled repo free.
  - Team and Business get unlimited Scout-enabled repos.
  - Team adds audit logs and Docker Hub role-based access control.
- **CONS:**
  - Scans container images only, not source code or secrets.
  - We found no CI, pull request or IDE integration on its pages.
  - We found no SOC 2 report on fetched pages.
- **SCORE BREAKDOWN:** Security coverage 5 · Pipeline fit 7 · Deployment options 7 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 9

`#7` `AI`

### Amazon Inspector

**Best for AWS workload scanning** · **7.6 /10** (editorial score) · [Visit Amazon Inspector ↗](https://aws.amazon.com/inspector/pricing/)

Amazon Inspector is an AWS vulnerability management service that continually scans EC2 instances, ECR container images and Lambda functions.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Security coverage scores 8 because code security covers ["SAST, IaC, SCA" at $0.15 for each scan type](https://aws.amazon.com/inspector/pricing/), on top of workload scanning. Pricing clarity is full marks: every usage rate is published.
- **WHO IT'S FOR:** Teams running workloads on AWS who want scanning that discovers resources without scheduling scans.
- **STANDOUT FEATURES:**
  - **Automatic rescans:** it [rescans resources](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html) when packages change or a new CVE is published.
  - **Risk score:** adjusts NVD base scores [to your compute environment](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html), such as network reachability.
  - **Org-wide rollout:** it ["can be activated for your entire organization with a single click"](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html).
  - **Suppression rules:** filters hide unwanted findings; reports export as [CSV or JSON](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html).
- **INTEGRATIONS:** Inspector [publishes findings to Amazon EventBridge and AWS Security Hub CSPM](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html), and runs from the AWS CLI and SDKs.
- **PRICING:** As of Nov 2026, [ECR images cost $0.09 per initial scan and $0.01 per rescan; Lambda $0.30 per function; code security $0.15 per scan type](https://aws.amazon.com/inspector/pricing/).
- **PROS:**
  - [15-day free trial](https://aws.amazon.com/inspector/pricing/) for accounts new to Inspector.
  - Delegated admin account manages findings across AWS Organizations.
  - Closes findings automatically once remediation is detected.
- **CONS:**
  - AWS-managed only; we found no self-hosted option.
  - No free plan after the 15-day trial.
  - We found no SSO, RBAC or SOC 2 on Inspector pages.
- **SCORE BREAKDOWN:** Security coverage 8 · Pipeline fit 7 · Deployment options 7 · Free and entry 8 · Pricing clarity 10 · Admin and compliance 6
