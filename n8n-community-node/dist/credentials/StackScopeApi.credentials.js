"use strict";

class StackScopeApi {
  constructor() {
    this.name = "stackScopeApi";
    this.displayName = "StackScope RapidAPI";
    this.documentationUrl = "https://github.com/yun87457-web/tech-stack-ad-pixel-mcp";
    this.properties = [
      {
        displayName: "RapidAPI Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          "x-rapidapi-key": "={$credentials.apiKey}",
        },
      },
    };
  }
}

module.exports = { StackScopeApi };
