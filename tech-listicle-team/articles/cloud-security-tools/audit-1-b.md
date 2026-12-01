VERDICT: REVISE

# Audit 1-b: cloud-security-tools, tools #4-#5 (AWS Security Hub, Google Security Command Center), 2026-11-15

Lint: 0 FAIL, 2 WARN (CrowdStrike 158 words, Google SCC 163 words below card). Source check: all scoped URLs 200, cached today. Exclusions: AWS and Google allowed; partner names (CrowdStrike, Okta, Palo Alto Networks, SailPoint, Splunk, Zscaler, Varonis, Jira, ServiceNow) not on excluded-vendors.md.

## Verified OK
- AWS: "pay-as-you-go pricing", 30-day free trial, Essentials, $3.75/resource unit in pricing examples, $4.00 per million events, Azure equivalent pricing, Azure visibility quote, CIS Azure Foundations quote, Inspector SBOM, Jira Cloud + ServiceNow workflows, partner list. No Google Cloud coverage found. Math 8/6/10/10/6 = 7.8 correct as written.
- Google: Standard "no additional charge" quote, Event Threat Detection, Container Threat Detection quote, CIEM, NIST/HIPAA/PCI-DSS/CIS mapping, IaC validation, Enterprise shutdown May 21, 2027. Math 10/6/8/8/6 = 7.8 correct as written.

## Problems
1. AWS admin score 6 is wrong by the rubric. Found on features page: compliance mapping (CIS), SIEM integrations ("SIEM (Security Information and Event Management) tools"), remediation workflows (Jira/ServiceNow). Missing: all three clouds, SSO. Admin = 8, total = 2.4+0.9+1.5+1.5+2.0 = 8.3.
2. Google pricing claim is false: pricing page (cloud.google.com/security-command-center/pricing) states "The minimum annual cost of a Security Command Center Premium subscription is $15,000." So a published price exists: Free and entry = 10 (free tier + published price). Pricing clarity stays 8 (subscription via sales; pay-as-you-go rates not read).
3. Google admin score 6 is wrong and the con "no ... API export" is false: docs list Pub/Sub notifications, BigQuery export, Splunk/QRadar/Jira/ServiceNow integrations, and "Manage and remediate issues". Missing: all three clouds on Premium, SSO. Admin = 8. Total = 3.0+0.9+1.5+1.2+2.0 = 8.6.
4. RANKING: new scores AWS 8.3, Google 8.6 change the order (Defender 8.6, Prowler 8.4, CrowdStrike 8.2). Lead must re-rank (Google ties #1 Defender; AWS moves above CrowdStrike), update #N badges, table order, intro/FAQ mentions of order. Not covered by the line fixes below.

## Fixes (find -> replace)
- Security coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 6 -> Security coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 8
- **Best for AWS-first teams** · **7.8 /10** -> **Best for AWS-first teams** · **8.3 /10**
- | AWS service | Not documented | 7.8 | -> | AWS service | Not documented | 8.3 |
- Security coverage 10 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 6 -> Security coverage 10 · Deployment options 6 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8
- **Best for Google Cloud** · **7.8 /10** -> **Best for Google Cloud** · **8.6 /10**
- | Google Cloud service | Not documented | 7.8 | -> | Google Cloud service | Not documented | 8.6 |
- Premium is priced separately, and its pricing page showed no readable rates for us. -> Premium is pay as you go or a subscription, with a [$15,000 minimum annual subscription](https://cloud.google.com/security-command-center/pricing).
- Standard free; Premium pay as you go or subscription -> Standard free; Premium pay as you go or from $15,000/yr subscription
- We found no SSO or API export details in its docs. -> We found no SSO details in its docs.
