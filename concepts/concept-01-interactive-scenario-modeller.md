# Concept 01: Interactive Scenario Modeller

**Created by**: Product Manager + Principal Engineer
**Date**: 2026-01-08
**Type**: Multi-step interactive calculator

---

## Core Concept
A guided, multi-step tool that walks users through their current situation and models 2-3 different moving scenarios with financial implications, timelines, and risk assessments.

## User Journey

### Step 1: Current Situation
Collect key information:
- Current property value (estimate)
- Outstanding mortgage amount
- Monthly mortgage payment
- Target property price range
- Available savings/deposit
- Employment/income stability (simple scale)

### Step 2: Your Goals
- Timeline to move (urgent, 3-6 months, 6-12 months, exploring)
- Must-haves in next property
- Location constraints
- Why moving? (upsize, downsize, location change, investment)

### Step 3: Scenario Generation
System automatically models 3 scenarios:

**Scenario A: Sell First**
- Timeline: [X] weeks
- Cash position: [amount] available for deposit
- Risk level: Low
- Pros: Clear budget, no bridging costs
- Cons: Might need temporary accommodation, time pressure on finding next home

**Scenario B: Buy First with Bridging**
- Timeline: [Y] weeks
- Bridging loan: [amount] for [duration]
- Risk level: Medium
- Pros: Secure dream home, move once
- Cons: Bridging costs $[X]/month, need to sell within timeframe

**Scenario C: Conditional Purchase**
- Timeline: [Z] weeks
- Approach: Make conditional offers based on sale
- Risk level: Medium
- Pros: Coordinated timing, no bridging
- Cons: Competitive market challenge, requires skilled negotiation

### Step 4: Compare & Explore
Interactive comparison table:
- Side-by-side financial breakdown
- Timeline visualization (simple bars/calendar)
- Risk assessment with explanations
- "What if" sliders (e.g., "What if property takes 6 weeks longer to sell?")

### Step 5: Next Steps
- Download PDF summary of scenarios
- "Speak to a Mortgage Choice broker" (primary CTA)
- "Get a property valuation"
- "Calculate borrowing capacity"

## Key Features

### Financial Transparency
- Show all costs: bridging interest, conveyancing, agent fees
- Clear monthly/weekly cost breakdowns
- Visual indicators (green/amber/red) for risk/affordability

### Personalization
- Results adapt based on user inputs
- No generic advice - specific to their situation
- Addresses their stated concerns

### Educational Tone
- Explain terminology in plain language
- "Why this matters" tooltips
- Build confidence through information

### Trust Building
- "Used by [X] homeowners this month"
- "Average savings with broker guidance: $[Y]"
- Testimonials from previous clients

## Technical Approach (WordPress)

### Architecture
- **Frontend**: Custom JavaScript/React component embedded via shortcode
- **Data Storage**:
  - Session storage for user inputs (no server storage unless user opts in)
  - Option to save/email results (then store in WordPress DB)
- **Calculation Engine**: JavaScript functions with documented assumptions
- **WordPress Integration**: Custom plugin with admin settings panel

### Key Components
```
wp-content/plugins/mc-scenario-modeller/
├── assets/
│   ├── js/modeller.js          # Main application logic
│   ├── css/modeller.css        # Styling
│   └── calculations.js         # Scenario calculation engine
├── includes/
│   ├── shortcode.php           # [mc_scenario_modeller]
│   ├── admin-settings.php      # Configuration panel
│   └── lead-capture.php        # Form submission handler
└── mc-scenario-modeller.php    # Main plugin file
```

### Data Flow
1. User inputs → Client-side validation → Session storage
2. "Generate scenarios" → Calculation engine → Results display
3. "Speak to broker" → Lead capture form → WordPress DB + CRM integration
4. Optional: Email results → Generate PDF + send via WordPress mail

### Performance Considerations
- Lazy load the tool (only load JS when shortcode present)
- Minimal dependencies (or bundle carefully)
- Mobile-first responsive design
- Progress save/resume (localStorage)

## WordPress Admin Settings
- Configurable assumptions (interest rates, typical sale timeframes)
- CRM integration settings (API keys)
- Content customization (intro text, disclaimer)
- A/B test variants
- Analytics tracking codes

## Success Metrics
- Completion rate (reach Step 5)
- Drop-off points (identify friction)
- Time to complete
- Broker lead conversion rate
- Lead quality score (broker feedback)

## MVP vs Future Enhancements

### MVP (Launch v1)
- Steps 1-5 as described
- 3 fixed scenarios
- Basic PDF download
- Lead capture form
- Mobile responsive

### Future Enhancements
- Property price API integration (auto-populate estimates)
- Mortgage product recommendations
- Save/share results with broker
- Video explainers for complex concepts
- Chat bot for questions during process
- Integration with realestate.com.au property search

## Differentiation
- More comprehensive than simple calculators
- Less intimidating than immediate broker call
- Empowers users with information before commitment
- Specific to moving home (not just generic mortgage calc)

## Open Questions
1. Do we have typical data for bridging loan costs/terms?
2. What's the CRM integration requirement (API available)?
3. Do we need legal/compliance review of scenarios/assumptions?
4. Should results be shareable between partners/family?
5. What analytics platform is currently used?
