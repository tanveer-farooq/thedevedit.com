`#1` `Nb`

### NetBird

**Best open source zero trust network** · **9.0 /10** (editorial score) · [Visit NetBird ↗](https://netbird.io/pricing)

NetBird is an open-source zero trust network built on WireGuard that you can run in its cloud or on your own servers.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: NetBird homepage screenshot, caption "NetBird homepage, captured <date>", domain netbird.io shown]

- **WHY WE PICKED IT:** NetBird takes full marks on entry access and admin controls. It is ["distributed under a permissive BSD-3 license and can be self-hosted on your servers"](https://netbird.io/), and the [pricing page](https://netbird.io/pricing) lists IdP SSO, SCIM provisioning, audit and traffic event logs.
- **WHO IT'S FOR:** Teams replacing a legacy VPN that want the option to self-host the control plane.
- **STANDOUT FEATURES:**
  - **WireGuard mesh:** it replaces legacy VPNs ["with a peer-to-peer WireGuard®-based network"](https://netbird.io/).
  - **Device posture checks:** access goes only to devices that meet your security posture rules.
  - **Traffic event logging:** Business logs connection traffic events, and events stream to SIEM platforms.
  - **Self-hosting:** the BSD-3 licensed platform runs on your own servers.
- **INTEGRATIONS:** Identity providers include Okta, Microsoft Entra ID, Google Workspace, Keycloak, Authentik and Zitadel, per [NetBird's identity provider docs](https://docs.netbird.io/selfhosted/identity-providers).
- **PRICING:** As of Nov 2026, Free is €0 for up to 5 users, [Team €6/user/month](https://netbird.io/pricing), Business €12/user/month; Enterprise is "Contact us".
- **PROS:**
  - Free plan covers 5 users and 100 machines.
  - SSO and SCIM start on the €6 Team plan.
  - Self-hosting is available under a BSD-3 license.
- **CONS:**
  - We found no threat detection or IPS in its docs.
  - Posture checks and traffic logs need Business.
  - Prices are listed in EUR only.
- **SCORE BREAKDOWN:** Network protection 8 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 10

`#2` `Ts`

### Tailscale

**Best managed WireGuard mesh** · **8.7 /10** (editorial score) · [Visit Tailscale ↗](https://tailscale.com/pricing)

Tailscale is a managed WireGuard mesh VPN with per-user access rules, SOC 2 Type II certification and a free personal plan.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Tailscale homepage screenshot, caption "Tailscale homepage, captured <date>", domain tailscale.com shown]

- **WHY WE PICKED IT:** Tailscale scores full marks on entry access and admin controls. Its [security page](https://tailscale.com/security) states SOC 2 Type II, and ["All plans get access to Webhooks and Configuration audit logs!"](https://tailscale.com/pricing)
- **WHO IT'S FOR:** Teams that want encrypted device-to-device access without running a coordination server.
- **STANDOUT FEATURES:**
  - **ACLs:** rules define ["what users, groups, IP addresses, CIDRs, hosts, and tags can connect to each other"](https://tailscale.com/security).
  - **End-to-end encryption:** traffic between devices runs over WireGuard tunnels.
  - **Network flow logs:** ["Premium and higher plans can now access network flow logs"](https://tailscale.com/pricing).
  - **Audit logs on every plan:** configuration audit logs and webhooks come with the free tier.
- **INTEGRATIONS:** Integrations include Okta, Microsoft Entra ID, Google Workspace, CrowdStrike, Jamf, Intune, Kubernetes, Terraform, Datadog and Splunk, per [Tailscale's integrations page](https://tailscale.com/integrations).
- **PRICING:** As of Nov 2026, Personal is free, [Standard $8/user/month](https://tailscale.com/pricing), Premium $18/user/month; Enterprise is custom.
- **PROS:**
  - Personal plan is "Free forever" for up to 6 users.
  - SOC 2 Type II is stated on its security page.
  - Configuration audit logs ship on every plan.
- **CONS:**
  - We found no self-hosted control server in its docs.
  - Network flow logs need Premium at $18 a user.
  - We found no threat detection or IPS in its docs.
- **SCORE BREAKDOWN:** Network protection 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 10

`#3` `pf`

### pfSense

**Best firewall with deployment choice** · **8.2 /10** (editorial score) · [Visit pfSense ↗](https://www.netgate.com/pfsense-plus-software/software-types)

pfSense is a firewall and VPN platform from Netgate that runs on its appliances, your own hardware or AWS and Azure.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: pfSense homepage screenshot, caption "pfSense homepage, captured <date>", domain netgate.com shown]

- **WHY WE PICKED IT:** pfSense is the only tool here with full marks on deployment. Netgate sells it ["as appliance, bare metal / virtual machine software, and cloud software"](https://www.netgate.com/pfsense-plus-software/software-types), and Community Edition costs nothing.
- **WHO IT'S FOR:** Network teams that want one firewall across office hardware, VMs and public cloud.
- **STANDOUT FEATURES:**
  - **Turnkey appliances:** Netgate sells ready-to-run hardware alongside software for third-party hardware.
  - **Cloud images:** you can ["Select from AWS/Azure Marketplace"](https://www.netgate.com/pfsense-plus-software/software-types) for a cloud firewall.
  - **Free Community Edition:** CE is listed at "No Charge".
  - **TAC support tiers:** paid subscriptions add vendor support to pfSense Plus.
- **PRICING:** As of Nov 2026, CE is free; pfSense Plus with [TAC Lite is $129/yr](https://www.netgate.com/pfsense-plus-software/software-types) per instance, with higher TAC tiers above.
- **PROS:**
  - Runs on appliances, bare metal, VMs, AWS and Azure.
  - Community Edition is free.
  - Per-instance prices are published, no sales call needed.
- **CONS:**
  - We found no SSO or SCIM in its docs.
  - We found no SOC 2 or ISO 27001 statement.
  - We found no device posture checks in its docs.
- **SCORE BREAKDOWN:** Network protection 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 5
