# Project Workflow & Iteration Process

## Folder Structure
```
next-home-buyer-tool-planning/
├── PROJECT_BRIEF.md          # This document - overall project context
├── WORKFLOW.md               # You are here - how to work with the team
├── concepts/                 # Design concepts (multiple approaches)
├── feedback/                 # Drop feedback files here for iteration
├── research/                 # User research, competitor analysis, insights
├── technical-specs/          # WordPress integration specs, API docs
└── design-critiques/         # Structured critiques of each concept
```

## How to Work With This System

### 1. Concept Development Process
Each specialist creates concepts in `/concepts/` folder:
- `concept-01-[name].md` - First concept direction
- `concept-02-[name].md` - Alternative approach
- `concept-03-[name].md` - Third option, etc.

Each concept document should include:
- User journey/flow
- Key features
- Value proposition
- Technical approach
- Wireframe descriptions or ASCII diagrams

### 2. Feedback Loop
**To provide feedback:**
1. Drop a file in `/feedback/` folder with timestamp: `YYYY-MM-DD-feedback-source.md`
2. Use the template provided in `/feedback/_TEMPLATE.md`
3. Reference specific concepts by name
4. Be specific: what works, what doesn't, why

**Processing feedback:**
- Team reviews new feedback files
- Updates concepts or creates new iterations
- Moves processed feedback to `/feedback/archive/`

### 3. Design Critique Process
For each concept, create a critique file in `/design-critiques/`:
- `critique-concept-01.md`
- Focus on: usability, clarity, engagement, feasibility
- Rate each concept on decision framework criteria

### 4. Iteration Cycles
**Cycle 1: Diverge** (Week 1)
- Generate 3-5 diverse concepts
- Explore different approaches
- Don't constrain creativity

**Cycle 2: Critique** (Week 1-2)
- Structured critique of each concept
- Identify strengths and weaknesses
- Gather stakeholder feedback

**Cycle 3: Converge** (Week 2)
- Combine best elements
- Refine top 2 concepts
- Create detailed specifications

**Cycle 4: Validate** (Week 3)
- User testing (if possible)
- Technical validation
- Final concept selection

## Working with AI Specialists

You can engage specialists by describing what you need:
- "Act as product manager and analyze user needs"
- "Act as designer and create concept wireframes"
- "Act as engineer and assess WordPress feasibility"
- "Act as design critic and evaluate all concepts"

## Quick Commands

**Generate new concept:**
"Create a new concept for [specific approach]"

**Critique existing concepts:**
"Review all concepts and provide structured critique"

**Process feedback:**
"I've added feedback in /feedback/, please incorporate into concepts"

**Create technical spec:**
"Define WordPress technical requirements for [concept-name]"

## Next Steps
1. Complete initial research phase
2. Generate 3-5 diverse concepts
3. Run first critique cycle
4. Iterate based on feedback
