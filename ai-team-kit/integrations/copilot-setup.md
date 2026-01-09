# GitHub Copilot Integration Guide

Setup instructions for using AI Team Kit with GitHub Copilot in VS Code or other supported IDEs.

## Prerequisites

- GitHub Copilot subscription (Individual, Business, or Enterprise)
- VS Code or supported IDE
- AI Team Kit copied to project root

## Important Limitations

⚠️ **Copilot has different capabilities than Cursor:**

| Feature | Cursor | Copilot |
|---------|--------|---------|
| Auto-load context | ✅ Yes | ❌ Limited |
| Custom rules file | ✅ `.cursorrules` | ✅ `.github/copilot-instructions.md` |
| File references | ✅ Automatic | ⚠️ Manual |
| Workflow automation | ✅ Good | ❌ Limited |
| Context window | ✅ Large | ⚠️ Smaller |

**But Copilot still works!** You just need to be more explicit.

## Setup Steps

### 1. Verify Kit Location

Ensure the kit is in your project root:

```
your-project/
├── ai-team-kit/
│   ├── specialists/
│   ├── workflows/
│   └── ...
└── [your project files]
```

### 2. Create Copilot Instructions File

Create the directory and file:

```bash
mkdir -p .github
touch .github/copilot-instructions.md
```

### 3. Configure Copilot Instructions

Copy this template into `.github/copilot-instructions.md`:

```markdown
# [Your Project Name] - Copilot Instructions

## Project Context

[Brief description of your project]

**Tech Stack:** [Your technologies]
**Timeline:** [Your timeline]

## AI Specialists Available

This project uses AI specialists defined in `ai-team-kit/specialists/`

When asked to act as a specialist, reference the appropriate file:

**Available Specialists:**
- **Product Manager**: `ai-team-kit/specialists/product-manager.md`
  - User needs analysis, prioritization, user stories
- **Design Critic**: `ai-team-kit/specialists/design-critic.md`
  - UX evaluation, concept assessment, design recommendations
- **Principal Engineer**: `ai-team-kit/specialists/principal-engineer.md`
  - Technical feasibility, architecture, effort estimation
- **User Researcher**: `ai-team-kit/specialists/user-researcher.md`
  - Research planning, usability testing, synthesis

## How to Use Specialists

In Copilot Chat, reference specialists explicitly:

```
"Act as the Product Manager defined in ai-team-kit/specialists/product-manager.md
and analyze Feature X for user value"
```

## Project Constraints

[Add your specific constraints:]
- Platform: [Your platform]
- Performance: [Your targets]
- Timeline: [Your deadlines]
- Design system: [Your guidelines]

## Key Documents

When referencing project context:
- Project brief: [path/to/brief.md]
- Technical specs: [path/to/specs.md]
- Design docs: [path/to/design.md]
```

### 4. Customize for Your Project

Replace placeholders with your actual project details.

### 5. Wait for Copilot to Index

After creating/editing `.github/copilot-instructions.md`:
- Wait ~1 minute for Copilot to cache it
- Reload VS Code if it doesn't seem to take effect

### 6. Test the Integration

In Copilot Chat, try:

```
"What AI specialists are available in this project?"
```

Or:

```
"Act as the Product Manager specialist and describe your capabilities"
```

## Usage Patterns

### Explicit File Reference (Required)

With Copilot, you must be explicit about file locations:

```
"Act as the Product Manager defined in ai-team-kit/specialists/product-manager.md
and prioritize these 5 features"
```

### Context Loading

Copilot won't auto-load files, so reference them:

```
"Read ai-team-kit/specialists/design-critic.md
Then read concepts/concept-02-decision-wizard.md
Evaluate the concept following the design critic's framework"
```

### Workflows (Manual Execution)

Copilot doesn't automate multi-step workflows, so break them down:

```
Step 1: "Act as Product Manager (ai-team-kit/specialists/product-manager.md)
and analyze user value of Feature X"

[Review output]

Step 2: "Now act as Design Critic (ai-team-kit/specialists/design-critic.md)
and evaluate UX quality"

[Review output]

Step 3: "Now act as Principal Engineer (ai-team-kit/specialists/principal-engineer.md)
and assess technical feasibility"
```

## Workarounds for Limitations

### Issue: Context Not Loading

**Workaround:** Upload specialist file to chat:
1. Click attachment button in Copilot Chat
2. Select `ai-team-kit/specialists/product-manager.md`
3. Then prompt: "Act as this specialist and [task]"

### Issue: Can't Execute Workflows

**Workaround:** Manual step-by-step:
1. Open workflow file: `ai-team-kit/workflows/concept-critique.md`
2. Read the steps
3. Execute each step manually in separate chat prompts

