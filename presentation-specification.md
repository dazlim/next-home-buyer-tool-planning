# Next Home Buyer Tool - Presentation Specification

## Design System & Brand Colors

**Primary Colors:**
- Teal Primary: `#006875`
- Teal Light: `#A7F0F4`
- Coral CTA: `#E4002B`
- Navy: `#1A2940`

**Typography:**
- Headings: Large, bold, Navy (#1A2940)
- Body: 16-18px, Dark grey
- Emphasis: Coral (#E4002B) for CTAs and highlights

**Spacing:** 8px grid system

---

## Slide Deck Structure (15 slides)

### SLIDE 1: Title Slide
**Background:** Gradient from Teal Primary (#006875) to Navy (#1A2940)
**Content:**
- Title: "Next Home Buyer Tool"
- Subtitle: "Helping Australians Navigate Their Next Property Move"
- Footer: "realestate.com.au × Mortgage Choice | Phase 1 Implementation"
- Visual: Abstract house icon or line illustration in Teal Light (#A7F0F4)

---

### SLIDE 2: The Challenge
**Background:** White with Teal Light accent bar on left
**Title:** "The Problem We're Solving"
**Content:**
- 🏠 Homeowners are uncertain: Sell first or buy first?
- 💰 Bridging loans are confusing and intimidating
- ⏰ Fear of timing coordination and financial stress
- 🤔 Need guidance before committing to broker conversations

**Visual:** Simple illustration of confused person looking at two paths (split road)
**Color scheme:** Navy text on white, Teal accents

---

### SLIDE 3: Target Audience
**Background:** White
**Title:** "Who We're Building For"
**Content (4 cards layout):**

**Card 1:** 
- Icon: 🏠
- "Current Homeowners"
- Looking to upgrade or downsize

**Card 2:**
- Icon: 🔍
- "Active Searchers"
- Already viewing properties

**Card 3:**
- Icon: 💭
- "Early Explorers"
- Just starting to consider moving

**Card 4:**
- Icon: 🤷
- "The Uncertain"
- Need to understand their options

**Design:** 4 cards with Teal Light background, Navy text, subtle shadows

---

### SLIDE 4: Our Solution - Two Tools
**Background:** White with split layout
**Title:** "Progressive Engagement Strategy"

**Left Side (Teal Light background):**
**QUICK PATH FINDER**
- ⚡ 30 seconds, 3 questions
- 🎯 Fast directional guidance
- 📱 Mobile-first experience
- 🚪 Low-barrier entry point

**Right Side (Coral tint background):**
**DECISION WIZARD**
- 🧭 3 minutes, conversational
- 🎓 Deeper personalization
- 💡 Smart branching logic
- 📊 Detailed recommendations

**Visual:** Arrow from left to right showing progressive engagement
**Bottom:** "Light Touch → Deeper Engagement → Broker Conversation"

---

### SLIDE 5: Quick Path Finder - Overview
**Background:** Teal Light (#A7F0F4) gradient to white
**Title:** "Quick Path Finder: 30-Second Guidance"

**Content:**
**The Concept:**
"Get a fast recommendation without overwhelming questions or calculations"

**3 Questions Only:**
1. 🏠 Do you currently own your home?
2. 🔍 Have you found your next property?
3. 💭 What's your biggest concern?

**Value Proposition:**
- No commitment required
- No personal financial details
- Instant recommendation
- Gateway to deeper tools

**Visual:** Mockup of mobile interface showing the 3-question interface
**Design:** Clean, minimal UI mockup with large touch targets

---

### SLIDE 6: Quick Path Finder - User Interface
**Background:** White
**Title:** "Quick Path Finder Interface"

**Visual:** Full-screen mockup of the tool interface showing:
```
┌─────────────────────────────────────────┐
│  🏠 What's Your Best Path to Move Home? │
│                                         │
│     Answer 3 quick questions:           │
│                                         │
│ 1. Do you currently own your home?      │
│    ○ Yes    ○ No                        │
│                                         │
│ 2. Have you found your next property?   │
│    ○ Yes, I've found it                 │
│    ○ I'm actively looking               │
│    ○ Just starting to explore           │
│                                         │
│ 3. What's your biggest concern?         │
│    ○ Having enough deposit              │
│    ○ Coordinating the timing            │
│    ○ Not finding the right property     │
│    ○ Managing the costs                 │
│                                         │
│     [Get My Recommendation]             │
│     ⏱️ Takes 30 seconds                │
└─────────────────────────────────────────┘
```

**Design Notes:**
- Large, clean typography
- Teal accents on selected options
- Coral CTA button
- Mobile-optimized layout

---

### SLIDE 7: Quick Path Finder - Results
**Background:** White
**Title:** "Instant, Actionable Recommendations"

**Visual:** Mockup of results screen showing:
```
┌─────────────────────────────────────────┐
│ ✨ Your Recommended Path:               │
│    Buy First with Bridging              │
│                                         │
│ Why this works for you:                 │
│ • You've found your next home           │
│ • Secures it while you sell             │
│ • Handles timing coordination           │
│                                         │
│ What is bridging?                       │
│ A short-term loan that lets you buy     │
│ first and sell your current home after  │
│                                         │
│ Typical cost: $2,500-4,000/month        │
│ Typical duration: 3-6 months            │
│                                         │
│ 🎯 [Speak to a Broker - Free]          │
│                                         │
│ [See All Options] [Calculate Costs]     │
└─────────────────────────────────────────┘
```

**Annotations:**
- Clear hierarchy: Recommendation → Why → What → Next steps
- Multiple CTAs for different engagement levels
- Progressive disclosure pattern

---

### SLIDE 8: Decision Wizard - Overview
**Background:** Navy (#1A2940) with Teal Light accents
**Title (in white):** "Decision Wizard: Deep Engagement"

**Content (white text):**
**The Concept:**
"A conversational journey that guides users through a smart decision tree"

**Key Features:**
- 🗣️ Conversational tone (feels like chatting with a friend)
- 🎯 Adaptive branching (questions change based on answers)
- 📊 7-10 questions, ~3 minutes
- 🎨 Visual progress tracking
- ✨ Personalized recommendations with reasoning

**Visual:** Illustration of branching tree or flowchart in Teal Light
**Bottom:** "For users ready to explore their situation in depth"

---

### SLIDE 9: Decision Wizard - Question Flow
**Background:** White with Teal accent header
**Title:** "Smart, Adaptive Questions"

**Visual:** Flowchart showing question branching

```
Q1: What describes your situation?
    ↓
Q2: Have you owned before?
    ↓
    ├─→ Current Homeowner Path
    │   ↓
    │   Q3: Home value?
    │   Q4: Mortgage remaining?
    │   Q5: Timeline?
    │   Q6: Biggest concern?
    │   Q7: Priorities (ranked)
    │
    └─→ First Home Buyer Path
        ↓
        [Different questions]
```

**Design:**
- Flowchart in Teal Primary lines
- Question boxes in Teal Light
- Decision nodes in Navy
- Clean, professional diagram

---

### SLIDE 10: Decision Wizard - User Interface
**Background:** White
**Title:** "Conversational Experience"

**Visual:** Three mockup screens side-by-side showing progression:

**Screen 1: Welcome**
```
┌─────────────────────────────┐
│ Let's find the right way    │
│ for you to move home        │
│                             │
│ We'll ask a few questions   │
│ about your situation.       │
│ Takes about 3 minutes.      │
│                             │
│ [Start] [See an example]    │
└─────────────────────────────┘
```

**Screen 2: Question**
```
┌─────────────────────────────┐
│ Progress: ▓▓▓▓▓░░░ 5/7      │
│                             │
│ What's your timeline        │
│ to move?                    │
│                             │
│ ○ Urgent (found the one!)   │
│ ○ Within 3 months           │
│ ○ 3-6 months                │
│ ○ 6-12 months               │
│ ○ Just exploring            │
│                             │
│ [← Back]        [Next →]    │
└─────────────────────────────┘
```

**Screen 3: Results**
```
┌─────────────────────────────┐
│ ✨ Your Personalized Plan   │
│                             │
│ Buy First with Bridging     │
│                             │
│ [Detailed recommendation]   │
│ [Timeline visualization]    │
│ [Cost breakdown]            │
│                             │
│ [Speak to a Broker]         │
└─────────────────────────────┘
```

**Design:** Clean mobile interfaces with consistent styling

---

### SLIDE 11: Product Management Perspective
**Background:** White with Coral accent bar on top
**Title:** "Product Strategy & Value"

**Content (2-column layout):**

**Left Column: User Value**
- 🎯 Reduces anxiety and uncertainty
- 💡 Educational before transactional
- ⚡ Appropriate depth for readiness level
- 🤝 Builds trust through transparency
- 📈 Progressive engagement funnel

**Right Column: Business Value**
- 📊 50+ qualified leads per week (target)
- ⭐ >3.5/5 lead quality rating
- 🎯 >40% tool-to-appointment conversion
- 📱 Higher mobile engagement
- 🔄 Lower bounce rates vs calculators

**Bottom Section:**
**Competitive Advantage:**
"More engaging than calculators, less intimidating than broker calls, scenario-specific vs generic tools"

**Visual:** Simple bar charts showing projected metrics
**Design:** Navy headings, Teal data visualization elements

---

### SLIDE 12: Design Excellence
**Background:** Teal Light gradient to white
**Title:** "User Experience Principles"

**Content (4 principles in card format):**

**Card 1: Mobile-First**
- Icon: 📱
- Touch-optimized interfaces
- <3s page load on mobile
- Large tap targets (48px+)
- Minimal scrolling

**Card 2: Accessibility**
- Icon: ♿
- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader friendly
- High contrast modes

**Card 3: Progressive**
- Icon: 🎯
- Start simple, add complexity
- No dead ends
- Multiple engagement levels
- Respect user time

**Card 4: Trust**
- Icon: 🛡️
- Privacy-first (no data stored)
- Transparent reasoning
- Clear disclaimers
- Social proof elements

**Visual:** 4 cards with icons, Teal Light backgrounds, Navy text

---

### SLIDE 13: Technical Architecture
**Background:** White with Navy accent
**Title:** "WordPress Implementation"

**Content:**

**Platform:**
- WordPress (realestate.com.au existing infrastructure)
- Custom shortcodes for easy embedding
- Minimal dependencies, fast loading
- Mobile-responsive by default

**Quick Path Finder Tech:**
- Vanilla JavaScript (~200 lines)
- Simple decision matrix logic
- Client-side only (privacy-first)
- Single-page experience

**Decision Wizard Tech:**
- Vue.js or vanilla JS decision engine
- JSON-based question tree (easily editable)
- Client-side state management
- Modular plugin architecture

**Integration:**
- Mortgage Choice CRM connection
- Analytics tracking (Google Analytics + custom)
- Email delivery system
- WordPress admin dashboard

**Visual:** Simple architecture diagram showing WordPress → Plugin → User Interface → CRM

---

### SLIDE 14: Success Metrics & Timeline
**Background:** White
**Title:** "Phase 1: 12-Week Implementation"

**Content (2 sections):**

**Success Metrics:**

**Engagement Goals:**
- Tool Start Rate: >60%
- Completion Rate: >55% (Quick Path), >45% (Wizard)
- CTA Click Rate: >30%

**Business Goals:**
- Lead Generation: 50+ qualified leads/week
- Lead Quality: >3.5/5 broker rating
- Tool-to-Appointment: >40%

**12-Week Timeline:**

```
Week 1-2:   Setup & Requirements
Week 3-5:   Quick Path Finder Development
Week 6-8:   Decision Wizard Development
Week 9-10:  Integration & Testing
Week 11:    UAT & Refinement
Week 12:    Launch & Monitoring
```

**Visual:** Timeline bar with milestones marked
**Design:** Teal progress bar, Navy milestone markers

---

### SLIDE 15: Next Steps & Call to Action
**Background:** Gradient from Teal Primary to Navy
**Title (white text):** "Ready to Transform the Home Moving Experience"

**Content (white text, large and clear):**

**Immediate Next Steps:**
1. ✅ Approve Phase 1 scope
2. 🚀 Kickoff development sprint
3. 📋 Finalize content and decision logic
4. 🎨 Complete visual design system
5. 🔧 Set up WordPress environments

**Contact:**
- Project Lead: [Name]
- Timeline: 12 weeks to launch
- Budget: [TBD]

**Bottom CTA:**
Large button in Coral (#E4002B):
"Let's Build This Together"

**Visual:** Inspirational image of happy homeowners or abstract moving/home imagery

---

## Visual Asset Requirements

### Illustrations Needed:
1. **Confused homeowner** (Slide 2) - Simple line art, Teal/Navy colors
2. **Split path/decision fork** (Slide 2) - Abstract, minimal
3. **Persona icons** (Slide 3) - 4 simple icons (house, magnifying glass, thought bubble, question mark)
4. **Progressive engagement arrow** (Slide 4) - Simple arrow graphic
5. **Mobile interface mockups** (Slides 5-7, 10) - Clean, modern UI designs
6. **Flowchart/decision tree** (Slide 9) - Professional diagram
7. **Architecture diagram** (Slide 13) - Simple tech stack visualization
8. **Timeline graphic** (Slide 14) - Clean gantt-style bar
9. **Success/celebration imagery** (Slide 15) - Aspirational

### UI Mockup Specifications:
- **Device frames:** Modern smartphone frame (iPhone/Android generic)
- **Screen designs:** Clean, minimal, following design system
- **Colors:** Use exact brand colors from design system
- **Typography:** San-serif, clean, modern (Helvetica/Inter/similar)
- **Buttons:** Rounded corners (8px), Coral for primary actions
- **Spacing:** Consistent 8px grid throughout

---

## Design Principles

### Visual Consistency:
- Use design system colors throughout
- Maintain 8px spacing grid
- Consistent typography hierarchy
- Professional but approachable aesthetic

### Slide Layout Principles:
- Clear hierarchy (title → content → visual → CTA)
- Generous white space
- Maximum 3 main points per slide
- Consistent header/footer treatment
- Slides should work in both presentation and handout formats

### Accessibility in Presentation:
- High contrast text (Navy on white, white on Navy/Teal)
- Minimum 24pt font for body text
- No color-only differentiation
- Alt text for all visuals (in speaker notes)

---

## Speaker Notes Template

Each slide should include:
1. **Key talking points** (3-5 bullets)
2. **Transition to next slide** (smooth flow)
3. **Potential questions to address**
4. **Time allocation** (total presentation: 15-20 minutes)

---

## Deliverable Formats

**Primary:** Canva presentation (editable)
**Exports needed:**
- PDF (for distribution)
- PowerPoint (for compatibility)
- PNG images (individual slides for documentation)

---

## Next Steps for Generation

1. ✅ Set up Canva MCP server in Cursor
2. 🎨 Generate presentation using this specification
3. 🖼️ Create/source visual assets
4. ✏️ Review and refine each slide
5. 📝 Add speaker notes
6. 📤 Export in required formats
