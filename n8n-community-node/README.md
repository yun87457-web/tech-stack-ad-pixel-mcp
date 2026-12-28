# n8n-nodes-stackscope-tech-pixels

n8n community node for detecting website tech stacks, unpacked Google Tag Manager ad pixels, authorized `ads.txt` sellers, and DNS-verified SaaS vendors via RapidAPI.

## Installation

Install `n8n-nodes-stackscope-tech-pixels` in n8n under **Settings → Community Nodes → Install**.

For self-hosted npm installations:

```bash
npm install n8n-nodes-stackscope-tech-pixels
```

## Credentials

1. Subscribe to [Tech Stack & Ad Pixels (StackScope) on RapidAPI](https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector) (the free plan includes monthly trial calls).
2. Copy your RapidAPI key.
3. In n8n, create a new **Tech Stack & Ad Pixels (StackScope) API** credential (`stackScopeApi`), paste your **RapidAPI Key**, and click **Save**.
4. Saving verifies the connection with a fast DNS-only `GET /scan?domain=stripe.com&skipHttp=true` check.

The credential automatically attaches `x-rapidapi-key` and `x-rapidapi-host: website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com` headers.

## Operations

| Operation | Endpoint | Description | Required Parameters |
| :--- | :--- | :--- | :--- |
| **Scan Domains** (`scan`) | `POST /scan` | Batch detect tech stacks, unpacked GTM pixels, `/ads.txt` sellers, and DNS-verified SaaS tools. | **Domains** (default `posthog.com, stripe.com`) |

**Limit:** **Domains** accepts comma-separated domains, **up to 10 per call** (trimmed and split automatically). Split larger lists into batches of 10 using n8n's **Loop Over Items** node.

## Additional Fields (`Scan Domains`)

| Field | Default | Type | Description |
| :--- | :--- | :--- | :--- |
| **Check ads.txt** (`checkAdsTxt`) | `false` | Boolean | Fetch and parse `/ads.txt` authorized seller entries. |
| **Check DNS Records** (`checkDns`) | `true` | Boolean | Detect SaaS vendors via MX, SPF, and TXT DNS records. |
| **Dedupe by Final Domain** (`dedupeByFinalDomain`) | `false` | Boolean | Deduplicate domains that redirect to the same canonical host. |
| **Max Results** (`maxResults`) | `0` | Number | Optional cap on returned domains (`0` returns all scanned domains; omitted when `0`). |
| **Must Have All** (`mustHaveAll`) | `""` | String | Comma-separated technologies that must all match on a domain. |
| **Must Have Any** (`mustHaveAny`) | `""` | String | Comma-separated technologies where at least one must match. |
| **Must Not Have** (`mustNotHave`) | `""` | String | Comma-separated technologies to exclude from results. |
| **Only With Ad Pixels** (`onlyWithAdPixels`) | `false` | Boolean | Return only domains running detected ad pixels. |
| **Skip HTTP Fetch** (`skipHttp`) | `false` | Boolean | Run DNS-only detection without fetching HTML. |
| **Unpack GTM Containers** (`unpackGtm`) | `true` | Boolean | Inspect Google Tag Manager containers for hidden ad pixels. |

Technology filter fields (`Must Have All`, `Must Have Any`, `Must Not Have`) accept comma-separated names and are omitted from the request body when blank.

## Worked Example: Scan Domains (`stripe.com, linear.app`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Scan Domains` |
| **Domains** | `stripe.com, linear.app` |
| **Additional Fields → Unpack GTM Containers** | `true` |
| **Additional Fields → Check DNS Records** | `true` |
| **Additional Fields → Skip HTTP Fetch** | `false` |

Abbreviated JSON output (trimmed from a live `POST /scan` response):

```json
{
  "count": 2,
  "items": [
    {
      "domain": "stripe.com",
      "input": "stripe.com",
      "finalUrl": "https://stripe.com/",
      "finalDomain": "stripe.com",
      "scanStatus": "full",
      "htmlInspected": true,
      "scanConfidence": "high",
      "scanConfidenceScore": 0.98,
      "scanCoverageNote": "full_http_and_dns",
      "scannedAt": "2026-12-26T21:45:55Z",
      "httpStatus": 200,
      "title": "Stripe | Financial Infrastructure to Grow Your Revenue",
      "scanDurationMs": 115,
      "summaryBadges": "Stripe | AI/Dev (Anthropic, Atlassian, Cursor) | CRM (Canva, DocuSign) | Google Workspace",
      "hasAdPixels": false,
      "adPlatforms": [],
      "gtmContainerIds": [],
      "emailProvider": "Google Workspace",
      "dmarcPolicy": "reject",
      "verifiedDnsSaaS": [
        "Stripe",
        "OpenAI",
        "Anthropic",
        "Cursor",
        "Notion",
        "Linear",
        "Atlassian",
        "DocuSign",
        "Vercel"
      ],
      "dnsSignalNote": "verification_record_only",
      "totalTechnologies": 19,
      "technologyNames": [
        "Anthropic",
        "Atlassian",
        "Cursor",
        "Docker",
        "Linear",
        "OpenAI",
        "Postman",
        "Vercel",
        "Stripe"
      ]
    },
    {
      "domain": "linear.app",
      "scanStatus": "full",
      "hasAdPixels": false,
      "adPlatforms": [],
      "gtmContainerIds": [],
      "emailProvider": "Google Workspace",
      "dmarcPolicy": "reject",
      "verifiedDnsSaaS": [
        "Stripe",
        "OpenAI",
        "Anthropic",
        "Cursor",
        "Slack",
        "Notion"
      ],
      "totalTechnologies": 24
    }
  ]
}
```

`Scan Domains` returns `{ count, items }`. Use n8n's **Split Out** node on `items` to process one scanned domain per workflow item.

## Error Handling

- `401` / `403`: Checks that your RapidAPI key is valid and actively subscribed to Tech Stack & Ad Pixels (StackScope).
- `429`: Indicates RapidAPI rate limit or monthly quota exhaustion.
- Enable **Continue On Fail** in node settings to emit `{ "error": "..." }` instead of stopping the workflow.

## AI Agent Support

`usableAsTool: true` is enabled so n8n AI Agent nodes can qualify leads by tech stack, GTM ad pixels, and DNS-verified SaaS tools natively.

## Compatibility

- n8n Nodes API Version: `1` (`strict: true`)
- Node Name: `stackScope` (`Tech Stack & Ad Pixels (StackScope)`)
- Credential Name: `stackScopeApi` (`Tech Stack & Ad Pixels (StackScope) API`)
- Source Repository: [yun87457-web/tech-stack-ad-pixel-mcp](https://github.com/yun87457-web/tech-stack-ad-pixel-mcp)

## License

MIT
