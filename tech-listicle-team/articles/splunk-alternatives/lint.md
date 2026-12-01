# Lint: draft.md (2026-11-15 11:54)

**2 FAIL · 9 WARN** · 7 tools · about 2992 words

## FAIL (fix before audit)
- table: 8 table rows vs 7 reviews
- converter: const fail = m => { throw new Error(m); };

## WARN (check by eye)
- banned words: "ultimate" x2 (content.md section 5; fine only in its literal sense)
- review Datadog Cloud SIEM: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review Graylog: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review CrowdStrike Falcon Next-Gen SIEM: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review CrowdStrike Falcon Next-Gen SIEM: INTEGRATIONS names 2 items (aim 4 to 8)
- review Google Security Operations: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review Microsoft Sentinel: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review Wazuh: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one
- review Rapid7 InsightIDR: 2 topic fields (SWITCH IF, STAY WITH SPLUNK IF); 1.6 allows one

## Info
- markers: 1 LINK PENDING (sentences with one are left off the page), 7 NEEDS HUMAN INPUT
