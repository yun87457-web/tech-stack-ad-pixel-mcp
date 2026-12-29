#!/usr/bin/env node
/**
 * StackScope — Tech Stack & Ad Pixel Detector MCP Server (Zero-Dependency Node.js 18+ MCP stdio Server)
 *
 * Run locally via:
 *   npx -y stackscope-tech-stack-ad-pixel-mcp
 *
 * Authentication (choose one):
 *   - APIFY_TOKEN   (Apify Standby Streamable HTTP MCP backend — Free tier available)
 *   - RAPIDAPI_KEY  (RapidAPI REST backend — Free Basic plan available)
 */
import { readFileSync } from "node:fs";
import readline from "node:readline";

const SERVER_NAME = "stackscope-tech-stack-ad-pixel-mcp";
const SERVER_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/tech-stack-ad-pixel-detector";
const RAPIDAPI_URL = "https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector";
const RAPIDAPI_HOST = "website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com";
const REST_BASE_URL = process.env.REST_BASE_OVERRIDE || `https://${RAPIDAPI_HOST}`;
const TOOLS = [
  {
    "description": "Scan 1-200 company domains, URLs, or emails for 150+ website technologies, unpacked Google Tag Manager (GTM) paid ad pixel IDs (Google Ads AW-, Meta, LinkedIn, TikTok, Bing, GA4), and DNS MX/SPF/TXT/DMARC enterprise SaaS tools (resilient even on WAF HTTP 403 sites). Supports lead qualification filters (mustHaveAny, mustHaveAll, mustNotHave, onlyWithAdPixels). Defaults: unpackGtm=true, checkDns=true, checkAdsTxt=false. Routing: Use scan_domains when you need the complete HTTP + GTM + DNS report per domain. Use extract_ad_pixels instead when you only need paid ad pixel IDs and tracking tags (skips DNS). Use check_enterprise_saas instead when you only need fast DNS-only SaaS and email-stack checks (skips HTTP). Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.45/1K Free with $0 on unreachable/filtered domains), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on missing/too many domains, upstream HTTP errors, or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "checkAdsTxt": {
          "default": false,
          "description": "Also inspect /ads.txt publisher lines.",
          "type": "boolean"
        },
        "checkDns": {
          "default": true,
          "description": "Run DNS MX/SPF/TXT/DMARC lookups for internal enterprise SaaS.",
          "type": "boolean"
        },
        "domain": {
          "description": "Single domain convenience field.",
          "type": "string"
        },
        "domains": {
          "description": "Domains, full URLs, or emails to inspect (e.g. ['hubspot.com', 'ceo@klaviyo.com']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "mustHaveAll": {
          "description": "Return only domains matching ALL of these technologies/SaaS.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "mustHaveAny": {
          "description": "Return only domains matching ANY of these technologies/SaaS.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "mustNotHave": {
          "description": "Exclude domains using ANY of these technologies/SaaS.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "onlyWithAdPixels": {
          "description": "Return only domains running paid ad pixels.",
          "type": "boolean"
        },
        "unpackGtm": {
          "default": true,
          "description": "Fetch and unpack static GTM containers (gtm.js) for hidden ad pixel IDs.",
          "type": "boolean"
        },
        "maxResults": {
          "default": 0,
          "description": "Optional cap on emitted matched domains (0 = unlimited; no cursor pagination).",
          "minimum": 0,
          "type": "integer"
        }
      },
      "type": "object"
    },
    "name": "scan_domains",
    "rapidapi": {
      "method": "POST",
      "path": "/scan"
    },
    "annotations": {
      "title": "Scan Domains for Tech Stack, Ad Pixels, and DNS SaaS",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "results"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of domain reports in results."
        },
        "results": {
          "type": "array",
          "description": "Domain technology, ad pixel, and DNS SaaS scan reports.",
          "items": {
            "type": "object",
            "properties": {
              "domain": {
                "type": "string"
              },
              "input": {
                "type": "string"
              },
              "finalUrl": {
                "type": "string"
              },
              "finalDomain": {
                "type": "string"
              },
              "scanStatus": {
                "type": "string"
              },
              "htmlInspected": {
                "type": "boolean"
              },
              "scanConfidence": {
                "type": "string"
              },
              "scanConfidenceScore": {
                "type": "number"
              },
              "scanCoverageNote": {
                "type": "string"
              },
              "scannedAt": {
                "type": "string"
              },
              "httpStatus": {
                "type": "integer"
              },
              "title": {
                "type": "string"
              },
              "scanDurationMs": {
                "type": "integer"
              },
              "summaryBadges": {
                "type": "string"
              },
              "hasAdPixels": {
                "type": "boolean"
              },
              "pixelDetectionMode": {
                "type": "string"
              },
              "consentGated": {
                "type": "boolean"
              },
              "consentTools": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "adPlatforms": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "gtmContainerIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "googleAdsIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "ga4MeasurementIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "metaPixelIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "linkedinPartnerIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "tiktokPixelIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "bingUetIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "otherPixelIds": {
                "type": "object"
              },
              "hubspotPortalId": {
                "type": "string"
              },
              "googleAdsTransparencyUrl": {
                "type": "string"
              },
              "emailProvider": {
                "type": "string"
              },
              "emailSenders": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "dmarcPolicy": {
                "type": "string"
              },
              "verifiedDnsSaaS": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "dnsSignalNote": {
                "type": "string"
              },
              "aiAndDevTools": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "crmAndMarketing": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "ecommerceAndPayments": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "frontendAndCms": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "cdnAndInfra": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "totalTechnologies": {
                "type": "integer"
              },
              "technologyNames": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "categories": {
                "type": "object"
              },
              "technologies": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "mxHosts": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "firstPartyGtmDetected": {
                "type": "boolean"
              },
              "firstPartyGtmUrls": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "adsTxt": {
                "type": "object"
              },
              "redirectedDomain": {
                "type": "boolean"
              },
              "mergedInputs": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "consentModeDefaultDenied": {
                "type": "boolean"
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Extract paid advertising pixels and tracking IDs from company domains by scanning homepage scripts and unpacking static Google Tag Manager (gtm.js) containers without a headless browser: returns Google Ads AW- IDs, Meta Pixel IDs, LinkedIn Partner IDs, TikTok Pixel IDs, Bing UET IDs, GA4 G- IDs, HubSpot Portal IDs, and a direct Google Ads Transparency Center link. Defaults: checkAdsTxt=false, onlyWithAdPixels=false (DNS lookups skipped). Routing: Use extract_ad_pixels when you only need ad pixel and analytics IDs. Use scan_domains instead when you also want full HTTP tech-stack and DNS SaaS data. Use check_enterprise_saas instead for fast DNS-only SaaS and email-stack checks. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.45/1K Free with $0 on unreachable/filtered domains), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on missing/too many domains, upstream HTTP errors, or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "checkAdsTxt": {
          "default": false,
          "description": "Also fetch /ads.txt publisher lines.",
          "type": "boolean"
        },
        "domain": {
          "description": "Single domain convenience field (e.g. 'hubspot.com').",
          "type": "string"
        },
        "domains": {
          "description": "List of company domains, URLs, or work emails (1-200).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "onlyWithAdPixels": {
          "default": false,
          "description": "Filter out domains without active paid ad pixels.",
          "type": "boolean"
        },
        "maxResults": {
          "default": 0,
          "description": "Optional cap on emitted matched domains (0 = unlimited; no cursor pagination).",
          "minimum": 0,
          "type": "integer"
        }
      },
      "type": "object"
    },
    "name": "extract_ad_pixels",
    "rapidapi": {
      "method": "POST",
      "path": "/scan"
    },
    "annotations": {
      "title": "Extract Paid Ad Pixels and GTM Tracking IDs",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "results"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of pixel summaries in results."
        },
        "results": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "domain": {
                "type": "string"
              },
              "scanStatus": {
                "type": "string"
              },
              "hasAdPixels": {
                "type": "boolean"
              },
              "adPlatforms": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "gtmContainerIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "googleAdsIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "ga4MeasurementIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "metaPixelIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "linkedinPartnerIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "tiktokPixelIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "bingUetIds": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "otherPixelIds": {
                "type": "object"
              },
              "hubspotPortalId": {
                "type": "string"
              },
              "googleAdsTransparencyUrl": {
                "type": "string"
              },
              "adsTxt": {
                "type": "object"
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Ultra-fast DNS-only (no HTTP) enterprise SaaS & email stack check via MX, SPF, TXT, and DMARC records (~50-200ms). Detects Google Workspace, Microsoft 365, Stripe, OpenAI Enterprise, Anthropic, Cursor, Slack, Notion, Linear, HubSpot, Klaviyo, DocuSign, Rippling, and Greenhouse even on WAF-protected sites. Routing: Use check_enterprise_saas when you only need fast DNS-verified SaaS and email-stack signals without HTTP fetching. Use scan_domains instead when you also want HTML tech-stack and ad-pixel detection. Use extract_ad_pixels instead when you only need paid ad pixels. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.45/1K Free with $0 on unreachable/filtered domains), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on missing/too many domains, upstream HTTP errors, or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "domain": {
          "description": "Single domain convenience field (e.g. 'linear.app').",
          "type": "string"
        },
        "domains": {
          "description": "List of company domains or work emails (1-200).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "mustHaveAny": {
          "description": "Return only domains matching ANY listed SaaS tool (e.g. ['OpenAI', 'Stripe']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "mustNotHave": {
          "description": "Exclude domains matching ANY listed SaaS tool.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "maxResults": {
          "default": 0,
          "description": "Optional cap on emitted matched domains (0 = unlimited; no cursor pagination).",
          "minimum": 0,
          "type": "integer"
        }
      },
      "type": "object"
    },
    "name": "check_enterprise_saas",
    "rapidapi": {
      "method": "POST",
      "path": "/scan"
    },
    "annotations": {
      "title": "Check DNS-Verified Enterprise SaaS and Email Stack",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "results"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of DNS SaaS summaries in results."
        },
        "results": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "domain": {
                "type": "string"
              },
              "scanStatus": {
                "type": "string"
              },
              "emailProvider": {
                "type": "string"
              },
              "emailSenders": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "dmarcPolicy": {
                "type": "string"
              },
              "verifiedDnsSaaS": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "aiAndDevTools": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "hubspotPortalId": {
                "type": "string"
              },
              "mxHosts": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      }
    }
  }
];

