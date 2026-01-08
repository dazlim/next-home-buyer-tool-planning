# Next Home Buyer Tool - Concept Review

**Project**: Interactive tool for realestate.com.au/home-loans/next-home-buyer/
**Purpose**: Help consumers navigate moving home scenarios and connect with Mortgage Choice brokers
**Platform**: WordPress
**Status**: Concept Development Phase
**Date**: 2026-01-08

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Quick Comparison](#quick-comparison)
3. [Concept 01: Interactive Scenario Modeller](#concept-01)
4. [Concept 02: Smart Decision Tree Wizard](#concept-02)
5. [Concept 03: Visual Timeline Planner](#concept-03)
6. [Concept 04: Quick Path Finder](#concept-04)
7. [Recommendations](#recommendations)
8. [Next Steps](#next-steps)

---

<a name="executive-summary"></a>
## 📊 Executive Summary

We've developed 4 distinct concept directions for the Next Home Buyer tool. Each addresses the core user need of navigating moving home scenarios, but with different approaches to engagement, depth, and technical complexity.

### Key Insights from Site Analysis

**Brand Context:**
- realestate.com.au + Mortgage Choice partnership
- Target message: "See how your current home can help you find your next one"
- Design system: Teal/aqua color palette (#006875, #A7F0F4), Foundation grid
- Trust positioning: "Loan settled every 11 minutes", 35+ lenders, 30+ years experience

**User Journey:**
- Homepage → Segment selection (Next home buyers) → Tool experience → Broker consultation
- Multiple CTAs throughout: "Talk to a broker", "Find a mortgage broker", Phone: 132 732

**Success Factors:**
1. Must build trust before asking for contact info
2. Should demonstrate REA's data/market intel advantage
3. Need clear path to broker conversation
4. Mobile-first responsive design critical
5. Must integrate with WordPress + existing design system

---

<a name="quick-comparison"></a>
## 🎯 Quick Comparison

| Criteria | Concept 01:<br/>Scenario Modeller | Concept 02:<br/>Decision Wizard | Concept 03:<br/>Timeline Planner | Concept 04:<br/>Path Finder |
|----------|------------|------------|------------|------------|
| **User Time** | 10 minutes | 3 minutes | 5 minutes | 30 seconds |
| **Complexity** | High (comprehensive) | Medium (conversational) | High (interactive) | Low (rapid) |
| **Input Required** | Detailed financial data | 7-10 questions | Basic numbers | 3 questions only |
| **Differentiation** | ⭐⭐⭐⭐ Comprehensive scenarios | ⭐⭐⭐⭐ Personalized journey | ⭐⭐⭐⭐⭐ Unique visualization | ⭐⭐⭐ Speed to value |
| **Lead Quality** | ⭐⭐⭐⭐⭐ Highly qualified | ⭐⭐⭐⭐ Well qualified | ⭐⭐⭐⭐ Engaged users | ⭐⭐⭐ Entry-level |
| **Mobile UX** | ⭐⭐⭐ Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐ Challenging | ⭐⭐⭐⭐⭐ Excellent |
| **Technical Risk** | ⭐⭐⭐ Medium | ⭐⭐ Low | ⭐⭐⭐⭐⭐ High | ⭐ Very Low |
| **Build Effort** | 8-10 weeks | 4-6 weeks | 10-14 weeks | 2-3 weeks |
| **Best For** | Users wanting thorough analysis | Users preferring guided experience | Visual learners who want control | Top-of-funnel, quick guidance |

### Rating Scale
- ⭐ = Low/Poor
- ⭐⭐⭐ = Medium/Good
- ⭐⭐⭐⭐⭐ = High/Excellent

---

<a name="concept-01"></a>
## 💡 Concept 01: Interactive Scenario Modeller

**Type**: Multi-step interactive calculator
**Tagline**: "Model your moving scenarios with confidence"
**Time**: 10 minutes
**Created by**: Product Manager + Principal Engineer

### Core Concept

A guided, multi-step tool that walks users through their current situation and models 2-3 different moving scenarios with complete financial implications, timelines, and risk assessments.

### User Journey (5 Steps)

**Step 1: Current Situation**
- Current property value
- Outstanding mortgage
- Monthly payments
- Target property price
- Available savings
- Income stability

**Step 2: Your Goals**
- Timeline to move
- Must-haves in next property
- Location constraints
- Reason for moving

**Step 3: Scenario Generation**
System generates 3 scenarios:
- **Scenario A**: Sell First (Low risk, temporary accommodation needed)
- **Scenario B**: Buy First with Bridging (Medium risk, secure dream home)
- **Scenario C**: Conditional Purchase (Medium risk, coordinated timing)

**Step 4: Compare & Explore**
- Side-by-side financial breakdown
- Timeline visualization
- Risk assessment with explanations
- "What if" sliders for sensitivity analysis

**Step 5: Next Steps**
- Download PDF summary
- "Speak to a Mortgage Choice broker" (primary CTA)
- Property valuation link
- Borrowing capacity calculator

### Key Features

**Financial Transparency**
- All costs shown: bridging interest, conveyancing, agent fees
- Monthly/weekly breakdowns
- Green/amber/red risk indicators

**Personalization**
- Results adapt to user inputs
- Addresses stated concerns
- No generic advice

**Educational**
- Plain language explanations
- "Why this matters" tooltips
- Build confidence through information

**Trust Building**
- "Used by [X] homeowners this month"
- Average savings stats
- Client testimonials

### Technical Approach

**Architecture:**
- Frontend: React component embedded via WordPress shortcode
- Data Storage: Session storage (opt-in to save)
- Calculation Engine: JavaScript with documented assumptions
- WordPress: Custom plugin with admin panel

**Performance:**
- Lazy load (only when shortcode present)
- Mobile-first responsive
- Progress save/resume (localStorage)

### Success Metrics
- Completion rate (reach Step 5)
- Drop-off points
- Time to complete
- Broker lead conversion rate
- Lead quality score

### MVP vs Future

**MVP:**
- Steps 1-5 as described
- 3 fixed scenarios
- Basic PDF download
- Lead capture form

**Future:**
- Property price API integration
- Mortgage product recommendations
- Video explainers
- Chat bot support

### Strengths
✅ Comprehensive analysis builds confidence
✅ Demonstrates REA's data advantage
✅ High-quality leads (users invested time)
✅ Empowers users with information
✅ Differentiated from simple calculators

### Challenges
⚠️ 10-minute completion may limit reach
⚠️ Requires significant user input
⚠️ Complex to build and maintain
⚠️ Mobile experience needs careful design
⚠️ Calculation accuracy/legal review needed

### Recommendation Fit
**Best for**: Mid-to-bottom funnel users who are serious about moving and want comprehensive analysis before broker consultation.

---

<a name="concept-02"></a>
## 💡 Concept 02: Smart Decision Tree Wizard

**Type**: Conversational guided decision-making
**Tagline**: "Let's find the right way for you to move"
**Time**: 3 minutes
**Created by**: Lead Designer + Product Manager

### Core Concept

A conversational, wizard-style tool that asks smart questions one at a time and guides users down a decision tree to determine the optimal moving strategy. More personal, less overwhelming than calculators.

### User Experience Philosophy
- **Conversational**: Feels like chatting with a knowledgeable friend
- **Progressive disclosure**: One question at a time, no overwhelming forms
- **Smart branching**: Questions adapt based on previous answers
- **Visual feedback**: Progress bar, confirmations, micro-animations

### User Journey

**Welcome Screen**
> "Let's find the right way for you to move to your next home"
>
> We'll ask a few questions about your situation and goals.
> It takes about 3 minutes.

**Question Flow (7-10 questions, adaptive)**

Q1: What best describes your situation?
- I've found a property I want to buy
- I'm actively looking to buy
- I'm thinking about moving in the next 6 months
- I'm exploring my options

Q2: Have you owned property before?
- Yes, I currently own my home
- Yes, but I don't own currently
- No, this will be my first property

**[Branch: Current Homeowner Path]**

Q3: How much is your current home worth approximately?
- Slider: $300k - $3M or "I'm not sure"

Q4: How much do you still owe on your mortgage?
- Slider: $0 - current value or "I own it outright"

Q5: What's your timeline to move?
- Urgent (found the one!)
- Within 3 months
- 3-6 months
- 6-12 months
- Just exploring

Q6: What's your biggest concern about moving?
- Finding the right property
- Getting a good price for my current home
- Coordinating the timing
- Having enough deposit
- Managing two mortgages temporarily

Q7: Which matters most to you? (Rank these)
- Minimizing financial stress/costs
- Securing my ideal next home
- Moving quickly
- Avoiding temporary accommodation

**Results Screen**

```
┌─────────────────────────────────────────────────┐
│  Your Recommended Path: Buy First with Bridging │
└─────────────────────────────────────────────────┘

Why this works for you:
✓ You have [X]% equity available
✓ Your timeline is flexible enough to sell within 6 months
✓ You prioritized securing your ideal home
✓ You have income stability to manage bridging period

Here's what this looks like:
[Visual Timeline]
TODAY → Secure new property → Move in → Sell current → Bridge loan paid
       (2-4 weeks)          (4 weeks)  (8-20 weeks)

What you'll need:
• Bridging loan of approximately $[X]
• Monthly cost while bridging: $[Y]
• Buffer savings: $[Z] recommended

Your next steps:
1. Get your current property valued
2. Speak with a Mortgage Choice broker about bridging loan pre-approval
3. Understand your maximum budget for next property

[Speak to a Broker] [Email Me This Plan] [Start Over]
```

**Alternative Paths Shown**
- Expandable sections for "Sell First" and "Conditional Purchase"
- Explain why each wasn't recommended
- Allow user to explore alternatives

### Key Features

**Intelligent Branching**
- Question order adapts to previous answers
- Skip irrelevant questions
- Smart defaults based on typical scenarios

**Visual Design**
- Large, touch-friendly inputs
- Progress indicator
- Smooth transitions
- Illustrations/icons for each question
- Color-coded results

**Conversational Microcopy**
- Friendly, reassuring tone
- Acknowledge concerns
- Explain why we're asking each question
- Use "you" and "your" throughout

**Trust Elements**
- "Your information is private and not stored"
- "Based on [X] similar scenarios"
- Clear disclaimers

**Mobile-First**
- One question per screen on mobile
- Swipe to advance/go back
- Large tap targets
- Minimal typing

### Technical Approach

**Architecture:**
- Frontend: Vue.js or vanilla JS
- Decision Logic: JSON-based question tree (easily updatable)
- State Management: Client-side only (privacy-first)
- WordPress: Custom shortcode + admin panel

**Admin Features:**
- Visual decision tree editor
- Outcome templates editor
- A/B test different question flows
- Analytics dashboard (common paths, drop-offs)

### Success Metrics
- Completion rate (start to results)
- Average time to complete
- Most common paths taken
- Questions with highest drop-off
- CTA click rate on results screen

### MVP vs Future

**MVP:**
- 7-10 core questions
- 4-5 outcome paths
- Basic visual design
- Lead capture + email results

**Future:**
- Natural language input
- Save and resume via email link
- Video explanations
- AI-powered follow-up questions
- Broker matching

### Strengths
✅ Engaging, feels personalized
✅ Low cognitive load (one question at a time)
✅ Faster than Scenario Modeller (3 min vs 10 min)
✅ Excellent mobile experience
✅ Less intimidating than forms
✅ Matches "On your side" brand message

### Challenges
⚠️ Requires careful question design and testing
⚠️ Decision tree logic needs legal/compliance review
⚠️ Edge cases (complex situations) need handling
⚠️ May feel too simple for some users

### Recommendation Fit
**Best for**: Broad appeal across funnel. Conversational approach reduces friction while still qualifying leads effectively. Strong balance of engagement and simplicity.

---

<a name="concept-03"></a>
## 💡 Concept 03: Visual Timeline Planner

**Type**: Visual planning and simulation tool
**Tagline**: "See your moving journey, adjust as you explore"
**Time**: 5 minutes
**Created by**: Lead Designer + Engineering Manager

### Core Concept

An interactive visual timeline that helps users see and manipulate their moving journey. Users can drag events, adjust timings, and instantly see the financial and practical implications of different approaches.

Think: Visual project planner meets financial modeller.

### User Experience Philosophy
- **Concrete over abstract**: Show the actual timeline, not just describe it
- **Manipulable**: Users learn by playing with the timeline
- **Immediate feedback**: Every change updates costs/risks in real-time
- **Compare side-by-side**: See multiple scenarios simultaneously

### User Journey

**Step 1: Quick Profile**
Minimal input upfront (3 fields):
- Property value (estimate)
- Mortgage remaining
- Target purchase price

**Step 2: Interactive Timeline View**

Three scenarios displayed simultaneously (tabs or horizontal scroll):

```
╔═══════════════════════════════════════════╗
║  SCENARIO A: Sell First ▼                 ║
╠═══════════════════════════════════════════╣
║                                           ║
║  TODAY ●━━●━━●━━●━━●━━● MOVED IN        ║
║       List Sold Temp Search Buy Move      ║
║                                           ║
║  Week: 0   6    8    12    14   18        ║
║  Cash: $50k $450k $430k $430k $200k $200k ║
║                                           ║
║  ⚠️  Temp accommodation: $8k-15k          ║
║  ✅  Clear budget: $230k deposit          ║
║                                           ║
║  Total: $23k | 18 weeks | Risk: Low       ║
╚═══════════════════════════════════════════╝
```

**Step 3: Manipulate & Explore**

Interactive elements:
1. **Drag Timeline Events** - Move "Sold" milestone, recalculates costs
2. **Adjust Assumptions** - Sliders for sale time, search time, costs
3. **What-If Scenarios** - Toggle scenarios like "Property sells slower"
4. **Compare View** - Side-by-side comparison table

**Step 4: Drill Down (Optional)**
- Detailed cost breakdown
- Week-by-week cash flow
- Risk mitigation strategies
- Task checklist

**Step 5: Lock In & Get Help**
- Save your timeline
- Get personalized action plan
- Speak with Mortgage Choice broker

### Key Features

**Visual Intelligence**
- Color-coded timeline (green/amber/red)
- Smooth animations when adjusting
- Clear icons for each milestone
- Progress indicators

**Financial Transparency**
- Real-time cost calculator
- Hover/tap for breakdowns
- Cumulative costs as timeline progresses

**Risk Assessment**
- Visual risk indicators (⚠️ icons)
- Risk score for each scenario
- Explanations and mitigation suggestions

**Educational Layer**
- "Learn More" tooltips
- "Why does this matter?" explanations
- Common mistakes highlighted
- Expert tips from brokers

### Technical Approach

**Architecture:**
- Frontend: React/Vue.js for interactive timeline
- Visualization: D3.js or custom SVG
- State Management: Redux/Vuex for complex state
- Calculation Engine: TypeScript for type safety
- WordPress: Custom plugin with REST API

**Performance:**
- Lazy load timeline component
- Debounce drag events
- Memoize expensive calculations
- Bundle size budget: <150KB gzipped

**Technical Challenges:**
1. Complex state management
2. Mobile performance (SVG manipulation)
3. Timeline constraints validation
4. WordPress compatibility

### Success Metrics
- Time spent interacting with timeline
- Number of scenario comparisons
- Timeline manipulation frequency
- Completion rate
- Lead conversion rate

### MVP vs Future

**MVP:**
- 3 predefined scenarios
- Basic timeline visualization
- Adjustable time sliders
- Cost calculations
- Comparison table

**Future:**
- Save and share timelines
- Collaborative mode (with partner)
- Print-friendly reports
- AI-powered optimization
- Broker can annotate timeline

### Strengths
✅ Unique in market - no competitors doing this
✅ Visual learning - easier to understand
✅ Hands-on exploration - highly engaging
✅ Immediate feedback - learn by doing
✅ Concrete planning tool - actionable
✅ Showcases innovation and sophistication

### Challenges
⚠️ Highest technical complexity
⚠️ Mobile adaptation challenging (SVG performance)
⚠️ Complex state management required
⚠️ Users might create unrealistic timelines
⚠️ Longest build time (10-14 weeks)
⚠️ WordPress integration more complex

### Recommendation Fit
**Best for**: Mid-funnel users who want control and visual clarity. Most differentiated option but highest technical risk. Consider as Phase 2 after simpler tool proves demand.

---

<a name="concept-04"></a>
## 💡 Concept 04: Quick Path Finder

**Type**: Rapid recommendation engine
**Tagline**: "Find your path in 30 seconds"
**Time**: 30 seconds
**Created by**: Product Manager + UX Designer

### Core Concept

A super-fast, minimal-input tool that gives users a quick directional recommendation in under 30 seconds. Designed for users who want quick guidance without commitment. Lower barrier to entry, broader appeal.

### User Experience Philosophy
- **Speed over depth**: Get value in 30 seconds
- **Low commitment**: Minimal personal info required
- **Clear direction**: One primary recommendation
- **Gateway drug**: Hook users, invite deeper exploration

### User Journey

**Step 1: Single-Screen Input**

```
┌────────────────────────────────────────┐
│  🏠 What's Your Best Path to Move Home? │
│                                        │
│  Answer 3 quick questions:             │
│                                        │
│  1. Do you currently own your home?    │
│     ○ Yes    ○ No                      │
│                                        │
│  2. Have you found your next property? │
│     ○ Yes, I've found it               │
│     ○ I'm actively looking             │
│     ○ Just starting to explore         │
│                                        │
│  3. What's your biggest concern?       │
│     ○ Having enough deposit            │
│     ○ Coordinating the timing          │
│     ○ Not finding the right property   │
│     ○ Managing the costs               │
│                                        │
│  [Get My Recommendation]               │
│                                        │
│  ⏱️ Takes 30 seconds                   │
└────────────────────────────────────────┘
```

**Step 2: Instant Recommendation**

```
┌────────────────────────────────────────┐
│  ✨ Your Recommended Path:              │
│  Buy First with Bridging               │
│                                        │
│  Why this works for you:               │
│  • You've found your next home         │
│  • This approach secures it            │
│  • Coordinating handled by bridging    │
│                                        │
│  What is bridging?                     │
│  A short-term loan that lets you buy   │
│  first and sell your current home      │
│  after, so you don't lose your dream   │
│  property.                             │
│                                        │
│  Typical cost: $2,500-4,000/month      │
│  Typical duration: 3-6 months          │
│                                        │
│  Next Steps:                           │
│  1. Get property valued                │
│  2. Get pre-approved for bridging      │
│  3. Make your offer with confidence    │
│                                        │
│  🎯 [Speak to a Broker - Free]         │
│                                        │
│  Want more detail?                     │
│  [See All Options] [Calculate Costs]   │
└────────────────────────────────────────┘
```

**Step 3: Progressive Engagement (Optional)**

If user clicks "See All Options", show:
- Primary recommendation (detailed)
- 2-3 alternative paths (brief)
- Links to deeper tools

**Step 4: Deep Dive Options**

From results page:
- "Calculate exact costs" → Scenario Modeller (Concept 01)
- "Plan my timeline" → Timeline Planner (Concept 03)
- "Get personalized advice" → Decision Wizard (Concept 02)
- "Speak to broker" → Lead capture

### Key Features

**Extreme Simplicity**
- 3 questions only
- No numbers required
- Single screen (no multi-step flow)
- Results in <30 seconds

**Smart Defaults**
- Pattern matching recommendations
- Decision tree logic behind scenes
- Personalized based on minimal input

**Clear Hierarchy**
- ONE primary recommendation
- Alternatives available but not pushy
- Clear next steps

**Progressive Disclosure**
- Start simple, offer deeper tools if wanted
- Gateway to more complex tools
- No dead ends

**Mobile-Optimized**
- Large buttons
- Minimal scrolling
- Fast loading
- No complex interactions

### Technical Approach

**Architecture:**
- Frontend: Vanilla JavaScript (no framework needed)
- Logic: Simple decision matrix (if-then rules)
- State: No state management needed
- WordPress: Shortcode + minimal CSS/JS

**Implementation:**
```javascript
const decisionMatrix = {
  "yes|yes|deposit": "buy_first_bridging",
  "yes|yes|timing": "buy_first_bridging",
  "yes|looking|deposit": "sell_first",
  // etc...
}
```

### Success Metrics
- Completion rate (start to recommendation)
- CTA click rate (speak to broker)
- Deep-dive rate (explore other tools)
- Time to complete (<30 seconds)

### MVP vs Future

**MVP:**
- 3 questions, single screen
- 5-6 recommendation paths
- Simple display
- Lead capture CTA

**Future:**
- Illustrated cards instead of radio buttons
- Animated transitions
- Video explanations
- "People like you chose..." social proof
- Integration with other tools

### Strengths
✅ Lowest barrier to entry (30 seconds)
✅ Minimal user input required
✅ Fast value delivery
✅ Excellent mobile experience
✅ Easiest to build (2-3 weeks)
✅ Gateway to deeper tools
✅ High completion rate expected
✅ Top-of-funnel lead capture

### Challenges
⚠️ May feel too simple/generic
⚠️ Lower lead quality (less qualification)
⚠️ Limited personalization with 3 questions
⚠️ May not build enough trust for broker handoff
⚠️ Recommendations need careful calibration

### Recommendation Fit
**Best for**: Entry point on main /next-home-buyer/ page. Captures top-of-funnel users, introduces them to value proposition, funnels to deeper tools or broker.

---

<a name="recommendations"></a>
## 🎯 Recommendations

### Strategy: Two-Tool Approach

Based on site analysis and concept evaluation, we recommend a **phased approach with two complementary tools**:

### Phase 1: Quick Entry + Mid-Depth (Recommended)

**Option A: Concept 04 + Concept 02**
- **Entry**: Quick Path Finder (30 sec) on main /next-home-buyer/ page
- **Deep**: Decision Wizard (3 min) for users wanting more detail
- **Build**: 6-9 weeks total
- **Risk**: Low-Medium

**Benefits:**
- Broad appeal (fast + thorough options)
- Progressive engagement path
- Manageable build timeline
- Good mobile experience on both
- Complimentary user experiences

### Phase 2: Advanced Tool (Future)

**Option B: Add Concept 01 or 03**
- **When**: After Phase 1 validates demand
- **Which**: Scenario Modeller (comprehensive) OR Timeline Planner (unique)
- **Build**: Additional 8-14 weeks

### Why Not Build All Four?

1. **Resource constraints**: Better to perfect 1-2 tools than build 4 mediocre ones
2. **User confusion**: Too many options = decision paralysis
3. **Maintenance burden**: Each tool needs ongoing updates
4. **Learn and iterate**: Data from Phase 1 informs Phase 2 design

### Recommendation Matrix

| User Need | Tool to Use |
|-----------|-------------|
| "I just want quick direction" | **Concept 04**: Quick Path Finder |
| "I want to understand my options" | **Concept 02**: Decision Wizard |
| "I need comprehensive analysis" | **Concept 01**: Scenario Modeller |
| "I want to plan the timeline" | **Concept 03**: Timeline Planner |

### Why Concept 02 (Decision Wizard) as Primary?

1. ✅ **Best balance**: Not too simple, not too complex
2. ✅ **Broad appeal**: Works for various user sophistication levels
3. ✅ **Engagement**: Conversational = friendly, matches "On your side" brand
4. ✅ **Mobile**: Excellent mobile experience (critical)
5. ✅ **Manageable build**: 4-6 weeks, medium technical complexity
6. ✅ **Lead quality**: Good qualification through adaptive questions
7. ✅ **Scalable**: Can add more paths/questions over time

### Why Concept 04 (Quick Path Finder) as Entry?

1. ✅ **Top of funnel**: Catches users not ready for 3-10 minute commitment
2. ✅ **Fastest build**: 2-3 weeks, can launch quickly
3. ✅ **Gateway**: Funnels users to Decision Wizard or Broker
4. ✅ **Low risk**: Simple to build and maintain
5. ✅ **A/B testable**: Easy to test variations

### Integration Strategy

```
realestate.com.au/home-loans/next-home-buyer/
    │
    ├─ Quick Path Finder (30 sec)
    │   │
    │   ├─→ "Want more detail?" → Decision Wizard
    │   └─→ "Ready to talk?" → Speak to Broker
    │
    └─ Decision Wizard (3 min)
        │
        ├─→ "Download my plan" → PDF
        └─→ "Speak to a broker" → Lead capture
```

---

<a name="next-steps"></a>
## ✅ Next Steps

### Immediate Actions (This Week)

1. **Stakeholder Review**
   - Review all 4 concepts
   - Discuss two-tool approach recommendation
   - Select Phase 1 tools to develop

2. **User Validation** (if possible)
   - Quick user interviews (5-7 people)
   - Show concepts, gather reactions
   - Test which approach resonates most

3. **Technical Discovery**
   - Confirm WordPress environment details
   - CRM integration requirements
   - Analytics implementation plan

4. **Design Refinement**
   - Designer to critique selected concepts
   - Create wireframes for top 2
   - Define visual design approach

### Phase 1 Development (6-9 weeks)

**Weeks 1-2: Discovery & Planning**
- Detailed requirements
- Technical architecture
- Content strategy
- Success metrics definition

**Weeks 3-6: Development**
- Build Quick Path Finder (if selected)
- Build Decision Wizard
- WordPress integration
- CRM connection

**Weeks 7-8: Testing & Refinement**
- QA testing
- User acceptance testing
- Mobile testing
- Performance optimization

**Week 9: Launch**
- Soft launch (limited traffic)
- Monitor metrics
- Gather feedback
- Iterate

### Decision Points

**By End of Week:**
- [ ] Which concept(s) to develop?
- [ ] One tool or two-tool approach?
- [ ] Phase 1 vs build all immediately?

**By End of Month:**
- [ ] Approved wireframes
- [ ] Technical architecture signed off
- [ ] Content approved
- [ ] Development kickoff

---

## 📞 Questions & Feedback

**Have feedback on these concepts?**
- Drop comments on this page
- Use the feedback template in project repo
- Schedule concept review meeting

**Open Questions:**
1. Do we have data on typical bridging loan costs/terms?
2. What CRM system needs integration?
3. Any legal/compliance review requirements?
4. What analytics platform is used?
5. Timeline pressure - any hard launch date?

---

## 📁 Resources

**Project Repository**: `~/next-home-buyer-tool-planning/`

**Documents:**
- Project Brief: `/PROJECT_BRIEF.md`
- Workflow Guide: `/WORKFLOW.md`
- Technical Constraints: `/technical-specs/wordpress-constraints.md`
- Site Analysis: `/research/existing-site-analysis.md`

**Full Concept Documents:**
- Concept 01: `/concepts/concept-01-interactive-scenario-modeller.md`
- Concept 02: `/concepts/concept-02-decision-tree-wizard.md`
- Concept 03: `/concepts/concept-03-visual-timeline-planner.md`
- Concept 04: `/concepts/concept-04-quick-path-finder.md`

---

**Last Updated**: 2026-01-08
**Status**: Awaiting stakeholder feedback
