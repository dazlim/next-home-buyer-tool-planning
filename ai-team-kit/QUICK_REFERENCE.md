# AI Team Kit - Quick Reference

Fast reference for common operations.

## Specialist Activation

### Basic Pattern
```
"Act as the [ROLE] specialist (ai-team-kit/specialists/[FILE].md) and [TASK]"
```

### Examples

**Product Manager:**
```
"Act as the Product Manager specialist and analyze Feature X for user value"
"As PM specialist, prioritize these 5 features by business impact"
"Act as Product Manager and create user stories for this workflow"
```

**Design Critic:**
```
"Act as the Design Critic specialist and evaluate this concept"
"As Design Critic, compare Concept A vs Concept B"
"Act as Design Critic and identify usability issues in this flow"
```

**Principal Engineer:**
```
"Act as the Principal Engineer specialist and assess technical feasibility"
"As Principal Engineer, estimate effort for this feature"
"Act as Principal Engineer and identify technical risks"
```

**User Researcher:**
```
"Act as the User Researcher specialist and create a research plan"
"As User Researcher, analyze these interview findings"
"Act as User Researcher and design a usability test"
```

## Workflow Activation

### Concept Critique
```
"Execute the concept-critique workflow on [Concept Name]"
```

Runs: PM analysis → Design evaluation → Technical assessment → Synthesis

### Technical Review
```
"Execute the technical-review workflow for [Feature Name]"
```

Runs: Feasibility → Effort estimation → Risk analysis → Recommendation

## Common Tasks

### Feature Evaluation
```
"Act as Product Manager and Design Critic together. 
Evaluate [Feature] for user value and UX quality"
```

### Technical Assessment
```
"Act as Principal Engineer.
Assess feasibility of [Feature] given our WordPress constraints"
```

### Concept Comparison
```
"Act as Design Critic.
Compare concepts A, B, and C across these criteria: [list]"
```

### User Story Creation
```
"Act as Product Manager.
Create user stories with acceptance criteria for [Feature]"
```

### Research Planning
```
"Act as User Researcher.
Design a research plan to validate [Hypothesis]"
```

## Specialist Capabilities

| Specialist | Key Capabilities |
|-----------|------------------|
| **Product Manager** | User needs analysis, feature prioritization, user stories, success metrics, business value assessment |
| **Design Critic** | UX evaluation, concept comparison, usability assessment, design recommendations |
| **Principal Engineer** | Technical feasibility, architecture design, effort estimation, risk identification |
| **User Researcher** | Research planning, interview guides, usability testing, insight synthesis |

## Output Formats

### Product Manager
- User stories (As a... I want... So that...)
- MoSCoW prioritization
- Success metrics definitions
- Feature comparison matrices

### Design Critic
- Structured critiques with ratings
- Strength/weakness analyses
- Comparative evaluations
- UX recommendations

### Principal Engineer
- Technical feasibility assessments
- Architecture diagrams (descriptions)
- Effort estimates (T-shirt sizing or hours)
- Risk matrices

### User Researcher
- Research plans
- Interview guides
- Usability test protocols
- Research syntheses

## Tool-Specific Activation

### In Cursor
```
"Act as [ROLE] specialist"
```
Cursor auto-loads context from `.cursorrules`

### In Copilot
```
"Act as [ROLE] defined in ai-team-kit/specialists/[FILE].md"
```
Must be explicit about file path

### In Claude.ai
```
"Act as [ROLE] (see uploaded [FILE].md)"
```
Upload specialist file first

## Tips & Tricks

### Get Better Outputs
1. Be specific about what you want
2. Reference your project docs explicitly
3. Ask for specific output format
4. Provide examples of good outputs

### Combine Specialists
```
"I need perspectives from Product Manager and Principal Engineer.
Evaluate [Feature] for business value AND technical feasibility"
```

### Iterate on Outputs
```
"That analysis was good. Now go deeper on the risk assessment"
"Refine that user story to include edge cases"
```

### Save Time
- Use workflows for multi-step processes
- Create project-specific prompt templates
- Document common prompts for your team

## Troubleshooting

### Output Too Generic
❌ "Analyze this feature"  
✅ "Act as PM specialist, considering our PROJECT_BRIEF.md, analyze Feature X for user value"

### Specialist Not Following Format
❌ Vague activation  
✅ "Act as PM specialist and create user stories in the format specified in your specialist file"

### Wrong Expertise Area
❌ Asking PM for technical details  
✅ Match specialist to task (PM = business, Engineer = technical, etc.)

## Cheat Sheet

```
Quick Specialist Reference:
- Need business perspective? → Product Manager
- Need design feedback? → Design Critic
- Need technical assessment? → Principal Engineer
- Need research plan? → User Researcher

Quick Workflow Reference:
- Need full concept evaluation? → concept-critique
- Need technical feasibility? → technical-review
```

## File Locations

```
ai-team-kit/
├── specialists/
│   ├── product-manager.md
│   ├── design-critic.md
│   ├── principal-engineer.md
│   └── user-researcher.md
├── workflows/
│   ├── concept-critique.md
│   └── technical-review.md
├── prompts/
│   └── [templates]
└── integrations/
    ├── cursor-setup.md
    ├── copilot-setup.md
    └── claude-setup.md
```

---

**Remember:** Specialists are tools to help you think better. Use them to get different perspectives, maintain consistency, and produce professional outputs.
