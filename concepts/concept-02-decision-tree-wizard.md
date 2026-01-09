# Concept 02: Smart Decision Tree Wizard

**Created by**: Lead Designer + Product Manager
**Date**: 2026-01-08
**Type**: Conversational guided decision-making

---

## Core Concept
A conversational, wizard-style tool that asks smart questions and guides users down a decision tree to determine the optimal moving strategy. More personal, less overwhelming than calculators.

## User Experience Philosophy
- **Conversational**: Feels like chatting with a knowledgeable friend
- **Progressive disclosure**: One question at a time, no overwhelming forms
- **Smart branching**: Questions adapt based on previous answers
- **Visual feedback**: Progress bar, visual confirmations, micro-animations

## User Journey

### Welcome Screen
```
"Let's find the right way for you to move to your next home"

We'll ask a few questions about your situation and goals.
It takes about 3 minutes.

[Start] [See an example]
```

### Question Flow (Adaptive)

**Q1: What best describes your situation?**
□ I've found a property I want to buy
□ I'm actively looking to buy
□ I'm thinking about moving in the next 6 months
□ I'm exploring my options

**Q2: Have you owned property before?**
○ Yes, I currently own my home
○ Yes, but I don't own currently
○ No, this will be my first property

**[Branch A: Current Homeowner Path]**

