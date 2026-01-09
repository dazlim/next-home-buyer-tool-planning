# Concept 04: Quick Path Finder

**Created by**: Product Manager + UX Designer
**Date**: 2026-01-08
**Type**: Rapid recommendation engine (30-second experience)

---

## Core Concept
A super-fast, minimal-input tool that gives users a quick directional recommendation in under 30 seconds. Designed for users who want quick guidance without commitment. Lower barrier to entry, broader appeal.

## User Experience Philosophy
- **Speed over depth**: Get value in 30 seconds
- **Low commitment**: Minimal personal info required
- **Clear direction**: One primary recommendation, not overwhelming choices
- **Gateway drug**: Hook users, then invite deeper exploration

## User Journey

### Step 1: Single-Screen Input
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│         🏠 What's Your Best Path to Move Home?          │
│                                                         │
│              Answer 3 quick questions:                  │
│                                                         │
│  1. Do you currently own your home?                     │
│     ○ Yes    ○ No                                       │
│                                                         │
│  2. Have you found your next property?                  │
│     ○ Yes, I've found it                                │
│     ○ I'm actively looking                              │
│     ○ Just starting to explore                          │
│                                                         │
│  3. What's your biggest concern?                        │
│     ○ Having enough deposit                             │
│     ○ Coordinating the timing                           │
│     ○ Not finding the right property                    │
│     ○ Managing the costs                                │
│                                                         │
│              [Get My Recommendation]                    │
│                                                         │
│              ⏱️ Takes 30 seconds                        │
└─────────────────────────────────────────────────────────┘
```

### Step 2: Instant Recommendation
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ✨ Your Recommended Path: Buy First with Bridging     │
│                                                         │
│  Why this works for you:                                │
│  • You've found your next home (great!)                 │
│  • This approach secures it while you sell              │
│  • Coordinating is handled by the bridging loan         │
│                                                         │
│  ──────────────────────────────────────────────────────  │
│                                                         │
│  What is bridging?                                      │
│  A short-term loan that lets you buy first and sell     │
│  your current home after, so you don't lose your        │
│  dream property.                                        │
│                                                         │
│  Typical cost: $2,500-4,000/month                       │
│  Typical duration: 3-6 months                           │
│                                                         │
│  ──────────────────────────────────────────────────────  │
│                                                         │
│  Next Steps:                                            │
│  1. Get your current property valued                    │
│  2. Get pre-approved for bridging loan                  │
│  3. Make your offer with confidence                     │
│                                                         │
│  🎯 [Speak to a Broker - Free Consultation]            │
│                                                         │
│  Want more detail?                                      │
│  [See All Options] [Compare Scenarios] [Calculate Costs] │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Step 3: Progressive Engagement (Optional)

If user clicks "See All Options":
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  We also considered these for you:                      │
│                                                         │
│  ┌─────────────────────────────────────────────┐       │
│  │ 🥇 Buy First with Bridging (Recommended)    │       │
│  │    Best for: Securing dream home            │       │
│  │    Cost: $$$ | Time: Fast | Risk: Medium    │       │
│  │    [Learn More]                             │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  ┌─────────────────────────────────────────────┐       │
│  │ 🥈 Conditional Purchase (Alternative)       │       │
│  │    Best for: Minimizing costs               │       │
│  │    Cost: $$ | Time: Medium | Risk: Medium   │       │
│  │    [Learn More]                             │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  ┌─────────────────────────────────────────────┐       │
│  │ 🥉 Sell First (Also viable)                 │       │
│  │    Best for: Financial certainty            │       │
│  │    Cost: $$ | Time: Slower | Risk: Low      │       │
│  │    [Learn More]                             │       │
│  └─────────────────────────────────────────────┘       │
│                                                         │
│  [Compare These Side-by-Side]                           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Step 4: Deep Dive (Links to other tools)

From results page, users can:
- **"Calculate exact costs"** → Links to Scenario Modeller (Concept 01)
- **"Plan my timeline"** → Links to Timeline Planner (Concept 03)
- **"Get personalized advice"** → Links to Decision Wizard (Concept 02)
- **"Speak to broker"** → Lead capture form

## Key Features

### Extreme Simplicity
- 3 questions only
- No numbers required (no property values, no mortgage amounts)
- Single screen (no multi-step flow)
- Results in <30 seconds

### Smart Defaults
- Recommendations based on pattern matching
- Uses decision tree logic behind the scenes
- Personalized based on minimal input

### Clear Hierarchy
- ONE primary recommendation (not overwhelming)
- Alternatives available but not pushy
- Clear next steps

### Progressive Disclosure
- Start simple, offer deeper tools if wanted
- Gateway to more complex tools
- No dead ends

### Mobile-Optimized
- Large buttons
- Minimal scrolling
- Fast loading
- No complex interactions

## Technical Approach (WordPress)

### Architecture
- **Frontend**: Vanilla JavaScript (no framework needed)
- **Logic**: Simple decision matrix (if-then rules)
- **State**: No state management needed (single-page)
- **WordPress**: Shortcode + minimal CSS/JS

### Decision Matrix (Simplified)
```javascript
const decisionMatrix = {
  // Key: "owns|found|concern"
  // Value: recommendation
  "yes|yes|deposit": "buy_first_bridging",
  "yes|yes|timing": "buy_first_bridging",
  "yes|yes|costs": "conditional_purchase",
  "yes|yes|finding": "buy_first_bridging",

  "yes|looking|deposit": "sell_first",
  "yes|looking|timing": "sell_first",
  "yes|looking|costs": "sell_first",
  "yes|looking|finding": "conditional_purchase",

  "yes|exploring|deposit": "sell_first",
  "yes|exploring|timing": "general_guidance",
  "yes|exploring|costs": "general_guidance",
  "yes|exploring|finding": "general_guidance",

  "no|*|*": "first_home_buyer",  // Different flow

  // Etc...
}

