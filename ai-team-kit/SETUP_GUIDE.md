# AI Team Kit - Setup Guide

Complete deployment instructions for different tools and scenarios.

## Table of Contents

1. [Quick Setup (Cursor)](#quick-setup-cursor)
2. [Quick Setup (Copilot)](#quick-setup-copilot)
3. [Quick Setup (Claude.ai)](#quick-setup-claudeai)
4. [Deploying to New Projects](#deploying-to-new-projects)
5. [Customizing for Your Domain](#customizing-for-your-domain)
6. [Troubleshooting](#troubleshooting)

---

## Quick Setup (Cursor)

### Prerequisites
- Cursor IDE installed
- Project folder open in Cursor

### Steps

1. **Verify kit location:**
   ```bash
   # Should be in your project root:
   your-project/
   └── ai-team-kit/
   ```

2. **Create `.cursorrules` file:**
   ```bash
   # In project root
   touch .cursorrules
   ```

3. **Configure `.cursorrules`:**
   See detailed example in `integrations/cursor-setup.md`
   
   Basic structure:
   ```markdown
   # Project Context
   [Your project description]
   
   ## Key Documents
   - [Link to your project brief]
   - [Link to technical docs]
   
   ## AI Specialists
   Available specialists in ai-team-kit/specialists/:
   - product-manager.md
   - design-critic.md
   - principal-engineer.md
   - user-researcher.md
   
   When asked to act as a specialist:
   1. Read the specialist's .md file
   2. Read the required context files
   3. Follow their output formats
   ```

4. **Test it:**
   Open Cursor chat and try:
   ```
   "Act as the Product Manager specialist and list your capabilities"
   ```

### Done!
You can now reference specialists in any Cursor chat.

---

## Quick Setup (Copilot)

### Prerequisites
- GitHub Copilot subscription
- VS Code or supported IDE

### Steps

1. **Create GitHub instructions file:**
   ```bash
   mkdir -p .github
   touch .github/copilot-instructions.md
   ```

2. **Configure Copilot instructions:**
   See detailed example in `integrations/copilot-setup.md`
   
   Basic structure:
   ```markdown
   This project uses AI specialists defined in ai-team-kit/specialists/
   
   When asked to act as a specialist, reference the appropriate file:
   - Product Manager: ai-team-kit/specialists/product-manager.md
   - Design Critic: ai-team-kit/specialists/design-critic.md
   - Principal Engineer: ai-team-kit/specialists/principal-engineer.md
   
   Project context: [Brief description]
   ```

3. **Usage:**
   In Copilot Chat, manually reference specialists:
   ```
   "Act as the Product Manager defined in ai-team-kit/specialists/product-manager.md"
   ```

### Limitations vs Cursor
- Must manually reference specialists (less automatic)
- Limited context window
- No workflow automation
- But: Works in VS Code, GitHub.com

---

## Quick Setup (Claude.ai)

### Prerequisites
- Claude.ai account (any tier)
- Projects feature (if available)

### Steps

1. **Option A: Using Projects (Recommended)**
   - Create new Project in Claude.ai
   - Upload specialist files from `ai-team-kit/specialists/`
   - Upload your project context files
   - Add custom instructions referencing specialists

2. **Option B: Manual Upload**
   - Start conversation
   - Upload specific specialist file
   - Upload relevant project docs
   - Reference specialist in prompt

3. **Usage:**
   ```
   "Act as the Product Manager specialist (see uploaded product-manager.md)"
   ```

See `integrations/claude-setup.md` for detailed instructions.

---

## Deploying to New Projects

### Scenario 1: New Project, Same Tool (Cursor)

```bash
# From current project
cd /path/to/new-project

# Copy the kit
cp -r /path/to/old-project/ai-team-kit ./

# Copy integration template
cp /path/to/old-project/.cursorrules ./

# Edit .cursorrules with new project context
# Replace project-specific details
# Keep specialist references unchanged
```

**Time: ~5 minutes**

### Scenario 2: New Project, Different Tool

```bash
# Copy just the kit (not .cursorrules)
cp -r /path/to/old-project/ai-team-kit /path/to/new-project/

# Follow tool-specific setup above
```

**Time: ~10 minutes**

### Scenario 3: Sharing Kit with Team

```bash
# Create a Git repository just for the kit
cd ai-team-kit
git init
git add .
git commit -m "Initial AI Team Kit"

# Push to shared location
git remote add origin <your-repo>
git push

# Team members can then:
git clone <your-repo> ai-team-kit
```

Then each team member follows tool-specific setup.

---

## Customizing for Your Domain

### Adding Domain-Specific Constraints

Edit specialists to add your domain knowledge:

```markdown
<!-- In specialist file, add section: -->

## Domain-Specific Constraints
- Real estate industry regulations
- Mortgage lending standards
- Australian consumer law requirements
```

### Adding Company Standards

```markdown
<!-- In specialist file, add section: -->

## Company Standards
- REA Group design system
- Internal documentation formats
- Compliance review requirements
```

### Creating Domain-Specific Specialist

Copy existing specialist as template:

```bash
cp ai-team-kit/specialists/user-researcher.md \
   ai-team-kit/specialists/mortgage-specialist.md
```

Edit to define new role's expertise, context needs, outputs.

### Creating Custom Workflow

```bash
# Create new workflow file
touch ai-team-kit/workflows/compliance-review.md
```

Structure:
```markdown
# Compliance Review Workflow

## Overview
[What this workflow does]

## Steps
1. Specialist A: [Task]
2. Specialist B: [Task]
3. Synthesis: [Combined output]

## Activation
"Execute compliance-review workflow on [document]"
```

---

## Troubleshooting

### Specialist Not Responding Correctly

**Problem:** AI isn't following specialist instructions

**Solutions:**
1. Verify specialist file exists at path specified
2. Check file isn't corrupted or empty
3. Try more explicit activation:
   ```
   "Read ai-team-kit/specialists/product-manager.md 
   and act as that role to review X"
   ```

### Cursor Not Loading Context

**Problem:** `.cursorrules` seems ignored

**Solutions:**
1. Verify file is in project root
2. Reload Cursor window (Cmd/Ctrl + Shift + P → "Reload Window")
3. Check file isn't named `.cursorrules.md` (should be no extension)
4. Verify file isn't empty

### Copilot Not Recognizing Instructions

**Problem:** Copilot ignores `.github/copilot-instructions.md`

**Solutions:**
1. Verify file is exactly `.github/copilot-instructions.md`
2. Wait ~1 minute after creating (Copilot caches)
3. Reload VS Code
4. Note: Copilot's context is more limited than Cursor

### Outputs Are Too Generic

**Problem:** Specialist outputs don't feel specific to your project

**Solutions:**
1. Add more project context in integration layer (`.cursorrules`, etc.)
2. Include specific project docs in prompt:
   ```
   "Act as Product Manager, considering our PROJECT_BRIEF.md"
   ```
3. Make first prompt explicit about project domain
4. Update specialist files with domain-specific examples

### Tool Integration Issues

**Problem:** Works in one tool but not another

**Remember:**
- Specialists are portable ✅
- Integration layers are tool-specific
- Context loading differs by tool
- Copilot has more limitations than Cursor

---

## Best Practices

### For Solo Work
1. Use Cursor for maximum power
2. Reference specialists explicitly until familiar
3. Create project-specific `.cursorrules`
4. Test each specialist before heavy use

### For Team Collaboration
1. Share kit via Git repository
2. Document team-specific customizations
3. Standardize on one primary tool
4. Create shared workflows for common tasks

### For Multiple Projects
1. Keep one canonical kit repository
2. Copy (don't symlink) to each project
3. Customize integration layer per project
4. Keep specialists consistent across projects
5. Merge improvements back to canonical kit

---

## Next Steps

1. ✅ Complete setup for your tool
2. ✅ Test one specialist with real task
3. ✅ Try a workflow
4. ✅ Customize for your needs
5. ✅ Share with team if applicable

---

## Getting Help

If issues persist:
1. Check specialist file syntax (markdown formatting)
2. Verify tool-specific integration is correct
3. Try simpler, more explicit activation prompts
4. Test with different specialist to isolate issue

## Version History

- v1.0 (2026-01-08): Initial setup guide
