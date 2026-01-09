# Browser MCP Setup Guide for Cursor

**Purpose:** Enable interactive browser navigation and testing within Cursor AI  
**Use Cases:** Testing web apps, competitor analysis, form filling, screenshots  
**Date:** 2026-01-09  

---

## Overview

Browser MCP (Model Context Protocol) servers allow Cursor AI to:
- Navigate web pages
- Click elements and fill forms
- Take screenshots
- Execute JavaScript
- Extract page content
- Test interactive workflows

---

## Option 1: Cursor's Built-in Browser (Recommended First)

Cursor may have built-in browser capabilities that just need to be enabled.

### Step 1: Check Cursor Settings

1. Open Cursor Settings:
   - Mac: `Cmd + ,`
   - Windows/Linux: `Ctrl + ,`

2. Search for:
   - "MCP"
   - "Browser"
   - "Web"
   - "Extensions"

3. Look for any browser-related options and enable them

### Step 2: Check MCP Configuration File

Cursor's MCP configuration is typically stored in:
- Mac: `~/.cursor/mcp_config.json` or `~/Library/Application Support/Cursor/mcp.json`
- Windows: `%APPDATA%/Cursor/mcp.json`
- Linux: `~/.config/Cursor/mcp.json`

**Let's check if it exists:**

```bash
# Mac/Linux
ls -la ~/.cursor/
ls -la ~/Library/Application\ Support/Cursor/
cat ~/Library/Application\ Support/Cursor/mcp.json 2>/dev/null || echo "MCP config not found"

# Or search for it
find ~ -name "mcp*.json" 2>/dev/null | grep -i cursor
```

---

## Option 2: Puppeteer MCP Server (Most Compatible)

Puppeteer is a Node.js library for controlling Chrome/Chromium.

### Prerequisites

```bash
# Check Node.js version (need 18+)
node --version

# If not installed or version < 18:
# Mac (using Homebrew)
brew install node

# Or download from nodejs.org
```

### Installation

```bash
# Install Puppeteer MCP globally
npm install -g @modelcontextprotocol/server-puppeteer

# Or install locally in your project
cd /Users/darrenlim/next-home-buyer-tool-planning
npm install @modelcontextprotocol/server-puppeteer
```

### Configuration

Create or update your MCP config file:

**Mac:** `~/Library/Application Support/Cursor/mcp.json`

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-puppeteer"
      ],
      "env": {
        "PUPPETEER_EXECUTABLE_PATH": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
      }
    }
  }
}
```

**Windows:** `%APPDATA%/Cursor/mcp.json`

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-puppeteer"
      ],
      "env": {
        "PUPPETEER_EXECUTABLE_PATH": "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
      }
    }
  }
}
```

---

## Option 3: Playwright MCP Server (More Features)

Playwright supports multiple browsers (Chrome, Firefox, Safari).

### Installation

```bash
# Install Playwright MCP globally
npm install -g @modelcontextprotocol/server-playwright

# Install browser binaries
npx playwright install
```

### Configuration

**Mac:** `~/Library/Application Support/Cursor/mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-playwright"
      ]
    }
  }
}
```

---

## Option 4: Custom Browser MCP (Advanced)

If the above don't work, we can create a custom MCP server.

### Install MCP SDK

```bash
npm install -g @modelcontextprotocol/sdk
```

### Create Custom Server

Create `browser-mcp-server.js`:

```javascript
#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import puppeteer from 'puppeteer';

let browser = null;
let page = null;

const server = new Server(
  {
    name: 'custom-browser',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Tool: Navigate to URL
server.setRequestHandler('tools/call', async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'navigate': {
        if (!browser) {
          browser = await puppeteer.launch({ headless: false });
        }
        if (!page) {
          page = await browser.newPage();
        }
        await page.goto(args.url, { waitUntil: 'networkidle2' });
        const title = await page.title();
        return {
          content: [
            {
              type: 'text',
              text: `Navigated to: ${args.url}\nPage title: ${title}`,
            },
          ],
        };
      }

      case 'get_content': {
        if (!page) throw new Error('No page open. Navigate first.');
        const content = await page.content();
        const text = await page.evaluate(() => document.body.innerText);
        return {
          content: [
            {
              type: 'text',
              text: `Page content:\n${text.substring(0, 5000)}...`,
            },
          ],
        };
      }

      case 'screenshot': {
        if (!page) throw new Error('No page open. Navigate first.');
        const screenshot = await page.screenshot({ encoding: 'base64' });
        return {
          content: [
            {
              type: 'image',
              data: screenshot,
              mimeType: 'image/png',
            },
          ],
        };
      }

      case 'click': {
        if (!page) throw new Error('No page open. Navigate first.');
        await page.click(args.selector);
        return {
          content: [
            {
              type: 'text',
              text: `Clicked element: ${args.selector}`,
            },
          ],
        };
      }

      case 'fill': {
        if (!page) throw new Error('No page open. Navigate first.');
        await page.type(args.selector, args.text);
        return {
          content: [
            {
              type: 'text',
              text: `Filled ${args.selector} with: ${args.text}`,
            },
          ],
        };
      }

      case 'close': {
        if (browser) {
          await browser.close();
          browser = null;
          page = null;
        }
        return {
          content: [
            {
              type: 'text',
              text: 'Browser closed',
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// List available tools
server.setRequestHandler('tools/list', async () => {
  return {
    tools: [
      {
        name: 'navigate',
        description: 'Navigate to a URL',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: 'URL to navigate to',
            },
          },
          required: ['url'],
        },
      },
      {
        name: 'get_content',
        description: 'Get page content',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'screenshot',
        description: 'Take a screenshot',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'click',
        description: 'Click an element',
        inputSchema: {
          type: 'object',
          properties: {
            selector: {
              type: 'string',
              description: 'CSS selector',
            },
          },
          required: ['selector'],
        },
      },
      {
        name: 'fill',
        description: 'Fill a form field',
        inputSchema: {
          type: 'object',
          properties: {
            selector: {
              type: 'string',
              description: 'CSS selector',
            },
            text: {
              type: 'string',
              description: 'Text to type',
            },
          },
          required: ['selector', 'text'],
        },
      },
      {
        name: 'close',
        description: 'Close the browser',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
    ],
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Custom Browser MCP Server running');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
```

