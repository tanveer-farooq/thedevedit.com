`#4` `Aw`

### AWS Security Hub

**Best for AWS-first teams** · **7.8 /10** (editorial score) · [Visit AWS Security Hub ↗](https://aws.amazon.com/security-hub/pricing/)

AWS Security Hub is AWS's pay-as-you-go security console that ranks posture, vulnerability and threat findings across AWS and Azure.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: AWS Security Hub pricing page screenshot, caption "AWS Security Hub pricing page, captured <date>", domain aws.amazon.com shown]

- **WHY WE PICKED IT:** It takes full marks on entry access and pricing clarity. AWS publishes its rates, offers ["pay-as-you-go pricing"](https://aws.amazon.com/security-hub/pricing/) and a 30-day free trial, and now reaches into Azure.
- **WHO IT'S FOR:** Teams that run mostly on AWS and want posture and threat findings without a separate vendor.
- **STANDOUT FEATURES:**
  - **Azure coverage:** it can ["extend Security Hub visibility to Microsoft Azure resources"](https://aws.amazon.com/security-hub/features/).
  - **CIS Azure checks:** Azure resources get ["posture checks against CIS Azure Foundations Benchmark"](https://aws.amazon.com/security-hub/features/).
  - **Inspector signals:** it reuses [Amazon Inspector SBOM analysis](https://aws.amazon.com/security-hub/features/) to find vulnerable and AI software.
  - **Ticketing workflows:** [automated workflows](https://aws.amazon.com/security-hub/features/) push findings to Jira Cloud and ServiceNow.
- **INTEGRATIONS:** Partner products include CrowdStrike, Okta, Palo Alto Networks, SailPoint, Splunk, Zscaler and Varonis, per [AWS's Security Hub features page](https://aws.amazon.com/security-hub/features/).
- **PRICING:** As of Nov 2026, [examples use $3.75 per resource unit](https://aws.amazon.com/security-hub/pricing/), Threat Analytics costs $4.00 per million events, and a 30-day trial is free.
- **PROS:**
  - Published per-unit rates, no sales call needed.
  - 30-day free trial with Essentials capabilities.
  - Azure resources priced like their AWS equivalents.
- **CONS:**
  - We found no Google Cloud coverage in its docs.
  - We found no CIEM or IaC scanning in its docs.
  - No self-hosted option; it runs only as an AWS service.
- **SCORE BREAKDOWN:** Security coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 6

`#5` `Gs`

### Google Security Command Center

**Best for Google Cloud** · **7.8 /10** (editorial score) · [Visit Google Security Command Center ↗](https://cloud.google.com/security-command-center/pricing)

Google Security Command Center is Google Cloud's built-in security service, with a free Standard tier and threat detection on Premium.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Google Security Command Center pricing page screenshot, caption "Google Security Command Center pricing page, captured <date>", domain cloud.google.com shown]

- **WHY WE PICKED IT:** Premium takes full marks on security coverage, from CIEM to container threat detection. ["The Standard tier is offered at no additional charge"](https://docs.cloud.google.com/security-command-center/docs/service-tiers), so any Google Cloud project can start free.
- **WHO IT'S FOR:** Teams running on Google Cloud who want native posture and threat detection.
- **STANDOUT FEATURES:**
  - **Event Threat Detection:** it [monitors Cloud Logging and Google Workspace](https://docs.cloud.google.com/security-command-center/docs/service-tiers) with threat intelligence and machine learning.
  - **Container Threat Detection:** it ["detects runtime attacks in Container-Optimized OS node images."](https://docs.cloud.google.com/security-command-center/docs/service-tiers)
  - **CIEM:** it flags [identities granted excessive permissions](https://docs.cloud.google.com/security-command-center/docs/service-tiers).
  - **Compliance mapping:** detectors [map to NIST, HIPAA, PCI-DSS and CIS controls](https://docs.cloud.google.com/security-command-center/docs/service-tiers).
- **PRICING:** As of Nov 2026, [Standard is free](https://docs.cloud.google.com/security-command-center/docs/service-tiers); Premium is priced separately, and its pricing page showed no readable rates for us.
- **PROS:**
  - Standard tier costs nothing extra.
  - IaC validation against organization policies.
  - Premium covers all six coverage areas we score.
- **CONS:**
  - Premium covers Google Cloud only.
  - Multicloud Enterprise tier shuts down May 21, 2027.
  - We found no SSO or API export details in its docs.
- **SCORE BREAKDOWN:** Security coverage 10 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 6