const recommendations = {
  buy_first_bridging: {
    title: "Buy First with Bridging",
    why: [...],
    what: "...",
    cost: "$2,500-4,000/month",
    duration: "3-6 months",
    nextSteps: [...],
    alternatives: ["conditional_purchase", "sell_first"]
  },
  // ...
}
```

### Plugin Structure
```
wp-content/plugins/mc-quick-path-finder/
├── assets/
│   ├── js/
│   │   └── path-finder.js         # ~200 lines total
│   └── css/
│       └── path-finder.css        # Minimal styling
├── includes/
│   ├── shortcode.php              # [mc_path_finder]
│   ├── recommendations.php        # Content for each path
│   └── lead-capture.php
└── mc-quick-path-finder.php
```

### Code Example (Core Logic)
```javascript
// path-finder.js
document.getElementById('get-recommendation').addEventListener('click', function() {
  const owns = document.querySelector('input[name="owns"]:checked').value;
  const found = document.querySelector('input[name="found"]:checked').value;
  const concern = document.querySelector('input[name="concern"]:checked').value;

  const key = `${owns}|${found}|${concern}`;
  const recommendation = decisionMatrix[key] || 'default';

  displayRecommendation(recommendation);
  trackEvent('recommendation_shown', {path: recommendation});
});
```

### WordPress Admin
- Edit recommendation content (no code required)
- Configure which alternatives to show
- A/B test question variations
- View analytics (completion rate, popular paths)
- Customize CTA buttons

## User Flow Variations

### Variation A: Card Selection (Visual)
Instead of radio buttons, use illustrated cards:
```
┌──────────┐  ┌──────────┐  ┌──────────┐
│   🏠     │  │   🔍     │  │   💭     │
│  Found   │  │ Looking  │  │Exploring │
│   It!    │  │ Actively │  │ Options  │
└──────────┘  └──────────┘  └──────────┘
```

### Variation B: Conversational
```
Great! You own your home.

Have you found your next property? [Yes] [Still looking] [Just exploring]

> User clicks: Yes

Exciting! What's your biggest concern?
[Having enough deposit] [Coordinating the timing] ...
```

### Variation C: Quiz Style
```
🏠 Moving Home Quiz

