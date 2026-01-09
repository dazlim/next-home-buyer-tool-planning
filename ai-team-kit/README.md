# AI Team Kit - Portable Specialist System

A self-contained, tool-agnostic AI specialist system that can be deployed to any project and works with multiple AI tools (Cursor, Copilot, Claude, ChatGPT).

## What is This?

This kit provides a structured approach to working with AI assistants by defining specialized "roles" that bring consistent expertise to your projects. Instead of generic AI assistance, you get specialists with defined expertise, context requirements, and output formats.

## Quick Start

### For This Project (Cursor)
Already set up! Just use:
```
"Act as the Product Manager specialist (ai-team-kit/specialists/product-manager.md)"
```

### For New Projects

1. **Copy the kit:**
   ```bash
   cp -r ai-team-kit/ /path/to/new-project/
   ```

2. **Choose your tool:**
   - Cursor: See `integrations/cursor-setup.md`
   - Copilot: See `integrations/copilot-setup.md`
   - Claude.ai: See `integrations/claude-setup.md`

3. **Customize context:**
   - Update tool-specific config with your project context
   - Keep specialists unchanged (they're reusable)

4. **Start using:**
   - Reference specialists in your prompts
   - Run workflows for complex tasks
   - Use prompt templates for quick tasks

## What's Inside

### Specialists (`specialists/`)
Pre-defined expert roles with consistent expertise:
- **Product Manager**: User needs, prioritization, business value
- **Design Critic**: UX evaluation, design assessment
- **Principal Engineer**: Technical feasibility, architecture
- **User Researcher**: Research planning, synthesis (customizable)

Each specialist includes:
- Role definition and expertise
- Context requirements
- Output formats
- Activation examples

### Workflows (`workflows/`)
Multi-step processes combining specialists:
- **Concept Critique**: Full evaluation (PM + Design + Engineering)
- **Technical Review**: Feasibility and effort assessment

### Integrations (`integrations/`)
Tool-specific setup guides:
- Cursor (`.cursorrules` setup)
- GitHub Copilot (`.github/copilot-instructions.md`)
- Claude.ai (Projects setup)

### Prompts (`prompts/`)
Quick-use templates for common tasks

## Why Use This?

### Consistency
- Same expertise across all projects
- Predictable output formats
- Repeatable processes

### Portability
- Tool-agnostic specialist definitions
- Copy to any project in minutes
- Works with multiple AI tools

### Quality
- Built on community-validated patterns
- Structured approach to AI assistance
- Professional-grade outputs

### Efficiency
- Pre-defined workflows save time
- No need to re-explain context every time
- Quick activation with simple commands

## How It Works

### Tool-Agnostic Core
The specialists are pure markdown files with no tool-specific syntax. They work everywhere.

### Tool-Specific Integration Layer
Each tool has its own way of activating specialists:
- **Cursor**: `.cursorrules` auto-loads context
- **Copilot**: `.github/copilot-instructions.md` provides hints
- **Claude.ai**: Manual file upload or Projects feature

### Project Context Injection
Your project-specific details (goals, constraints, tech stack) are added via the integration layer, keeping specialists reusable.

## Usage Examples

### Simple Specialist Activation
```
"Act as the Product Manager specialist (ai-team-kit/specialists/product-manager.md) 
and analyze whether Feature X meets our user needs"
```

### Run a Workflow
```
"Execute the concept-critique workflow (ai-team-kit/workflows/concept-critique.md) 
on Design Concept 02"
```

### Use a Prompt Template
```
"Use the quick-critique template (ai-team-kit/prompts/quick-critique.md) 
to evaluate this feature"
```

## Customization

### For Your Domain
Keep the structure, customize the content:
- Add domain-specific constraints to specialists
- Create domain-specific workflows
- Add industry-standard output formats

### For Your Company
Add company standards and processes:
- Company-specific research methodologies
- Internal documentation formats
- Compliance requirements

### For Your Project
Project context goes in integration layer, not in the kit:
- Tech stack details
- Project goals and constraints
- Team structure

## Deployment Guide

See `SETUP_GUIDE.md` for detailed deployment instructions for different scenarios and tools.

## Support

### Troubleshooting
- Check `SETUP_GUIDE.md` for common issues
- Verify tool-specific integration is correct
- Ensure specialists are being referenced correctly

### Extending
- Add new specialists using existing ones as templates
- Create new workflows by combining specialists
- Share improvements back to the kit

## Version

v1.0 - Initial portable kit
- 4 core specialists
- 2 standard workflows
- 3 tool integrations
- Full deployment documentation

## License

Adapt and use freely for your projects.
