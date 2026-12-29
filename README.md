# Tech Stack & Ad Pixel Detector (`v1.4.10`) — Wappalyzer & BuiltWith Alternative

[![yun87457-web/tech-stack-ad-pixel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp)


## Quick Start (npm stdio MCP)

```json
{
  "mcpServers": {
    "tech-stack-ad-pixel": {
      "command": "npx",
      "args": ["-y", "stackscope-tech-stack-ad-pixel-mcp"],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

Or connect via Streamable HTTP at `https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp` with `Authorization: Bearer <YOUR_APIFY_TOKEN>`. Omit `APIFY_TOKEN` for the rate-limited trial.

Fast, browserless Go alternative to BuiltWith and Wappalyzer. Detect **226 HTTP/HTML/Header technologies**, **88 TXT/SPF + 10 MX DNS rules**, and **67 unique TXT SaaS tools** (**292 unique combined**), unpack static **Google Tag Manager (`gtm.js`)** AST containers including constant (`__c`) and **domain/environment-aware lookup-table (`__smm`) macros** plus **same-apex first-party sGTM/gtag loaders** (`fly.io` live verified), flag **consent-gated pixels** (`consentGated`, `consentTools`, `consentModeDefaultDenied`), deduplicate rebrands deterministically with **`mergedInputs` audit trail**, support opt-in **WAF-only proxy retry (`retryWafWithProxy`)**, inherit apex DNS intelligence on subdomains (`docs.stripe.com`, `blog.hubspot.com`), and verify internal enterprise SaaS & email tools via public DNS (`MX`/`SPF`/`TXT`/`DMARC`) — available as an Apify Batch Actor (`1,000` domains in `11.14s` at `92.5 MB` peak RAM via disk spill), real-time Standby REST API (`2.94s` for 60 domains), and compact Streamable HTTP `/mcp` server.

> **Video Walkthroughs:** [Tech Stack & Ad Pixel Detector](https://youtu.be/usgnYxpwmpY) · [GTM Ad Pixel Detector](https://youtu.be/LT7xJyNmpQo)

---

## Competitor Comparison (`v1.4.10` vs. OSS Wappalyzer & Named Apify Actors)

![Tech Stack & Ad Pixel Detector v1.4.9 vs OSS Wappalyzer, automation-lab, rl1987, and lergassy](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/tech-stack-v149-comparison.png)

| Capability | **Ours (`v1.4.10`)** | OSS Wappalyzer* | `automation-lab/tech-stack` | `automation-lab/wappalyzer` | `rl1987/wappalyzer` | `lergassy/wappalyzer` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Price / 1K domains (Free)** | **`$0.45`** (`$0.30` Gold+) | Self-host | `$2.00` | `$1.80` | `$1.20` | `$10.00` |
| **Actor start fee** | **`$0`** | — | `$0.035` | `$0.005` | `$0` | `$0` |
| **Default Apify RAM** | **`256 MB`** | — | `256 MB` | `512 MB` | `512 MB` | `512 MB` |
| **Detection depth (19 DTC + SaaS)* ** | **`23.0 / site`** (`10/10` DTC ads) | `5.9 / site`* | — | — | — | — |
| **GTM `__smm` + first-party sGTM** | **`Yes`** | No | — | — | — | — |
| **Consent gating (`CMP` + default denied)** | **`Yes`** (`80.6%` of ad sites) | No | — | — | — | — |
| **Deterministic dedupe + `mergedInputs`** | **`Yes`** (`942/942` accounted) | No | — | — | — | — |
| **Subdomain apex DNS (`+16–19` SaaS)** | **`Yes`** | No | — | — | — | — |
| **60-domain speed (Standby / Batch)** | **`2.94s` / `3.49s`** | — | — | — | — | — |
| **Native AI Agent `/mcp`** | **`Yes`** (3 compact tools) | No | No | No | No | No |

*\*Pricing, RAM, Standby & MCP flags verified from live Apify Store API (Dec 24, 2026). OSS Wappalyzer column compares `enthec/webappanalyzer` static rules (`5,332` rules, no JS runtime globals) across 10 SMB DTC Shopify + 9 SaaS domains (`n26.com` excluded due to fetch timeout).*

---

## Key Features & Use Cases

- **Agency & Outbound Prospecting:** Filter B2B or e-commerce lead lists by exact stack rules (e.g., `Shopify + Meta Pixel` without `Klaviyo`, or `HubSpot` without `Segment`).
- **Consent-Gated Ad Pixel Extraction:** Unpacks static GTM container JavaScript and escaped Shopify `webPixelsConfigList` JSON to recover actual tracking IDs even behind OneTrust or Cookiebot consent banners.
- **Subdomain Apex DNS Inheritance:** Paste `docs.stripe.com` or `blog.hubspot.com` and automatically combine exact subdomain HTTP detections with the parent company's `MX`/`SPF`/`TXT`/`DMARC` SaaS stack (`docs.stripe.com` → `19` techs & `16` DNS SaaS; `blog.hubspot.com` → `33` techs & `19` DNS SaaS).
- **Clean WAF-Protected Enrichment & CRM Confidence Gating:** On Cloudflare, Akamai, or DataDome-protected domains, header/cookie detections and full DNS SaaS remain intact with zero challenge-page title or script pollution. Every row emits `htmlInspected`, `scanConfidence`, `scanConfidenceScore`, `scanCoverageNote`, and `scannedAt` (UTC RFC3339).
- **Dirty Lead-List Auto-Cleaning & Smart Aliases:** Accepts bare domains (`klaviyo.com`), full UTM URLs (`https://www.klaviyo.com/pricing?utm_source=ads`), and work emails (`ceo@linear.app`), plus friendly filter aliases (`tailwind`, `facebook ads`, `meta ads`, `linkedin insight`, `tiktok ads`, `hubspot crm`, `ms365`, `reactjs`).
- **Built-In Lead Qualification Filters:** Filter results before billing using `mustHaveAny`, `mustHaveAll`, `mustNotHave`, and `onlyWithAdPixels`.
- **Real-Time Standby REST & Token-Efficient MCP Server:** Warm scans in **`35–232ms`** (`60` concurrent domains in **`2.94s`** Standby / **`3.49s`** batch; `1,000`-domain batch in **`11.14s`** at **`92.5 MB`** peak RAM with disk spill), compact JSON Streamable HTTP `/mcp` tools (`maxResults` supported on all 3 tools) for Claude, Cursor, Windsurf, Clay, Make, and n8n.

### Comparison vs. Apify Alternatives & Browser Crawlers

| Capability | Typical Apify Tech-Stack Actors | 4GB Browser Crawlers | **This Go Engine (`256 MB`)** |
| :--- | :--- | :--- | :--- |
| **Price per 1,000 domains** | `$1.60–$5.60 / 1K` | Higher compute + proxy cost | **`$0.45 / 1K` Free (`$0.30 / 1K` Gold+, `$0` start fee)** |
| **Consent-gated GTM pixels** | Sees `GTM-...` only | Blocked by cookie banners | **Static GTM AST + `__c` & domain/env `__smm` macro resolver** |
| **4-digit LinkedIn & 17-digit Meta IDs** | Often missed / rounded | Heavy browser boot cost | **Exact `json.Number` precision + JSON-unescaped scanning** |
| **Subdomain CRM URLs (`docs.stripe.com`)** | Empty DNS / MX | Misses internal SaaS | **Automatic apex DNS inheritance (`+16–19` verified SaaS)** |
| **WAF-protected domains (`403`/`429`)** | Empty row or `"Just a moment..."` | Needs residential proxy | **Header + DNS fallback (`dns_only_waf_blocked`), zero wall pollution** |
| **Qualification filters** | Export all & filter later | Pay before filtering | **`mustHaveAny`, `mustHaveAll`, `mustNotHave`, `onlyWithAdPixels`** |
| **Interactive AI / API** | Batch only | Too slow for agent loops | **Standby `/scan` (`280–374ms` warm) + compact `/mcp`** |

---

## Input Configuration

Paste domains, URLs, or work emails into **`domains`** (or click **Start** immediately with the prefilled examples `hubspot.com`, `klaviyo.com`, `linear.app`):

```json
{
  "domains": [
    "hubspot.com",
    "https://www.klaviyo.com/pricing?utm_source=ads",
    "ceo@linear.app"
  ],
  "unpackGtm": true,
  "checkDns": true,
  "onlyWithAdPixels": false
}
```

### Example Recipe: E-Commerce Brands Spending on Meta Ads Without Klaviyo

```json
{
  "domains": ["allbirds.com", "gymshark.com", "brooklinen.com"],
  "mustHaveAll": ["Shopify", "Meta Pixel"],
  "mustNotHave": ["Klaviyo"],
  "onlyWithAdPixels": true
}
```

### Example Recipe: AI-Native B2B SaaS Qualification (DNS + HTTP)

```json
{
  "domains": ["linear.app", "vercel.com", "posthog.com", "openai.com"],
  "mustHaveAny": ["OpenAI", "Anthropic", "Cursor"]
}
```

> **Drop-In Field Aliases:** Existing payloads using `urls`, `startUrls`, `websites`, `targetUrls`, `technologies`, `excludeTechnologies`, `includeDns`, or `maxItems`, plus shorthand names (`"GA4"`, `"Facebook Pixel"`, `"Bing Ads"`, `"GTM"`, `"O365"`), are normalized automatically.

---

## Sample Output

Each matched domain produces one flat, CRM- and Clay-ready JSON record (real field names):

```json
{
  "domain": "klaviyo.com",
  "input": "klaviyo.com",
  "finalUrl": "https://www.klaviyo.com/",
  "scanStatus": "full",
  "htmlInspected": true,
  "scanConfidence": "high",
  "scanConfidenceScore": 0.98,
  "scanCoverageNote": "full_http_and_dns",
  "httpStatus": 200,
  "title": "Klaviyo: AI Email Marketing & SMS | B2C CRM",
  "scanDurationMs": 1490,
  "summaryBadges": "Paid Ads (Amazon Ads, Google Ads, LinkedIn Insight Tag) | Stripe | AI/Dev (Anthropic, Atlassian, BrowserStack) | CRM (Canva, Greenhouse) | Google Workspace",
  "hasAdPixels": true,
  "adPlatforms": ["Amazon Ads", "Google Ads", "LinkedIn Insight Tag", "Meta Pixel", "Microsoft Advertising", "Pinterest Tag", "Reddit Pixel", "TikTok Pixel", "X Ads Pixel"],
  "gtmContainerIds": ["GTM-M28G2G"],
  "googleAdsIds": ["AW-878432221", "AW-997744385"],
  "ga4MeasurementIds": ["G-J6PXV74J4W", "G-8CP6NEM04X", "G-E2RS7HT946", "G-QLV4KXXGN1", "G-XVVKMTX23Y"],
  "metaPixelIds": ["743980872357899", "936754686447501", "976271791786953"],
  "linkedinPartnerIds": ["1110420", "9004906"],
  "tiktokPixelIds": ["DBGT6LJC77U5A2MEACM0", "D6OPJLJC77UFILRRBPEG"],
  "bingUetIds": ["5510493"],
  "emailProvider": "Google Workspace",
  "dmarcPolicy": "reject",
  "verifiedDnsSaaS": ["Stripe", "OpenAI", "Anthropic", "Cursor", "Slack", "Notion"],
  "totalTechnologies": 51,
  "technologyNames": ["Optimizely", "Anthropic", "Atlassian", "BrowserStack", "Cursor", "Docker", "Jamf", "JetBrains"]
}
```

---

## API, Python, JavaScript & MCP Integration

### Python (Apify Client)

```python
from apify_client import ApifyClient

client = ApifyClient("<YOUR_APIFY_TOKEN>")
run = client.actor("spiky_closet/tech-stack-ad-pixel-detector").call(run_input={
    "domains": ["hubspot.com", "klaviyo.com", "linear.app"],
    "unpackGtm": True,
    "checkDns": True,
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item["domain"], item["adPlatforms"], item["metaPixelIds"], item["verifiedDnsSaaS"])
```

### Real-Time Standby REST (`POST /scan`)

```bash
curl -s -X POST "https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/scan" \
  -H "Authorization: Bearer <YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["klaviyo.com", "linear.app"], "unpackGtm": true, "checkDns": true}'
```

### MCP Server (`POST /mcp` — Claude, Cursor, Windsurf, n8n)

```json
{
  "mcpServers": {
    "tech-stack-pixel-detector": {
      "url": "https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

Exposed MCP tools (all support `maxResults` and return compact JSON + `structuredContent`):
- `scan_domains` — Full 4-layer technology (`226` HTTP + `88` DNS rules), static GTM AST ad-pixel ID, `/ads.txt`, and DNS enterprise SaaS scan.
- `extract_ad_pixels` — Focused ad pixel & tracking ID extractor (`AW-`, `GT-`, Meta, LinkedIn incl. 4-digit IDs, TikTok, Bing UET, Pinterest, Reddit, X, GA4, HubSpot Portal ID).
- `check_enterprise_saas` — Fast DNS-only (`MX`/`SPF`/`TXT`/`DMARC`, `scanStatus: "dns_only"`, `<200ms`) enterprise SaaS lookup with automatic apex inheritance.

---

## Pricing & Verified Performance (`60`-Domain & `1,000`-Domain Live Benchmarks)

- **`$0` Actor start fee** — **`$0.45 / 1,000` domains** on Free tier (down to **`$0.30 / 1,000`** on Gold+, **11,100+ domains free/mo** on `$5` credit, vs `$1.20–$10.00 / 1,000` for named Apify Wappalyzer/tech-stack Actors).
- **Zero wasted spend:** Filtered-out and unreachable domains cost **`$0`**.
- **Verified Live Apify Cloud `256 MB` Benchmarks (`v1.4.7–v1.4.9`):**
  - **60-domain live batch & Standby (incl. redirects, DTC & SaaS):** **`56 emitted + 4 merged = 60/60` (`0` unreachable, `0` lost rows)** — `52` full HTTP + DNS + `4` clean WAF DNS-verified, **`23.9` avg technologies** (`51` on `klaviyo.com`)
  - **3-way deterministic dedupe consistency:** `Standby #1`, `Standby #2`, and `Batch 60` returned identical row order and identical `mergedInputs` (`notion.so→notion.com`, `segment.com→twilio.com`, `neon.tech→neon.com`, `railway.app→railway.com`)
  - **Consent gating & first-party sGTM recovery:** **`25 / 31` (`80.6%`)** ad-pixel domains flagged `consentGated: true` (CMP or Consent Mode default denied); recovers Meta Pixel `636960059746769` on `n26.com`, 4-digit LinkedIn Partner ID `7324` on `slack.com`, and live first-party `gtag/js` on `fly.io`
  - **Blazing Go speed & bounded spill memory:** `stripe.com` **`35ms`**, `posthog.com` **`97ms`**, `slack.com` **`131ms`**, `fly.io` **`208ms`**, `klaviyo.com` **`232ms`**; **60 domains in `2.94s` Standby / `3.49s` batch**; **1,000-domain batch (`>500` temp-file spill) in `11.14s` at `92.5 MB` peak RAM (`0` restarts, `942/942` accounted after `58` `www.*` normalizations)**
  - **20-domain SMB DTC Shopify + SaaS comparison vs. OSS Wappalyzer (`enthec/webappanalyzer` static `5,332` rules):** **`10/10` DTC Shopify `full` + `hasAdPixels: true`**, **`23.0` vs `5.9` avg techs/site** across 19 comparable `full` domains (`n26.com` excluded on fetch timeout)

---

## Frequently Asked Questions

**Does this Actor require proxies or a headless browser?**
No. It runs as a single static Go binary at 128–256 MB RAM with direct HTTP/2, static GTM JavaScript AST unpacking, and native DNS lookups.

**What happens on Cloudflare, Akamai, or DataDome-protected websites?**
The Actor keeps all header/cookie detections and returns 100% of DNS-verified enterprise SaaS, email providers, SPF/DMARC records, and domain metadata (`scanStatus: "dns_only_waf_blocked"`) with zero challenge-page title or script pollution.

**What sources does this Actor inspect?**
Static HTML tags, HTTP headers, cookies, static `gtm.js` containers (including constant `__c` and domain/environment-aware `__smm` lookup macros), Shopify `webPixelsConfigList` payloads, optional `/ads.txt`, and public DNS (`MX`/`SPF`/`TXT`/`DMARC`, with automatic apex inheritance for subdomains) — all browserless in Go.

**How are unreachable or non-existent domains billed?**
Domains with `scanStatus: "unreachable"` are never charged a pay-per-event fee.

---

## How to Use Website Tech Stack & Ad Pixel Detector (Step-by-Step Tutorial)

1. **Enter your target domains** — paste company domains (`klaviyo.com`), URLs, or B2B work emails (`ceo@linear.app`), or click **Start** immediately with the prefilled sample list.
2. **Select your scan layers** — keep `unpackGtm: true` to extract Meta/Google/TikTok/LinkedIn/Reddit pixel IDs hidden inside Google Tag Manager (`gtm.js`), and `checkDns: true` to verify 67 unique internal SaaS tools over DNS TXT even on WAF-blocked sites.
3. **Optional qualification filters** — enable `onlyWithAdPixels: true` or set `mustHaveAny` / `mustNotHave` so only qualified leads are returned and billed.
4. **Click Start** — finishes in seconds on `256 MB` RAM with zero headless browsers or proxies.
5. **Export or integrate** — export clean JSON/CSV/Excel for Clay/HubSpot/Salesforce, schedule monitoring runs, or connect AI agents via Streamable HTTP MCP (`/mcp`).

## How Much Does It Cost?

- **Start fee:** `$0` (Pay-Per-Event).
- **Free tier (`$5/mo` Apify credit):** Scan **thousands of domains per month for free**, with automatic volume discounts on **Bronze, Silver, Gold, Platinum, and Diamond** tiers.
- **Zero charge on filtered rows:** Domains filtered out by `onlyWithAdPixels` or `mustHaveAny` incur `$0`.

---

## Related Actors

Explore other fast, browserless Go data & MCP Actors built on the same low-memory architecture:

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Extract active Google Search, YouTube & Display ads, EU/EEA+TR DSA reach, and B2B ad-spend screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — Detect 226 HTTP + 88 DNS technologies, unpack static `gtm.js` containers (incl. domain/env `__smm` macros) for ad pixel IDs, and inherit apex DNS on subdomains.
- **[B2B Hiring Signals, Tech Stack & Salary API (17 ATS)](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — Zero-false-positive detection across 17 proxy-free ATS platforms plus 699K+ global jobs, salary normalization, velocity deltas & freshness scoring.
- **[Website Contacts, SaaS Pricing & /llms.txt Extractor](https://apify.com/spiky_closet/website-contacts-pricing-intel)** — Extract role-classified business emails, 12+ socials, live `/pricing` tiers, DNS MX/SPF, and `/llms.txt` briefs.
- **[SEC EDGAR Startup Funding (Form D), Insider Buys (Form 4) & 8-K](https://apify.com/spiky_closet/sec-funding-insider-mcp)** — Query official SEC filings with SPV filtering, VWAP insider cluster buys, and `EX-99.1` press releases.