Question 1 of 3: Do you currently own your home?

  [Yes, I'm a homeowner]
  [No, I'm currently renting]

                                    [Next →]
```

## Success Metrics
- **Primary**: Completion rate (start to recommendation)
- **Secondary**: CTA click rate (speak to broker)
- **Tertiary**: Deep-dive rate (explore other tools)
- Time to complete (<30 seconds target)
- Mobile vs desktop completion
- Most common recommendation paths
- Alternative path exploration rate

## MVP vs Future

### MVP
- 3 questions, single screen
- 5-6 recommendation paths
- Simple recommendation display
- Lead capture CTA
- Basic analytics

### Future Enhancements
- Illustrated cards instead of radio buttons
- Animated transitions
- Video explanations for each path
- "People like you chose..." social proof
- Save recommendation via email/SMS
- Quick calculation (add 2 numbers → rough cost estimate)
- Integration with other tools (deep-dive hand-off)

## Strengths of This Approach

### User Benefits
- **No commitment**: Minimal info required
- **Fast value**: Recommendation in 30 seconds
- **Low cognitive load**: Only 3 decisions
- **Clear direction**: One primary path recommended
- **Optional depth**: Can explore more if wanted

### Business Benefits
- **High completion rate**: Simple = more completions
- **Top of funnel**: Catches users not ready for detailed tools
- **Lead generation**: Quick path to broker conversation
- **Segmentation**: Learn about user intent early
- **Cross-sell**: Gateway to other tools

### Technical Benefits
- **Lightweight**: Minimal code, fast loading
- **Easy to maintain**: Simple logic, easy to update
- **WordPress-friendly**: No complex dependencies
- **Mobile-first**: Works perfectly on any device
- **A/B testable**: Easy to test variations

## Weaknesses & Mitigations

### Weakness 1: Oversimplification
- **Risk**: Recommendations too generic
- **Mitigation**: Clearly label as "starting point," offer deep-dive tools
- **Mitigation**: "This is based on limited info - speak to broker for personalized advice"

### Weakness 2: Limited Personalization
- **Risk**: Doesn't feel tailored
- **Mitigation**: Write copy to feel personal ("for you," "your situation")
- **Mitigation**: Show why we recommended this path

### Weakness 3: May Not Cover Edge Cases
- **Risk**: Complex situations don't fit
- **Mitigation**: Include "None of these fit" option → direct to broker
- **Mitigation**: "Need more specific advice? Speak to a broker"

## Positioning & Strategy

### Use Case: Top of Funnel
This tool is for:
- First-time visitors
- Users just starting to think about moving
- Users who find detailed calculators intimidating
- Mobile users (quick mobile experience)

### Relationship to Other Tools
```
Quick Path Finder (30 sec)
    ↓
    ├─→ Want more detail? → Decision Wizard (3 min)
    ├─→ Want to calculate? → Scenario Modeller (10 min)
    ├─→ Want to plan? → Timeline Planner (5 min)
    └─→ Ready to act? → Speak to Broker
```

### Content Strategy
- Blog posts → Quick Path Finder CTA
- Social media → "Find your path in 30 seconds"
- Email campaigns → Low-barrier entry point
- Retargeting → Catch users who bounced from complex tools

## Design Considerations

### Visual Hierarchy
1. Questions (large, clear)
2. CTA button (prominent)
3. Trust indicators (subtle)
4. Time estimate (sets expectation)

### Color & Typography
- Match realestate.com.au brand
- High contrast for readability
- Large, legible fonts (mobile-friendly)
- Friendly but professional tone

### Illustrations
- Optional: Simple icon for each path
- Friendly, approachable style
- Consistent with brand
- Don't distract from core flow

## Insights from Move Modeller Analysis (Jan 2026)

### What We Learned from Live Testing

**Move Modeller Positioning:**
- **5-step wizard** taking 5-10 minutes
- Requires property address and detailed financial data
- Uses real property valuations (AVM)
- Serves users ready to buy (high commitment)

**Our Strategic Differentiation:**
- ✅ **Much faster**: 30 seconds vs 5-10 minutes
- ✅ **Lower barrier**: No property addresses needed
- ✅ **Earlier in funnel**: Catches users 6-12 months earlier
- ✅ **Educational first**: Less transactional

**Key Patterns to Adopt:**

1. **Cost Transparency** (Critical)
   - Move Modeller shows bridging costs upfront
   - We MUST include: "Bridging typically costs $2,500-4,000/month"
   - Example: "For 4 months = $10,000-16,000 total"

2. **Explicit Bridging Option**
   - Bridging finance is a proven, successful path ($2B+ settlements)
   - Must be featured prominently, not buried
   - Educational tooltip: "What is bridging finance?"

3. **Confidence Indicators**
   - Show that recommendations are directional
   - Clear disclaimers about limited data
   - Link to deeper tools for detailed modeling

4. **Multiple User States**
   - Support "found property" vs "still exploring"
   - Tool adapts without losing value

5. **Visual Hierarchy**
   - Large, clear questions (like Move Modeller)
   - Prominent CTAs
   - Professional color scheme (teal + navy works)

### Updates Based on Insights

**Updated Question 3: What's your biggest concern?**
```
Previous options:
- Having enough deposit
- Coordinating the timing
- Not finding the right property
- Managing the costs

Add explicit bridging option:
- Understanding bridging finance ← NEW
- Having enough deposit
- Coordinating sell/buy timing ← Clearer language
- Not finding the right property
- Managing the overall costs
```

**Updated Results Template:**
```
┌─────────────────────────────────────────────────────────┐
│  ✨ Your Recommended Path: Buy First with Bridging     │
│                                                         │
│  Why this works for you:                                │
│  • You've found your next home (great!)                 │
│  • This secures it while you sell                       │
│  • Timing is handled by the bridging loan               │
│                                                         │
│  ──────────────────────────────────────────────────────  │
│                                                         │
│  What is bridging finance? ⓘ                            │
│  A short-term loan that lets you buy your next home    │
│  before selling your current one, so you don't miss out │
│  on the right property.                                 │
│                                                         │
│  💰 Typical costs:                                      │
│  • $2,500-4,000 per month                               │
│  • For 4 months = $10,000-16,000 total                  │
│  • Plus standard buying costs                           │
│                                                         │
│  ✓ Works well if you have: 40%+ equity available       │
│  ⚠ Requires: Stable income, existing property equity    │
│                                                         │
│  ──────────────────────────────────────────────────────  │
│                                                         │
│  Next Steps:                                            │
│  1. Get your current property valued                    │
│  2. Get pre-approved for bridging loan                  │
│  3. Make your offer with confidence                     │
│                                                         │
│  🎯 [Speak to a Broker - Free Consultation]            │
│                                                         │
│  Want more detail?                                      │
│  [Decision Wizard] [Compare All Scenarios] [Calculate]  │
│                                                         │
│  ℹ️ This recommendation is based on limited info.       │
│     For personalized advice, speak to a broker.        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Progressive Engagement Strategy:**
```
Quick Path Finder (30s) → Decision Wizard (3 min) → Broker Call
         ↓                        ↓                       ↓
    Awareness              Consideration              Decision
    (Explorers)         (Serious buyers)          (Ready buyers)

Move Modeller: Not a competitor, it's where brokers take qualified leads
```

### Design System Updates

Based on Move Modeller analysis:

**Colors:**
- Primary: Teal #00A6B2 (professional, trustworthy)
- Accent: Dark navy for text
- Success: Green for positive indicators
- Warning: Amber for considerations
- Background: White with light grey panels

**Typography:**
- H1: 48-56px (Hero)
- H2: 32-36px (Results headline)
- Body: 16-18px (Questions)
- Small: 14px (Helper text)
- All: High contrast for accessibility

**Components:**
- Material-UI style (modern, accessible)
- Large touch targets (48px+ buttons)
- Currency formatting automatic
- Progress indicators
- Educational tooltips

**Mobile-First:**
- Stack vertically on mobile
- Large, thumb-friendly buttons
- Minimal scrolling required
- Fast loading (<2s)

### Technical Notes

**Phase 1 (MVP):**
- ✅ 3 questions, single screen
- ✅ Bridging option prominent
- ✅ Cost transparency in results
- ✅ Educational tooltips
- ✅ Lead capture CTA
- ✅ Link to Decision Wizard

**Phase 2 (Future):**
- Consider property address lookup (optional)
- Equity calculator (simple)
- Save via email link
- Social proof ("Users like you chose...")
- A/B test question variations

**NOT Copying from Move Modeller:**
- ❌ Required property addresses
- ❌ Multi-step wizard (stay single-screen)
- ❌ Detailed financial inputs
- ❌ Loan application feel

**Key Principle:** Lower barrier than Move Modeller, feed leads to it

---

## Open Questions
1. ~~Is 3 questions enough to give valuable recommendations?~~ **✅ Validated by Move Modeller success**
2. Should we collect email before showing results? (vs after) → **After** (lower barrier)
3. How do we handle "no clear answer" scenarios? → **"Speak to broker" option**
4. ~~Should this replace or complement more complex tools?~~ **✅ Complement (feed to Decision Wizard/Broker)**
5. What's the right balance of simplicity vs usefulness? → **Simple + cost transparency**
6. Do we need a "not sure" option for each question? → **Yes, add to Question 2 & 3**
7. Should we test multiple question variations? → **Yes, post-launch A/B testing**

---

**Updated:** 2026-01-09  
**Insights from:** Move Modeller live testing via browser MCP
