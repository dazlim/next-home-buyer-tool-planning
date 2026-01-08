# Concept 03: Visual Timeline Planner

**Created by**: Lead Designer + Engineering Manager
**Date**: 2026-01-08
**Type**: Visual planning and simulation tool

---

## Core Concept
An interactive visual timeline that helps users see and manipulate their moving journey. Users can drag events, adjust timings, and instantly see the financial and practical implications of different approaches. Think: visual project planner meets financial modeller.

## User Experience Philosophy
- **Concrete over abstract**: Show the actual timeline, not just describe it
- **Manipulable**: Users learn by playing with the timeline
- **Immediate feedback**: Every change updates costs/risks in real-time
- **Compare side-by-side**: See multiple scenarios simultaneously

## User Journey

### Step 1: Quick Profile
Minimal input upfront (2-3 fields):
```
Your Current Situation:
Property value: [______] (estimate)
Mortgage remaining: [______]
Target purchase price: [______]

[Generate My Timeline]
```

### Step 2: Interactive Timeline View

**Three Scenarios Displayed Simultaneously (tabs or horizontal scroll)**

```
╔══════════════════════════════════════════════════════════════════╗
║  SCENARIO A: Sell First ▼                                        ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  TODAY ●━━━━●━━━━●━━━━●━━━━●━━━━● MOVED IN                    ║
║       List  Sold  Temp  Search Buy   Move                         ║
║       Home        Housing      Home                               ║
║                                                                  ║
║  Week: 0    6     8      12    14    18                          ║
║  Cash: $50k $450k $430k  $430k $200k $200k                      ║
║                                                                  ║
║  ⚠️  Need temp accommodation (2-4 months): $8k-15k              ║
║  ⚠️  Risk: Might not find ideal property in time                ║
║  ✅  Clear budget: You'll have $230k deposit available          ║
║                                                                  ║
║  Total Cost: $23k | Total Time: 18 weeks | Risk: Low            ║
╚══════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════╗
║  SCENARIO B: Buy First (Bridging) ▼                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  TODAY ●━━●━━━━━●━━━━━━━━━●━━●  BRIDGE PAID                    ║
║       Buy  Move   List     Sold                                  ║
║       Next In     Current  Curr                                  ║
║       Home                                                       ║
║                                                                  ║
║  Week: 0    4     6        18    20                              ║
║  Bridging: ├────── $3.5k/month ──────┤                          ║
║                                                                  ║
║  ✅  Secure your dream home first                                ║
║  ⚠️  Bridging cost: $14k-17k (4-5 months)                       ║
║  ⚠️  Must sell within 6 months                                  ║
║                                                                  ║
║  Total Cost: $41k | Total Time: 20 weeks | Risk: Medium         ║
╚══════════════════════════════════════════════════════════════════╝

[Show Scenario C: Conditional Purchase]
```

### Step 3: Manipulate & Explore

**Interactive Elements:**

1. **Drag Timeline Events**
   - User can drag "Sold" milestone left/right
   - System recalculates costs/timings automatically
   - Visual warning if unrealistic (e.g., "Selling in 2 weeks is very optimistic")

2. **Adjust Assumptions**
   ```
   ⚙️ Adjust Your Assumptions:
   Current home sale time: [●━━━━━━━] 2-24 weeks (currently: 8 weeks)
   New home search time:   [━━━●━━━━] 2-20 weeks (currently: 6 weeks)
   Temp housing cost:      [$2k ▼] per month
   ```

3. **What-If Scenarios**
   ```
   💭 What If...
   [×] Current property sells slower than expected (+4 weeks)
   [×] You need to offer more to secure next property (+$30k)
   [×] Interest rates increase by 0.5%

   → Recalculate scenarios
   ```