### Install Dependencies

```bash
cd /Users/darrenlim/next-home-buyer-tool-planning
npm init -y
npm install @modelcontextprotocol/sdk puppeteer
chmod +x browser-mcp-server.js
```

### Configure in Cursor

**Mac:** `~/Library/Application Support/Cursor/mcp.json`

```json
{
  "mcpServers": {
    "browser": {
      "command": "node",
      "args": [
        "/Users/darrenlim/next-home-buyer-tool-planning/browser-mcp-server.js"
      ]
    }
  }
}
```

---

## Restart Cursor

After configuration:

1. **Save MCP config file**
2. **Quit Cursor completely**: `Cmd + Q` (Mac) or close all windows
3. **Restart Cursor**
4. **Check logs**: Look for MCP server startup messages

---

## Testing the Setup

Once configured, test with these prompts in Cursor chat:

### Test 1: List Available Tools
```
"What MCP tools are available? Specifically, do I have any browser navigation tools?"
```

### Test 2: Simple Navigation
```
"Navigate to https://example.com and tell me the page title"
```

### Test 3: Get Content
```
"Get the text content from the current page"
```

### Test 4: Screenshot
```
"Take a screenshot of the current page"
```

### Test 5: Move Modeller (Original Goal)
```
"Navigate to https://mortgagechoice.athena.com.au/move-modeller/ and describe what you see"
```

---

## Troubleshooting

### Error: "Tool not found"
- MCP config not loaded → Check file location and restart Cursor
- Server not installed → Run npm install commands
- Syntax error in config → Validate JSON

### Error: "Browser launch failed"
- Chrome not found → Update `PUPPETEER_EXECUTABLE_PATH`
- Permissions issue → Run with `sudo` (not recommended) or check permissions
- Headless mode issues → Try `headless: false` in Puppeteer config

### Error: "Connection timeout"
- Server crashed → Check Cursor logs
- Network issue → Test browser manually
- MCP protocol mismatch → Update packages

### Check Cursor Logs
```bash
# Mac
tail -f ~/Library/Logs/Cursor/*.log

# Or check Cursor's developer console
# Cursor > Help > Toggle Developer Tools > Console
```

---

## Usage Examples

Once set up, you can use browser MCP like this:

### Example 1: Competitive Analysis
```
"Navigate to https://mortgagechoice.athena.com.au/move-modeller/, 
take a screenshot, and describe the user interface, layout, and key features you observe."
```

### Example 2: Form Testing
```
"Navigate to our Quick Path Finder tool at http://localhost:3000/quick-path-finder,
fill in the first question with 'Own property with mortgage',
click next, and screenshot the second question."
```

### Example 3: Multi-step Journey
```
"Walk through the Move Modeller:
1. Navigate to the site
2. Look for property input field
3. Enter a sample address
4. Screenshot each step
5. Summarize the user journey"
```

### Example 4: Responsive Testing
```
"Set the viewport to mobile (375x667),
navigate to our Decision Wizard,
and check if all elements are properly responsive"
```

---

## Security Considerations

⚠️ **Important:**

- Browser MCP runs with your permissions
- Be careful with sensitive data (passwords, personal info)
- Don't use on sites where automated access violates ToS
- Consider using private/incognito mode
- Be aware of CAPTCHA and anti-bot measures

---

## Next Steps After Setup

1. ✅ Test basic navigation
2. ✅ Try Move Modeller analysis (original goal)
3. ✅ Document other competitor sites to analyze
4. ✅ Set up testing workflow for your own WordPress tools
5. ✅ Create screenshot library for design reference

---

## Alternatives if MCP Doesn't Work

If MCP setup is problematic:

1. **Manual Screenshots** + AI analysis
2. **Browser extensions** (save HTML, take screenshots)
3. **Web scraping scripts** (Python Beautiful Soup)
4. **Video screen recording** + share with AI
5. **Detailed written observations** (what I did with web search)

---

## Questions?

- Is Cursor finding the MCP config file?
- Are there error messages in Cursor logs?
- Does `npx @modelcontextprotocol/server-puppeteer` run in terminal?
- Is Chrome/Chromium installed?

Let me know what happens when you try these steps!
