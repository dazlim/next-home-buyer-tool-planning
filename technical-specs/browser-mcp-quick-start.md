# Browser MCP - Quick Start

**Status:** ✅ Installed and Configured  
**Date:** 2026-01-09  
**Server:** `puppeteer-mcp-server`  

---

## Configuration Summary

**MCP Config Location:** `~/.cursor/mcp.json`

**Browser Server Added:**
```json
{
  "browser": {
    "command": "/opt/homebrew/bin/mcp-server-puppeteer",
    "args": [],
    "env": {}
  }
}
```

**Backup Created:** `~/.cursor/mcp.json.backup`

---

## Next Steps

### 1. Restart Cursor

⚠️ **IMPORTANT:** MCP changes require a full restart:

1. **Quit Cursor completely:** `Cmd + Q` (Mac)
2. **Wait 5 seconds**
3. **Relaunch Cursor**

### 2. Verify Installation

After restarting, test in Cursor chat:

```
"List all available MCP tools, especially browser-related ones"
```

**Expected tools:**
- `puppeteer_navigate`
- `puppeteer_screenshot`
- `puppeteer_click`
- `puppeteer_fill`
- `puppeteer_evaluate`
- (and more)

### 3. Test Navigation

```
"Navigate to https://example.com and tell me what you see"
```

### 4. Test Move Modeller (Original Goal!)

```
"Navigate to https://mortgagechoice.athena.com.au/move-modeller/ 
Take a screenshot and describe the interface in detail"
```

---

## Available Tools (Expected)

Once Cursor restarts, these tools should be available:

| Tool | Description | Usage |
|------|-------------|-------|
| `puppeteer_navigate` | Navigate to URL | `navigate("https://example.com")` |
| `puppeteer_screenshot` | Capture page | `screenshot()` |
| `puppeteer_click` | Click element | `click("button.submit")` |
| `puppeteer_fill` | Fill form field | `fill("input#email", "test@example.com")` |
| `puppeteer_evaluate` | Run JS | `evaluate("document.title")` |
| `puppeteer_wait` | Wait for element | `wait("div.loaded")` |

---

## Usage Examples

### Example 1: Simple Navigation
```
"Navigate to https://realestate.com.au/home-loans and screenshot the hero section"
```

### Example 2: Form Interaction
```
"Navigate to our Quick Path Finder, 
fill in the first question, 
click next, 
screenshot each step"
```

### Example 3: Competitive Analysis
```
"Navigate to https://mortgagechoice.athena.com.au/move-modeller/
Describe the page layout, key features, and user journey you observe"
```

### Example 4: Multi-step Flow
```
"Walk through the Move Modeller tool:
1. Navigate to the site
2. Take initial screenshot
3. Look for property input fields
4. Describe the user flow
5. Screenshot any key sections"
```

---

## Troubleshooting

### Issue: Tools Not Showing After Restart

**Solution:**
1. Check Cursor logs: `Help > Toggle Developer Tools > Console`
2. Look for MCP connection errors
3. Verify server is running: `ps aux | grep mcp-server-puppeteer`

### Issue: "Browser launch failed"

**Solution:**
1. Chrome/Chromium not found
2. Update config to specify path:
```json
"browser": {
  "command": "/opt/homebrew/bin/mcp-server-puppeteer",
  "args": [],
  "env": {
    "PUPPETEER_EXECUTABLE_PATH": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  }
}
```

### Issue: Tools timing out

**Solution:**
- Increase timeout in tool calls
- Check internet connection
- Try simpler pages first (example.com)

---

## Rollback

If something goes wrong, restore the backup:

```bash
cp ~/.cursor/mcp.json.backup ~/.cursor/mcp.json
```

Then restart Cursor.

---

## What's Next?

Once verified working:

1. ✅ Deep dive into Move Modeller interface
2. ✅ Screenshot competitor tools
3. ✅ Test your own WordPress tools (when built)
4. ✅ Create visual documentation
5. ✅ Automate UX testing workflows

---

## Project Integration

This browser MCP now complements your AI Team Kit:

- **Product Manager**: Can verify competitor features
- **Design Critic**: Can screenshot and analyze UX
- **Principal Engineer**: Can test technical implementations
- **User Researcher**: Can observe actual user flows

**Example workflow:**
```
"Act as the Design Critic specialist.
Navigate to the Move Modeller, take screenshots,
and provide a UX critique using the design-critiques/critique-framework.md"
```

---

## Configuration Details

**Installed Packages:**
- `puppeteer-mcp-server` (v0.7.2)
- `puppeteer` (v23.11.1)

**Installation Location:**
- `/opt/homebrew/bin/mcp-server-puppeteer`

**Configuration File:**
- `~/.cursor/mcp.json`
- Backup: `~/.cursor/mcp.json.backup`

**Node/NPM:**
- Node: v24.4.1
- NPM: v11.4.2

---

## Resources

- [MCP Documentation](https://modelcontextprotocol.io/)
- [Puppeteer MCP Server](https://www.npmjs.com/package/puppeteer-mcp-server)
- [Full Setup Guide](./browser-mcp-setup-guide.md)
- [Troubleshooting](./browser-mcp-setup-guide.md#troubleshooting)

---

**Status:** Ready to test after Cursor restart! 🚀