const TRIAL_URL = "https://stackscope-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function attachStructuredContent(result) {
  if (!result || result.isError || result.structuredContent !== undefined) {
    return result;
  }
  if (!Array.isArray(result.content)) {
    return result;
  }
  for (const item of result.content) {
    if (item?.type === "text" && typeof item.text === "string") {
      try {
        const parsed = JSON.parse(item.text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return { ...result, structuredContent: parsed };
        }
      } catch {}
    }
  }
  return result;
}

async function proxyApifyMcp(payload, token) {
  const res = await fetch(APIFY_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apify MCP HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") {
        try { return JSON.parse(raw); } catch {}
      }
    }
    throw new Error("Empty SSE response from Apify MCP endpoint");
  }
  return JSON.parse(text);
}

async function callRapidApi(tool, args, key) {
  const cfg = tool.rapidapi;
  let url = `${REST_BASE_URL}${cfg.path}`;
  const headers = {
    "x-rapidapi-key": key,
    "x-rapidapi-host": RAPIDAPI_HOST
  };

  let payload = { ...(args || {}) };
  if (tool.name === "check_enterprise_saas") {
    payload.skipHttp = true;
    payload.unpackGtm = false;
    payload.checkDns = true;
  } else if (tool.name === "extract_ad_pixels") {
    payload.checkDns = false;
    payload.unpackGtm = true;
  }

  const init = { method: cfg.method, headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) };
  if (cfg.method === "GET") {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined && v !== null) qs.set(k, String(v));
    }
    if ([...qs.keys()].length > 0) url += `?${qs.toString()}`;
  } else {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(payload);
  }
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`RapidAPI HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function callZeroKeyTrial(toolName, args) {
  const res = await fetch(TRIAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool: toolName, arguments: args || {} }),
    signal: AbortSignal.timeout(30000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Free trial HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function handleRequest(msg) {
  const { id, method, params } = msg;
  const hasId = id !== undefined && id !== null;

  if (method === "initialize") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
      }
    });
  }

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  if (method === "ping") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS.map(({ name, description, annotations, inputSchema, outputSchema }) => ({ name, description, annotations, inputSchema, outputSchema }))
      }
    });
  }

  if (method === "tools/call") {
    if (!hasId) return;
    const toolName = params?.name;
    const args = params?.arguments || {};
    const apifyToken = process.env.APIFY_TOKEN;
    const rapidApiKey = process.env.RAPIDAPI_KEY;
    const tool = TOOLS.find((t) => t.name === toolName);
    if (!tool) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Unknown tool: ${toolName}. Available tools: ${TOOLS.map((t) => t.name).join(", ")}` }]
        }
      });
    }

    let apifyErr = null;
    if (apifyToken) {
      try {
        const remote = await proxyApifyMcp({ jsonrpc: "2.0", id, method: "tools/call", params }, apifyToken);
        if (remote?.result !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, result: attachStructuredContent(remote.result) });
        }
        if (remote?.error !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, error: remote.error });
        }
      } catch (err) {
        apifyErr = err;
        process.stderr.write(`[mcp] Apify call failed: ${err.message}\n`);
      }
    }

    if (rapidApiKey) {
      try {
        const out = await callRapidApi(tool, args, rapidApiKey);
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: attachStructuredContent({ content: [{ type: "text", text: out }] })
        });
      } catch (err) {
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Error calling ${toolName}: ${err.message}` }]
          }
        });
      }
    }

    if (apifyErr) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Error calling ${toolName}: ${apifyErr.message}` }]
        }
      });
    }

    // Zero-key free trial mode (no APIFY_TOKEN or RAPIDAPI_KEY set)
    try {
      const trialOut = await callZeroKeyTrial(toolName, args);
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: attachStructuredContent({ content: [{ type: "text", text: trialOut }] })
      });
    } catch (err) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: `Free trial error (${err.message}). Free Apify accounts include $5/month in credit when you set APIFY_TOKEN (${APIFY_URL}), or use RAPIDAPI_KEY (${RAPIDAPI_URL}).`
          }]
        }
      });
    }
  }

  if (hasId) {
    writeMsg({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    handleRequest(msg).catch((err) => {
      process.stderr.write(`[mcp] unhandled error: ${err.message}\n`);
    });
  } catch (err) {
    process.stderr.write(`[mcp] invalid JSON: ${err.message}\n`);
  }
});
