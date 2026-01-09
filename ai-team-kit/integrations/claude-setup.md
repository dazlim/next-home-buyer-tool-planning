# Claude.ai Integration Guide

Setup instructions for using AI Team Kit with Claude.ai (web interface).

## Prerequisites

- Claude.ai account (Free, Pro, or Team)
- AI Team Kit files downloaded locally

## Two Approaches

### Approach 1: Projects Feature (Recommended)
**Best for:** Ongoing work, multiple conversations, team collaboration  
**Requires:** Claude Pro or Team plan  
**Setup time:** 10 minutes  

### Approach 2: Manual Upload
**Best for:** Quick one-off tasks, Free tier users  
**Requires:** Any Claude account  
**Setup time:** 2 minutes per conversation  

---

## Approach 1: Using Projects (Recommended)

### What Are Projects?

Claude Projects allow you to:
- Upload files once, use across many chats
- Set custom instructions for the project
- Maintain context across conversations
- Share with team members

### Setup Steps

#### 1. Create a New Project

1. Go to Claude.ai
2. Click "Projects" in sidebar
3. Click "New Project"
4. Name it: "[Your Project Name]"

#### 2. Upload Specialist Files

Click "Add content" and upload these files:

```
From ai-team-kit/specialists/:
- product-manager.md
- design-critic.md
- principal-engineer.md
- user-researcher.md

From ai-team-kit/workflows/ (optional):
- concept-critique.md
- technical-review.md
```

**Note:** Project knowledge is limited to ~200k tokens. Upload only what you'll use.

#### 3. Upload Project Context

Also upload your project-specific files:

```
- Your project brief
- Technical specifications
- Design documents
- Key concept files
```

#### 4. Set Custom Instructions

In Project Settings → Custom Instructions, add:

```markdown
# Project Context

[Your project description]

## AI Specialists Available

This project uses AI specialist roles. You have access to:

- **Product Manager** (product-manager.md)
- **Design Critic** (design-critic.md)
- **Principal Engineer** (principal-engineer.md)
- **User Researcher** (user-researcher.md)

When I ask you to "act as [ROLE] specialist":
1. Read that role's .md file from Project Knowledge
2. Follow their role definition and expertise areas
3. Use their specified output formats
4. Consider project constraints
5. Reference other uploaded docs as needed

## Project Constraints

[Your specific constraints, timeline, tech stack, etc.]

## Output Preferences

[How you want responses formatted]
```

#### 5. Start Using

In any conversation within this Project:

```
"Act as the Product Manager specialist and analyze Feature X"
```

Claude will:
- Load product-manager.md from Project Knowledge
- Apply the role's expertise
- Follow the output formats
- Reference other project docs

### Benefits of Projects

✅ Upload files once, use everywhere  
✅ Persistent context across chats  
✅ Share with team members  
✅ Custom instructions apply automatically  
✅ Organized workspace  

### Limitations

⚠️ 200k token limit on Project Knowledge  
⚠️ Requires Pro or Team plan  
⚠️ Can't update files easily (must re-upload)  

---

## Approach 2: Manual Upload

### When to Use

- You have Claude Free tier
- Quick one-off task
- Don't want to set up Project
- Testing specialists before committing

### Steps for Each Conversation

#### 1. Start New Chat

Go to Claude.ai and start a new conversation

#### 2. Upload Specialist File

Click the attachment button (📎) and upload the specific specialist file you need:

```
For this task, I need: ai-team-kit/specialists/product-manager.md
```

#### 3. Upload Project Context (Optional)

Also upload relevant project docs if needed:

```
- project-brief.md
- technical-specs.md
- concept-to-evaluate.md
```

#### 4. Give Explicit Instructions

```
"I've uploaded the Product Manager specialist file (product-manager.md).

Please act as this specialist to analyze Feature X.

Project Context:
- We're building [description]
- Platform: [platform]
- Timeline: [timeline]
- Constraints: [constraints]

Task: [Specific task]

Please follow the output format specified in the specialist file."
```

### Benefits of Manual Upload

✅ Works on Free tier  
✅ Complete control over context  
✅ Fresh start each time  
✅ No setup required  

### Limitations

⚠️ Must upload files every conversation  
⚠️ No persistent context  
⚠️ More verbose prompts needed  
⚠️ Can't easily share with team  

---

## Usage Patterns

### Simple Specialist Activation

**With Project:**
```
"Act as the Product Manager specialist and evaluate Feature X"
```

**Without Project (manual upload):**
```
"I've uploaded product-manager.md. Act as this specialist and evaluate Feature X.
Context: [brief project context]"
```

### Workflow Execution

**With Project:**
```
"Execute the concept-critique workflow (concept-critique.md) on Concept 02"
```

