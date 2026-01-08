# Setting Up Confluence MCP Server

**Goal**: Push the 4 concept documents to Confluence for easier stakeholder review
**Target**: https://innovation-experiments.atlassian.net/wiki/spaces/~7012197efbfe260d54c4688b8de544ecddc9c/pages/72843266/Concepts

---

## Option 1: Official Atlassian Remote MCP Server (Recommended)

The official Atlassian Remote MCP Server is hosted by Atlassian/Cloudflare and connects Claude Code directly to your Confluence Cloud instance.

### Setup Steps

1. **Install the MCP server**:
   ```bash
   claude mcp add atlassian-remote
   ```

2. **Authenticate with Atlassian**:
   - The MCP will prompt you to authenticate via OAuth
   - Follow the browser prompt to authorize Claude Code
   - Grant permissions to read/write Confluence pages

3. **Verify connection**:
   ```bash
   claude mcp list
   ```
   You should see `atlassian-remote` listed

4. **Test access**:
   In Claude Code, ask:
   ```
   Can you list the pages in my Confluence space?
   ```

---

## Option 2: Community MCP Server (NPM-based)

If the official server doesn't work, use the community Node.js server.

### Setup Steps

1. **Install via Claude Code**:
   ```bash
   claude mcp add --transport stdio confluence \
     --env CONFLUENCE_URL=https://innovation-experiments.atlassian.net \
     --env CONFLUENCE_USERNAME=your-email@example.com \
     --env CONFLUENCE_API_TOKEN=your-api-token \
     -- npx -y @aashari/mcp-server-atlassian-confluence
   ```

2. **Get your API token**:
   - Go to: https://id.atlassian.com/manage-profile/security/api-tokens
   - Click "Create API token"
   - Name it: "Claude Code Confluence"
   - Copy the token and use it in the command above

3. **Verify**:
   ```bash
   claude mcp list
   ```

---

## Alternative: Manual Upload (Quick Method)

If MCP setup is taking too long, I can:

1. Convert all 4 concepts to Confluence-compatible HTML
2. Provide you with formatted content to copy/paste directly into Confluence
3. Create a structured page layout for easy stakeholder review

---

## What Happens After Setup

Once connected, you can:

1. **Read current Confluence content**:
   ```
   Read the content from https://innovation-experiments.atlassian.net/wiki/spaces/~7012197efbfe260d54c4688b8de544ecddc9c/pages/72843266/Concepts
   ```

2. **Push all 4 concepts**:
   ```
   Update the Concepts page with all 4 concept documents from:
   - ~/next-home-buyer-tool-planning/concepts/concept-01-interactive-scenario-modeller.md
   - ~/next-home-buyer-tool-planning/concepts/concept-02-decision-tree-wizard.md
   - ~/next-home-buyer-tool-planning/concepts/concept-03-visual-timeline-planner.md
   - ~/next-home-buyer-tool-planning/concepts/concept-04-quick-path-finder.md

   Format them with a table of contents, comparison table, and clear sections for easy review.
   ```

3. **Iterate based on feedback**:
   ```
   Update concept 02 with the feedback from the latest design review
   ```

---

## Recommended Page Structure

```
┌─────────────────────────────────────────────────────┐
│  Next Home Buyer Tool - Concept Review              │
├─────────────────────────────────────────────────────┤
│                                                     │
│  📋 Table of Contents                               │
│  - Overview                                         │
│  - Concept Comparison                               │
│  - Concept 01: Interactive Scenario Modeller        │
│  - Concept 02: Decision Tree Wizard                 │
│  - Concept 03: Visual Timeline Planner              │
│  - Concept 04: Quick Path Finder                    │
│  - Next Steps                                       │
│                                                     │
│  📊 Quick Comparison                                │
│  [Table comparing all 4 concepts]                   │
│                                                     │
│  💡 Concept 01: Interactive Scenario Modeller       │
│  [Expandable section with full details]             │
│                                                     │
│  💡 Concept 02: Decision Tree Wizard                │
│  [Expandable section with full details]             │
│                                                     │
│  💡 Concept 03: Visual Timeline Planner             │
│  [Expandable section with full details]             │
│                                                     │
│  💡 Concept 04: Quick Path Finder                   │
│  [Expandable section with full details]             │
│                                                     │
│  ✅ Next Steps                                      │
│  - Review concepts                                  │
│  - Provide feedback                                 │
│  - Select top 2 for refinement                      │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Sources

- [Atlassian Remote MCP Server](https://www.atlassian.com/blog/announcements/remote-mcp-server)
- [Official Atlassian MCP GitHub](https://github.com/atlassian/atlassian-mcp-server)
- [Community Confluence MCP by aashari](https://github.com/aashari/mcp-server-atlassian-confluence)
- [xuanxt Atlassian MCP with 51 tools](https://github.com/xuanxt/atlassian-mcp)