4. **Compare View**
   ```
   Side-by-Side Comparison:

                    Sell First  |  Buy First  |  Conditional
   Total Cost:      $23k       |  $41k       |  $28k
   Total Time:      18 weeks   |  20 weeks   |  16 weeks
   Risk Level:      Low        |  Medium     |  Medium
   Stress Factor:   🔴🔴⚪⚪⚪  |  🔴🔴🔴⚪⚪  |  🔴🔴⚪⚪⚪
   Flexibility:     🔴🔴⚪⚪⚪  |  🔴🔴🔴🔴⚪  |  🔴🔴⚪⚪⚪

   [More Details] [Choose This Path]
   ```

### Step 4: Drill Down (Optional)

For any scenario, user can expand to see:
- Detailed cost breakdown (itemized)
- Week-by-week cash flow
- Risks and mitigation strategies
- Checklist of tasks to complete
- Required documents/approvals

### Step 5: Lock In & Get Help

```
Ready to move forward?

✓ Save your timeline
✓ Get a personalized action plan
✓ Speak with a Mortgage Choice broker who can:
  - Pre-approve your bridging loan
  - Confirm you can afford your plan
  - Help you navigate the process

[Book a Broker Consultation] [Email My Timeline] [Keep Exploring]
```

## Key Features

### Visual Intelligence
- **Color-coded timeline**: Green (good), amber (caution), red (risky)
- **Animations**: Smooth transitions when adjusting timeline
- **Icons**: Clear visual representations of each milestone
- **Progress indicators**: Show completion likelihood at each stage

### Financial Transparency
- Real-time cost calculator visible at all times
- Hover/tap any cost to see breakdown
- Cumulative costs displayed as timeline progresses
- Compare total costs across scenarios

### Risk Assessment
- Visual risk indicators (⚠️ icons on timeline)
- Risk score for each scenario
- Explanations: "Why is this risky?"
- Mitigation suggestions: "How to reduce risk"

### Educational Layer
- "Learn More" tooltips throughout
- "Why does this matter?" explanations
- Common mistakes highlighted
- Expert tips from brokers

### Personalization
- Timeline adapts to user's profile
- Recommendations highlight best fit
- "People like you typically choose..." social proof
- Regional adjustments (market conditions vary)

## Technical Approach (WordPress)

### Architecture
- **Frontend**: React or Vue.js for interactive timeline
- **Visualization**: D3.js or custom SVG manipulation
- **State Management**: Redux/Vuex for complex timeline state
- **Calculation Engine**: TypeScript for type-safe calculations
- **WordPress Integration**: Custom plugin with REST API

### Component Structure
```
Timeline Component
├── TimelineCanvas (SVG drawing)
│   ├── MilestoneMarkers
│   ├── CostOverlay
│   ├── RiskIndicators
│   └── DragHandles
├── ControlPanel
│   ├── AssumptionSliders
│   ├── WhatIfToggles
│   └── ScenarioSelector
├── ComparisonTable
├── CostBreakdown (expandable)
└── ActionPanel (CTA)
```

### Data Model
```javascript
{
  scenarios: [
    {
      id: 'sell_first',
      name: 'Sell First',
      milestones: [
        {
          id: 'list_property',
          label: 'List Current Home',
          week: 0,
          cash_impact: -3000,
          movable: false
        },
        {
          id: 'property_sold',
          label: 'Property Sold',
          week: 8,
          cash_impact: 450000,
          movable: true,
          constraints: {min: 4, max: 24, typical: 8}
        },
        ...
      ],
      costs: [...],
      risks: [...],
      total_duration: 18,
      total_cost: 23000
    }
  ],
  user_inputs: {...},
  assumptions: {...}
}
```