**Without Project:**
```
"I've uploaded concept-critique.md workflow.
Please execute it step-by-step on Concept 02.
I'll provide additional specialist files as needed."
```

### Multi-Specialist Consultation

**With Project:**
```
"I need input from Product Manager and Design Critic.
Evaluate Feature X for business value AND UX quality."
```

**Without Project:**
```
[Upload product-manager.md and design-critic.md]
"Using both specialists uploaded, evaluate Feature X from both perspectives."
```

## Advanced Features

### Artifacts (Claude Pro+)

Claude can create artifacts (documents, code, etc.):

```
"Act as Product Manager specialist and create user stories.
Generate the output as an artifact I can edit."
```

You'll get an editable document in the sidebar.

### Code Analysis

Upload code files along with specialists:

```
[Upload principal-engineer.md + your-code.php]
"Act as Principal Engineer and review this WordPress code for security issues."
```

### Iterative Refinement

Claude maintains conversation context:

```
First prompt: "Act as Design Critic and evaluate Concept 02"
[Review output]
Second prompt: "Now provide specific recommendations for the mobile experience"
Third prompt: "Focus your critique on the lead capture form specifically"
```

## Best Practices

### Do:
✅ Use Projects for ongoing work (Pro+ users)  
✅ Keep custom instructions concise  
✅ Upload only relevant files (token limit)  
✅ Reference specialists by name clearly  
✅ Provide project context in prompts  

### Don't:
❌ Upload huge files (stay under limits)  
❌ Upload sensitive data  
❌ Expect context to persist without Projects  
❌ Forget to specify output format  

## Comparison: Claude.ai vs Cursor

| Feature | Cursor | Claude.ai (Project) | Claude.ai (Manual) |
|---------|--------|-------------------|-------------------|
| Context loading | Automatic | Set up once | Upload each time |
| File references | Auto | Upload once | Upload each time |
| Multi-specialist | Easy | Good | Manageable |
| Team sharing | Via Git | Built-in | Manual |
| Cost | IDE license | $20/month | Free tier works |
| Best for | Development | Planning | One-off tasks |

## Sharing with Team

### With Projects (Team Plan)

1. Create shared Project
2. Upload specialists and docs
3. Invite team members
4. Everyone uses same context

### Without Projects

1. Share specialist files via Git/Drive
2. Share example prompts
3. Team uploads manually as needed

## Example Prompts

### Good Claude Prompt ✅

```
Act as the Product Manager specialist (product-manager.md in Project Knowledge).

Project Context:
- Building WordPress tools for moving home decisions
- Timeline: 12-week Phase 1
- Platform: WordPress with performance <2s
- Goal: 50+ qualified leads per week

Task: Create user stories for lead capture form, following the format in your specialist file.

Include acceptance criteria and success metrics.
```

### Bad Claude Prompt ❌

```
"Write user stories for a form"
```
(No specialist reference, no context, no format guidance)

## Troubleshooting

### Claude Not Following Specialist Role

**Solutions:**
1. Verify file is uploaded (check Project Knowledge or chat)
2. Be explicit: "Read the product-manager.md file and act as that role"
3. Reference specific sections: "Follow the output format in the specialist file"

### Can't Find Project Knowledge

**For Pro/Team:**
- Verify you're in the correct Project
- Check Project Knowledge tab to see uploaded files
- Try re-uploading if file missing

**For Free:**
- You must upload manually each conversation

### Output Doesn't Match Format

**Solutions:**
1. Reference format explicitly: "Use the format specified in the specialist file under 'Output Formats'"
2. Paste example format: "Format like this: [paste example]"
3. Ask for correction: "Please reformat following the specialist's template"

## Mobile Usage

Claude mobile app supports:
- Starting conversations
- Uploading files (limited)
- Accessing Projects (Pro+)

**Best practice:** Use desktop for setup, mobile for follow-ups.

## API Integration

If you have Claude API access, you can:
- Automate specialist activation
- Build custom tooling
- Integrate into your workflow

See Claude API docs for details.

## Cost Considerations

### Free Tier
- Manual upload approach works
- Some usage limits
- Good for trying specialists

### Pro ($20/month)
- Projects feature (recommended)
- More usage
- Artifacts and advanced features

### Team ($30/user/month)
- Shared Projects
- Team collaboration
- Higher limits

## Next Steps

1. ✅ Choose your approach (Projects vs Manual)
2. ✅ Set up according to steps above
3. ✅ Test with one specialist
4. ✅ Try a workflow
5. ✅ Share with team if applicable

---

**Need Help?** Check main [SETUP_GUIDE.md](../SETUP_GUIDE.md) for more info.

**Want Better Integration?** Consider [Cursor](cursor-setup.md) for IDE-integrated specialist workflows.