**Q3: How much is your current home worth approximately?**
[Slider: $300k - $3M] or [I'm not sure - get estimate]

**Q4: How much do you still owe on your mortgage?**
[Slider: $0 - current value] or [I own it outright]

**Q5: What's your timeline to move?**
○ Urgent (found the one!)
○ Within 3 months
○ 3-6 months
○ 6-12 months
○ Just exploring

**Q6: What's your biggest concern about moving?**
□ Finding the right property
□ Getting a good price for my current home
□ Coordinating the timing
□ Having enough deposit for the next one
□ Managing two mortgages temporarily
□ Something else [text input]

**Q7: Which matters most to you?**
(Rank these 3)
- Minimizing financial stress/costs
- Securing my ideal next home
- Moving quickly
- Avoiding temporary accommodation

### Results Screen

Based on your answers, the decision tree arrives at a recommendation:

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
TODAY ──→ Secure new property ──→ Move in ──→ Sell current ──→ Bridge loan paid
         (2-4 weeks)           (4 weeks)   (8-20 weeks)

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

### Alternative Paths Shown
```
"We also considered these options for you:

[Expandable] Sell First
  Pros: No bridging costs, clear budget
  Cons: May need temporary accommodation, time pressure
  Why we didn't recommend: You prioritized securing your ideal home

[Expandable] Conditional Purchase
  Pros: Coordinated timing, no bridging
  Cons: Harder in competitive markets
  Why we didn't recommend: Your timeline suggests you may have found property already
```

## Key Features

### Intelligent Branching
- Question order adapts to previous answers
- Skip irrelevant questions (e.g., if "just exploring," don't ask about specific property)
- Smart defaults based on typical scenarios

### Visual Design
- Large, touch-friendly inputs
- Progress indicator (e.g., "Question 3 of 7")
- Smooth transitions between questions
- Illustrations/icons for each question topic
- Color-coded results (not just text)

### Conversational Microcopy
- Friendly, reassuring tone
- Acknowledge user concerns ("We get it, coordinating timing is tricky!")
- Explain why we're asking each question
- Use "you" and "your" throughout

### Trust Elements
- "Your information is private and not stored" message
- "Based on [X] similar scenarios" social proof
- Clear disclaimers (e.g., "estimates only, broker will provide accurate figures")

### Mobile-First
- One question per screen on mobile
- Swipe to advance/go back
- Large tap targets
- Minimal typing (sliders, radio buttons, checkboxes)

## Technical Approach (WordPress)

### Architecture
- **Frontend**: Vue.js or vanilla JS decision tree engine
- **Decision Logic**: JSON-based question tree (easily updatable)
- **State Management**: Client-side only (privacy-first)
- **WordPress Plugin**: Custom shortcode + admin panel

### Decision Tree Structure (JSON)
```json
{
  "questions": [
    {
      "id": "q1",
      "text": "What best describes your situation?",
      "type": "radio",
      "options": [
        {"value": "found", "label": "I've found a property I want to buy", "next": "q2"},
        {"value": "looking", "label": "I'm actively looking", "next": "q2"},
        ...
      ]
    }
  ],
  "outcomes": [
    {
      "id": "buy_first_bridging",
      "title": "Buy First with Bridging",
      "conditions": {
        "q1": ["found", "looking"],
        "equity": ">40%",
        "priority": "secure_home"
      },
      "content": {...}
    }
  ]
}
```

### Plugin Structure
```
wp-content/plugins/mc-decision-wizard/
├── assets/
│   ├── js/
│   │   ├── wizard.js           # Main wizard logic
│   │   ├── decision-engine.js  # Process tree and determine outcome
│   │   └── analytics.js        # Track user path
│   ├── css/wizard.css
│   └── images/                 # Icons and illustrations
├── includes/
│   ├── shortcode.php           # [mc_decision_wizard]
│   ├── admin-panel.php         # Edit decision tree, view analytics
│   ├── lead-capture.php
│   └── email-results.php
├── decision-tree.json          # Editable question tree
└── mc-decision-wizard.php
```

### WordPress Admin Features
- Visual decision tree editor (drag-and-drop questions)
- Outcome templates editor
- A/B test different question flows
- Analytics dashboard (common paths, drop-offs)
- Content management (edit copy without code changes)

## User Experience Details

### Question Types
- Radio buttons (single choice)
- Checkboxes (multiple choice)
- Sliders (ranges)
- Ranking (drag to order)
- Short text (minimal use)

### Micro-interactions
- Checkmark animation on answer selection
- Progress bar fills smoothly
- Gentle vibration on mobile when advancing
- "Thinking..." animation before results (1-2 seconds)
- Confetti or success animation on completion

### Error Handling
- Can't proceed without answering required questions
- "Go back" always available
- "Start over" option at any point
- Auto-save progress (30 seconds idle → prompt to resume)

## Success Metrics
- Completion rate (start to results)
- Average time to complete
- Most common paths taken
- Questions with highest drop-off
- CTA click rate on results screen
- Lead quality from wizard vs other sources

## MVP vs Future

### MVP
- 7-10 core questions
- 4-5 outcome paths
- Basic visual design
- Lead capture + email results
- Mobile responsive

### Future Enhancements
- Natural language input ("Tell us about your situation...")
- Save and resume via email link
- Share results with partner (collaborative decision)
- Video explanations for each outcome
- AI-powered follow-up questions
- Broker matching based on specialist needs

## Differentiation
- More engaging than static calculators
- Less intimidating than forms
- Feels personalized (even though it's automated)
- Faster than scenario modeller (3 min vs 10 min)
- Lower cognitive load (one question at a time)

## Design Considerations

### Personality/Tone
- Friendly but professional
- Empowering not overwhelming
- Honest about complexity
- Non-judgmental about any situation

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader friendly
- High contrast mode
- Clear focus states

### Brand Alignment
- Match realestate.com.au visual style
- Mortgage Choice branding on results
- Consistent with existing page design

## Insights from Move Modeller Analysis (Jan 2026)

### Critical Learnings from Live Testing

**Move Modeller Deep Dive:**
- **5-step wizard**: Current Property → New Property → Timeline → Options → Next Actions
- **Requires**: Property addresses, loan balances, savings, extra borrowing
- **Shows**: Real property valuations (AVM), confidence levels, cost ranges
- **Output**: Detailed scenario comparison with side-by-side costs
- **Time**: 5-10 minutes
- **User**: Ready buyers (high commitment)

**Our Positioning:**
- **3-4 steps** (not 5+)
- **3 minutes** (not 10)
- **Medium depth** (between Quick Path and Move Modeller)
- **Optional property details** (work with or without)
- **User**: Serious considerers (medium commitment)

### Features We MUST Add

**1. Equity Calculator (Like Move Modeller Step 1)**

Add new question early in flow:

```
Q3a: About how much is your current home worth?
[Slider: $300k - $3M] or [Not sure - we'll estimate]

Q3b: How much do you still owe on your mortgage?
[Slider: $0 - property value] or [I own it outright]

→ Calculate and display:
┌──────────────────────────────────────┐
│ ✓ Your available equity: ~$360,000   │
│                                      │
│ This could help you buy up to:      │
│ ~$900,000 - $1.2M (with bridging)    │
└──────────────────────────────────────┘
```

**Why critical:**
- Move Modeller starts with this for a reason
- Users need to know buying power
- Validates bridging is feasible
- Builds confidence in recommendations

**2. Scenario Comparison (Like Move Modeller Step 4)**

Update results screen to show side-by-side:

```
┌─────────────────────────────────────────────────────────────┐
│              Your Three Options Compared                    │
├──────────────────┬──────────────────┬──────────────────────┤
│  SELL FIRST      │  BUY FIRST       │  CONDITIONAL         │
│                  │  (Bridging)      │  PURCHASE            │
├──────────────────┼──────────────────┼──────────────────────┤
│ ✓ No bridging    │ ✓ Secure dream   │ ✓ Coordinated        │
│   costs          │   home first     │   timing             │
│ ✓ Clear budget   │ ✓ No temporary   │ ✓ No bridging        │
│                  │   housing        │   costs              │
│ ✗ Time pressure  │ ✗ Bridging costs │ ✗ Harder in hot      │
│ ✗ May need temp  │ ✗ Requires equity│   markets            │
│   housing        │                  │                      │
├──────────────────┼──────────────────┼──────────────────────┤
│ Timeline:        │ Timeline:        │ Timeline:            │
│ 12-20 weeks      │ 8-16 weeks       │ 12-24 weeks          │
│                  │                  │                      │
│ Costs:           │ Costs:           │ Costs:               │
│ $8-15K           │ $15-25K          │ $8-15K               │
│ (moving, agent)  │ (bridging + std) │ (standard only)      │
│                  │                  │                      │
│ Risk Level:      │ Risk Level:      │ Risk Level:          │
│ ⚠ Medium         │ ⚠⚠ Medium-High   │ ⚠ Medium             │
├──────────────────┼──────────────────┼──────────────────────┤
│ [Learn More]     │ [Learn More] ⭐  │ [Learn More]         │
└──────────────────┴──────────────────┴──────────────────────┘

⭐ RECOMMENDED based on your situation
```

**Why critical:**
- Move Modeller's core value is scenario comparison
- Users need to see trade-offs visually
- Side-by-side enables informed decisions
- Justifies 3-minute time investment

**3. Timeline Visualization (Like Move Modeller)**

For each scenario, show visual timeline:

```
BUY FIRST WITH BRIDGING TIMELINE:
═════════════════════════════════════════════════════

TODAY ──→ Pre-approve ──→ Buy new ──→ Move in ──→ Sell current ──→ Pay off bridge
         (2-4 weeks)    (4 weeks)   (2 weeks)   (8-20 weeks)

Cost per month: $3,500
Total bridging period: ~4 months
Total bridging cost: ~$14,000
```

**Why critical:**
- Time is a major anxiety point
- Visual timeline reduces overwhelm
- Shows realistic expectations
- Matches Move Modeller pattern

**4. Cost Transparency (Like Move Modeller)**

Show detailed cost breakdown:

```
💰 ESTIMATED COSTS - BUY FIRST WITH BRIDGING

Bridging Finance:
• Monthly cost: $2,500-4,000
• Duration: 3-6 months
• Total: $10,000-16,000

Standard Buying Costs:
• Stamp duty: ~$25,000 (varies by state)
• Legal fees: ~$1,500-3,000
• Moving costs: ~$2,000-5,000

Your Current Property Sale:
• Agent fees: ~$15,000-20,000
• Marketing: ~$3,000-5,000

TOTAL MOVING COST: ~$55,000-70,000

⚠ These are estimates. Your broker will calculate exact costs.
```

**Why critical:**
- Move Modeller shows ranges, not single numbers
- Transparency builds trust
- Users need realistic cost expectations
- Reduces broker call surprises

**5. Optional Property Address (Like Move Modeller Step 2)**

```
Q4: Have you found a specific property?

○ Yes, I've found one [Show address search]
○ No, still looking [Skip address, ask target price range]

IF YES:
┌───────────────────────────────────────────┐
│ 📍 Enter property address (optional):     │
│ [                                    ] 🔍 │
│                                           │
│ Or enter your target budget:             │
│ $ [____________]                          │
└───────────────────────────────────────────┘

IF NO:
┌───────────────────────────────────────────┐
│ What's your target price range?           │
│ [Slider: $400K - $3M]                     │
└───────────────────────────────────────────┘
```

**Why critical:**
- Move Modeller supports both user states
- Broadens appeal
- Tool still provides value without address
- Can add property API in Phase 2

### Updated Question Flow

**Revised Structure (3-4 minutes):**

1. **Situation** (existing Q1)
2. **Property ownership** (existing Q2)
3. **Current Property Equity** ← NEW
   - Property value estimate
   - Mortgage balance
   - Calculate available equity
4. **Target Property** ← ENHANCED
   - Found vs looking
   - Address or price range
   - Optional: Savings available
5. **Timeline & Priorities** (existing Q5-7 combined)
6. **Results: Scenario Comparison** ← ENHANCED
   - Side-by-side comparison
   - Timeline visualizations
   - Cost breakdowns
   - Clear recommendation + alternatives

**Total questions: ~7-8 (vs current 7)**
**Time: 3-4 minutes** (acceptable for serious considerers)

### Design System Updates

**From Move Modeller:**
- ✅ Progress indicator (always visible)
- ✅ Large property value sliders
- ✅ Currency auto-formatting ($XXX,XXX)
- ✅ Confidence indicators ("Based on limited data...")
- ✅ Helper text for every input
- ✅ Educational callouts (blue boxes)
- ✅ Professional color scheme (teal + navy)

**Mobile-First:**
- One question per screen on mobile
- Large touch targets (48px+)
- Swipe to advance/back
- Minimal typing (sliders, radio, checkboxes)

**Visual Polish:**
- Material-UI components (or similar)
- Smooth transitions between questions
- Progress bar animation
- Success states (checkmarks)
- Loading state before results

### What NOT to Copy

**Avoid Move Modeller Complexity:**
- ❌ Don't require property address (make optional)
- ❌ Don't show "Low confidence" without explanation
- ❌ Don't display N/A data (looks incomplete)
- ❌ Don't enforce strict linear flow (allow back button)
- ❌ Don't ask about renovation borrowing (too detailed for us)

**Keep Our Advantages:**
- ✅ Faster (3-4 min vs 10 min)
- ✅ More educational
- ✅ Less intimidating
- ✅ Optional detailed inputs

### Technical Considerations

**Phase 1 (MVP):**
- ✅ Equity calculator
- ✅ Scenario comparison (3 options)
- ✅ Timeline visualization (text-based)
- ✅ Cost transparency (ranges)
- ✅ Optional property address
- ✅ Mobile-responsive

**Phase 2 (Future):**
- Property valuation API integration
- Interactive timeline slider
- Save/resume functionality
- Share results with partner
- Broker matching by location

**WordPress Implementation:**
- Vue.js or React for complex state
- JSON-based decision tree
- Client-side calculations
- No backend needed (privacy-first)
- Analytics tracking each step

### Updated Success Metrics

Based on Move Modeller benchmarks:

| Metric | Target | Rationale |
|--------|--------|-----------|
| Completion rate | >45% | Move Modeller likely ~30-40% (more complex) |
| Time to complete | 3-4 min | Faster than Move Modeller (5-10 min) |
| CTA click rate | >30% | Match industry standard |
| Lead quality | >3.5/5 | Same as Move Modeller goal |
| Mobile completion | >50% | Mobile-first design |

### Competitive Positioning

```
────────────────────────────────────────────────
                    DETAIL/DEPTH
                         ↑
                         │
          Move Modeller  │  (10 min, high commitment)
                    ●    │
                         │
                         │
      Decision Wizard ●  │  (3 min, medium commitment)
                         │
                         │
    Quick Path Finder ●  │  (30 sec, low commitment)
                         │
                         ├──────────────────────→
                         0           TIME/EFFORT
```

**Our Strategy:**
- Quick Path: Top of funnel (awareness)
- Decision Wizard: Middle of funnel (consideration)
- Move Modeller: Bottom of funnel (broker-assisted decision)

**We're not competing** - we're feeding qualified leads to brokers who then use Move Modeller for final calculations.

---

## Open Questions (Updated)

1. ~~How many outcome paths should we support? (4? 6? 10?)~~ → **3 main paths** (Sell first, Buy first, Conditional) ✅
2. Do we need legal approval for decision tree logic? → **Yes, consult legal team on disclaimers**
3. ~~Should we integrate property valuation API?~~ → **Phase 2, use sliders for Phase 1** ✅
4. How do we handle edge cases (complex situations)? → **"Speak to broker" escape at results**
5. What happens if user doesn't fit any outcome path? → **Show all 3 with neutral weighting**
6. ~~Should we offer "speak to human" escape at every question?~~ → **Yes, subtle link in progress bar** ✅
7. **NEW:** Should we calculate LVR and show borrowing capacity? → **Phase 2, too complex for MVP**
8. **NEW:** How detailed should cost breakdowns be? → **Ranges only, defer exact calcs to broker**

---

**Updated:** 2026-01-09  
**Insights from:** Move Modeller live testing via browser MCP  
**Status:** Ready for wireframing and prioritization