### Issue: Responses Too Generic

**Workaround:** Be very explicit:
```
"You are a Product Manager with the expertise defined in ai-team-kit/specialists/product-manager.md.
Consider these project constraints: [list them].
Read this document: [specific doc].
Now analyze Feature X and provide output in the format specified in the specialist file."
```

## Comparison: Copilot vs Cursor

### When to Use Copilot
✅ You're already using VS Code  
✅ Your team has Copilot licenses  
✅ You need code completion (Copilot's strength)  
✅ Simple specialist activations are enough  

### When Cursor Is Better
✅ Complex multi-specialist workflows  
✅ Automatic context loading  
✅ Larger context windows  
✅ More sophisticated AI interactions  

### Can You Use Both?
✅ **Yes!** The specialist files are tool-agnostic. Use:
- **Cursor** for planning, design critiques, complex workflows
- **Copilot** for coding with specialist context

## Best Practices for Copilot

### Do:
✅ Always reference file paths explicitly  
✅ Upload specialist files as attachments for complex tasks  
✅ Break workflows into manual steps  
✅ Keep prompts specific and detailed  
✅ Reference `.github/copilot-instructions.md` content  

### Don't:
❌ Expect automatic context loading  
❌ Try to run complex workflows in one prompt  
❌ Assume Copilot reads all project files  
❌ Forget to wait after updating instructions file  

## Example Prompts

### Good Copilot Prompt ✅
```
"I need you to act as the Product Manager specialist defined in
ai-team-kit/specialists/product-manager.md

Context: We're building WordPress tools for moving home decisions.
Timeline: 12 weeks. Platform: WordPress. Goal: Lead generation.

Task: Create 3 user stories for a lead capture form.

Use the user story format specified in the specialist file."
```

### Bad Copilot Prompt ❌
```
"Act as PM and write user stories"
```
(Too vague, no context, no file reference)

## Sharing with Team

If your team uses Copilot:

1. **Commit files to git:**
   - `.github/copilot-instructions.md`
   - `ai-team-kit/` directory

2. **Document the approach:**
   - Add note to project README
   - Link to this guide
   - Include example prompts

3. **Train the team:**
   - Show explicit file referencing
   - Share successful prompt patterns
   - Document workarounds

## Migrating from Cursor

If you're moving from Cursor to Copilot:

1. **Convert `.cursorrules`:**
   - Copy relevant content to `.github/copilot-instructions.md`
   - Simplify (Copilot has smaller context window)

2. **Adjust workflows:**
   - Break into manual steps
   - Document the process

3. **Update prompts:**
   - Add explicit file references
   - Be more verbose with context

## VS Code Extensions

Enhance Copilot Chat experience:
- **Copilot Chat**: Official extension (required)
- **File Navigator**: Easy file attachments
- **Markdown Preview**: View specialist files easily

## Troubleshooting

### Copilot Ignoring Instructions

1. Verify `.github/copilot-instructions.md` exists
2. Wait 1 minute after changes (Copilot caches)
3. Reload VS Code
4. Try more explicit prompts

### Can't Find Specialist Files

1. Be explicit: Use full path from project root
2. Upload file as attachment in chat
3. Copy/paste specialist content if needed

### Responses Not Following Format

1. Reference output format explicitly in prompt
2. Paste format example into chat
3. Ask: "Follow this format: [paste format]"

## Advanced Tips

### Create Snippets

Save common prompts as VS Code snippets:

```json
{
  "PM Analysis": {
    "prefix": "pm-analyze",
    "body": [
      "Act as Product Manager (ai-team-kit/specialists/product-manager.md)",
      "Context: [Project brief summary]",
      "Task: Analyze $1 for user value",
      "Format: Use the specialist's output format"
    ]
  }
}
```

### Use Keyboard Shortcuts

Set up shortcuts for:
- Opening specialist files
- Inserting file references
- Accessing Copilot Chat

### Combine with GitHub

If using GitHub Copilot Enterprise:
- Specialists work in github.com code chat too
- Same `.github/copilot-instructions.md` applies
- Great for PR reviews with specialist context

## Next Steps

1. ✅ Complete setup above
2. ✅ Test with explicit file reference
3. ✅ Try a multi-step workflow manually
4. ✅ Create snippets for common tasks
5. ✅ Share patterns with team

---

**Need Help?** Check main [SETUP_GUIDE.md](../SETUP_GUIDE.md) for more troubleshooting.

**Want Better Integration?** Consider trying [Cursor](cursor-setup.md) for more powerful specialist workflows.
