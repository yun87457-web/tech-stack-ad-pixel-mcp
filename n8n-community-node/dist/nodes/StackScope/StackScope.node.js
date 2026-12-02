"use strict";

class StackScope {
  constructor() {
    this.description = {
      "displayName": "StackScope",
      "name": "stackScope",
      "icon": "file:stackscope.svg",
      "group": [
            "transform"
      ],
      "version": 1,
      "subtitle": "={{$parameter[\"operation\"]}}",
      "description": "Detect 180+ website technologies, GTM ad pixels & 70+ DNS-verified SaaS tools",
      "defaults": {
            "name": "StackScope"
      },
      "inputs": [
            "main"
      ],
      "outputs": [
            "main"
      ],
      "credentials": [
            {
                  "name": "stackScopeApi",
                  "required": true
            }
      ],
      "requestDefaults": {
            "baseURL": "https://website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com",
            "headers": {
                  "x-rapidapi-host": "website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com",
                  "Content-Type": "application/json"
            }
      },
      "properties": [
            {
                  "displayName": "Operation",
                  "name": "operation",
                  "type": "options",
                  "noDataExpression": true,
                  "options": [
                        {
                              "name": "Scan Domains",
                              "value": "scan",
                              "action": "Scan domains for tech stack and ad pixels",
                              "description": "Batch scan tech stack, GTM ad pixels & DNS SaaS via POST /scan"
                        }
                  ],
                  "default": "scan"
            },
            {
                  "displayName": "Domains (Comma-Separated)",
                  "name": "domains",
                  "type": "string",
                  "default": "posthog.com, stripe.com",
                  "required": true,
                  "description": "Comma-separated domains to scan for tech stack, pixels, and DNS SaaS",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "scan"
                              ]
                        }
                  },
                  "routing": {
                        "request": {
                              "method": "POST",
                              "url": "/scan"
                        },
                        "send": {
                              "type": "body",
                              "property": "domains",
                              "value": "={{ $value.split(',').map(s => s.trim()).filter(Boolean) }}"
                        }
                  }
            }
      ]
};
  }
}

module.exports = { StackScope };
