# Cursor Integration Guide

Complete setup instructions for using AI Team Kit with Cursor IDE.

## Prerequisites

- Cursor IDE installed
- Project folder open in Cursor
- AI Team Kit copied to project root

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

### 2. Create `.cursorrules` File

In your project root, create `.cursorrules`:

```bash
touch .cursorrules
```

### 3. Configure `.cursorrules`

Copy this template into your `.cursorrules` file:

```markdown
# [Your Project Name] - AI Assistant Context

## Project Overview
[Brief description of your project]

**Tech Stack:** [Your technologies]
**Timeline:** [Your timeline]
**Status:** [Current phase]

## Key Project Documents

- [Link to your project brief or main docs]
- [Link to technical specifications]
- [Link to design docs]

## AI Specialists Available

This project uses the AI Team Kit with structured specialist roles.

**Available in `ai-team-kit/specialists/`:**
- `product-manager.md` - User needs, prioritization, business value
- `design-critic.md` - UX evaluation, concept assessment
- `principal-engineer.md` - Technical feasibility, architecture
- `user-researcher.md` - Research planning, insights

**Available workflows in `ai-team-kit/workflows/`:**
- `concept-critique.md` - Full evaluation (PM + Design + Engineering)
- `technical-review.md` - Feasibility and effort assessment

## When Asked to Act as Specialist

1. **Read the specialist's file**: `ai-team-kit/specialists/[role].md`
2. **Read required context**: [Your key docs]
3. **Follow their output formats**: Specified in each specialist file
4. **Reference project constraints**: [Your specific constraints]
5. **Save deliverables**: To appropriate project folders

Example activation:
```
"Act as the Product Manager specialist and analyze Feature X"
"Act as Design Critic and evaluate Concept 02"
"Execute the concept-critique workflow on this feature"
```

## Project-Specific Context

[Add your project-specific details here:]
- Target audience
- Key constraints
- Success metrics
- Design system details
- Technical limitations

## Output Preferences

[Specify how you want outputs formatted]
- Documentation style
- Code conventions
- File organization preferences
```

### 4. Customize for Your Project

Replace the placeholder sections with your actual project details:

1. **Project Overview**: Your project description
2. **Key Documents**: Links to your actual docs
3. **Project-Specific Context**: Your constraints, audience, goals
4. **Output Preferences**: Your team's conventions

### 5. Test the Integration

Open Cursor chat and try:

```
"Act as the Product Manager specialist and describe your capabilities"
```

You should see the specialist reference the file and respond according to its role definition.

## Usage Patterns

### Simple Specialist Activation

```
"Act as the Product Manager specialist and [task]"
"As Design Critic, evaluate [thing]"
"Act as Principal Engineer and assess [feature]"
```

Cursor will automatically:
1. Find the specialist file
2. Load the context
3. Apply the role's expertise
4. Follow output formats

### Workflow Execution

```
"Execute the concept-critique workflow on [concept name]"
```

Cursor will:
1. Find the workflow file
2. Run through each step
3. Engage multiple specialists
4. Synthesize results

### Context-Aware Requests

```
"Act as Product Manager, considering our project brief,
and prioritize these 5 features"
```

Cursor will:
1. Load PM specialist
2. Reference PROJECT_BRIEF.md
3. Apply project constraints
4. Provide prioritized list

## Advanced Usage

### Combining Specialists

```
"I need input from Product Manager and Design Critic.
Evaluate Feature X for both business value and UX quality."
```

### Iterating on Outputs

```
"That analysis was good. Now act as Principal Engineer
and assess the technical feasibility of the top recommendation."
```

### Saving Outputs

```
"Act as Design Critic and evaluate Concept 02.
Save the output to design-critiques/critique-concept-02.md"
```

## Troubleshooting

### Problem: Cursor Isn't Following `.cursorrules`

**Solutions:**
1. Verify `.cursorrules` is in project root (not a subfolder)
2. Reload Cursor window: Cmd/Ctrl + Shift + P → "Reload Window"
3. Check file has no extension (not `.cursorrules.txt` or `.cursorrules.md`)
4. Verify file isn't empty

### Problem: Specialist Not Responding Correctly

**Solutions:**
1. Be more explicit: "Read ai-team-kit/specialists/product-manager.md and act as that role"
2. Check specialist file exists and isn't corrupted
3. Try: "What specialist roles are available?" to verify context loading

### Problem: Context Not Loading

**Solutions:**
1. Reference files explicitly: "Considering PROJECT_BRIEF.md, analyze..."
2. Check linked files exist at paths specified
3. Verify relative paths are correct from project root

### Problem: Outputs Are Too Generic

**Solutions:**
1. Add more project-specific context to `.cursorrules`
2. Reference specific docs in your prompt
3. Update specialist files with domain-specific examples
4. Be more specific in your requests

## Best Practices

### Do:
✅ Reference specialists explicitly when starting a task  
✅ Save important outputs to project files  
✅ Update `.cursorrules` as project evolves  
✅ Add project-specific examples to specialist files  
✅ Use workflows for complex multi-step tasks  

### Don't:
❌ Assume context is loaded automatically (be explicit)  
❌ Put sensitive data in `.cursorrules` (it's version controlled)  
❌ Modify specialist files for one-off tasks (use project context instead)  
❌ Forget to reload after changing `.cursorrules`  

## Performance Tips

- **Keep `.cursorrules` concise**: <2000 words ideal
- **Use relative links**: So it works across machines
- **Update regularly**: As project evolves, update context
- **Test periodically**: Ensure specialists still work correctly

## Example `.cursorrules` for Reference

See the `.cursorrules` file in the next-home-buyer-tool-planning project for a complete real-world example.

## Updating Specialists

If you need to customize a specialist:

1. **Don't modify** the ai-team-kit version (keep it portable)
2. **Instead**, add project-specific guidance in `.cursorrules`:

```markdown
## Project-Specific Specialist Guidance

When acting as Product Manager:
- Always consider our lead generation goals
- Reference our success metrics (50+ leads/week)
- Account for WordPress constraints

When acting as Design Critic:
- Use our design system colors (#006875, etc.)
- Mobile-first evaluation is critical
- Accessibility (WCAG 2.1 AA) is required
```

## Sharing with Team

If your team uses Cursor:

1. **Commit `.cursorrules`** to git (it's not sensitive)
2. **Keep ai-team-kit/ in repo** (everyone uses same specialists)
3. **Document any customizations** in project README
4. **Train team** on activation patterns

## Next Steps

1. ✅ Complete setup above
2. ✅ Test with one specialist
3. ✅ Try a workflow
4. ✅ Customize `.cursorrules` for your project
5. ✅ Share with team if applicable

---

**Need Help?** Check main [SETUP_GUIDE.md](../SETUP_GUIDE.md) for troubleshooting and FAQs.
