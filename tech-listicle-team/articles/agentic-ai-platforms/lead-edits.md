# Lead edits before audit 1 (mechanical, from lint.md and source-check.md)

| Where | Change | Why |
|---|---|---|
| AgentCore, STANDOUT FEATURES, Gateway | "Lambda functions" -> "AWS Lambda functions" | Names the AWS product; lint had matched the excluded vendor "Lambda" (GPU cloud) |
| Also considered, Gemini Enterprise | "which lets teams" -> "where teams"; "developers build on" -> "developers use" (22 -> 20 words) | 1.7 cap of 20 words; quote and link unchanged |
| Table, CrewAI card and PRICING | https://www.crewai.com/pricing -> https://crewai.com/pricing | Final URL after redirect |
| Table, Copilot Studio card and PRICING | .../microsoft-365-copilot/pricing/copilot-studio -> .../copilot/pricing/copilot-studio | Final URL after redirect |

CrewAI docs links stay unversioned (docs.crewai.com/en/...): they redirect to the current version (v1.15.41), and a versioned link would go stale.