### WordPress Plugin Structure
```
wp-content/plugins/mc-timeline-planner/
├── assets/
│   ├── js/
│   │   ├── timeline-app.jsx         # Main React app
│   │   ├── components/
│   │   │   ├── Timeline.jsx
│   │   │   ├── Scenario.jsx
│   │   │   ├── Milestone.jsx
│   │   │   └── ComparisonTable.jsx
│   │   ├── utils/
│   │   │   ├── calculations.ts      # Financial calculations
│   │   │   ├── timeline-engine.ts   # Timeline logic
│   │   │   └── risk-assessment.ts   # Risk scoring
│   │   └── store/                   # State management
│   ├── css/timeline.scss
│   └── images/icons/
├── includes/
│   ├── class-timeline-shortcode.php
│   ├── class-rest-api.php           # Save/load timelines
│   ├── class-admin-settings.php
│   └── class-lead-capture.php
├── templates/
│   └── timeline-container.php
└── mc-timeline-planner.php
```

### Performance Considerations
- Lazy load timeline component (only when visible)
- Debounce drag events (smooth performance)
- Memoize expensive calculations
- Optimize SVG rendering (use canvas for complex views?)
- Bundle size budget: <150KB gzipped

### WordPress Admin Features
- Configure default assumptions (sale times, costs)
- Edit scenario templates
- View user timelines (anonymized analytics)
- A/B test different visualization styles
- Integration settings (CRM, email)

## Technical Challenges & Solutions

### Challenge 1: Complex State Management
- **Problem**: Multiple scenarios, draggable elements, real-time calculations
- **Solution**: Use Redux/Vuex with normalized state, immutable updates

### Challenge 2: Mobile Performance
- **Problem**: SVG manipulation can be slow on mobile
- **Solution**: Simplified mobile view, touch-optimized, consider canvas

### Challenge 3: Timeline Constraints
- **Problem**: Users might create impossible timelines
- **Solution**: Validation rules, visual warnings, auto-correct suggestions

### Challenge 4: WordPress Compatibility
- **Problem**: Theme/plugin conflicts, jQuery conflicts
- **Solution**: Isolate React app, use WordPress REST API, namespace everything

## Success Metrics
- Time spent interacting with timeline
- Number of scenario comparisons
- Timeline manipulation frequency (engagement)
- Completion rate (reach action panel)
- Lead conversion rate
- "Helpfulness" rating

## MVP vs Future

### MVP
- 3 predefined scenarios
- Basic timeline visualization
- Adjustable time sliders
- Cost calculations
- Comparison table
- Lead capture

### Future Enhancements
- Save and share timelines
- Collaborative mode (share with partner)
- Print-friendly timeline report
- Integration with property search (pull real data)
- AI-powered optimization ("Here's a better timeline...")
- Multiple property scenarios
- Video walkthroughs of each scenario
- Broker can annotate client's timeline

## Differentiation
- Visual learning (easier to understand than text/numbers)
- Hands-on exploration (engaging, not passive)
- Immediate feedback (learn by doing)
- Concrete planning tool (actionable, not just informative)
- Unique in the market (no competitors doing this)

## Design Considerations

### Visual Style
- Clean, modern, spacious
- Color psychology: green (safe), amber (caution), red (risky)
- Friendly illustrations (not intimidating charts)
- Consistent with realestate.com.au brand

### Interaction Patterns
- Drag feels natural and responsive
- Clear affordances (what's draggable?)
- Undo/reset always available
- Tooltips appear on hover/tap
- Smooth animations (not jarring)

### Mobile Adaptations
- Vertical timeline on mobile (easier scrolling)
- Larger tap targets
- Swipe between scenarios
- Simplified controls (fewer options)
- Single scenario focus (not side-by-side)

## Accessibility
- Keyboard navigation for all interactions
- Screen reader announcements on changes
- High contrast mode
- Focus management
- Alternative text view (table format)

## Open Questions
1. How realistic should default timelines be? (optimistic vs pessimistic)
2. Should we allow users to add custom milestones?
3. What's the right level of detail without overwhelming?
4. How do we handle extreme edge cases (e.g., current home won't sell)?
5. Should timeline be saveable/resumable?
6. Do we need backend storage or keep client-side only?
7. How do we validate user inputs (prevent gaming the system)?
