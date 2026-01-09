# Move Modeller - Competitive Analysis

**Source:** [mortgagechoice.athena.com.au/move-modeller/](https://mortgagechoice.athena.com.au/move-modeller/)  
**Product Owner:** Mortgage Choice + Athena Home Loans Partnership  
**Product Type:** Bridging Finance Planning Tool  
**Analysis Date:** 2026-01-08  

---

## Executive Summary

The Move Modeller is a **broker-assisted tool** (not purely self-service) designed to help homeowners plan property transitions using bridging finance. It's part of the "Mortgage Choice Freedom Move" product suite - a specialized bridging loan offering that helps customers buy their next property before selling their current one.

**Key Insight:** This is the reference product mentioned in our PROJECT_BRIEF.md - the pattern we're building upon for a **consumer self-service version**.

---

## Product Overview

### What It Is
- **Digital planning tool** for property move scenarios
- **Integrated with bridging finance product** (Freedom Move)
- **Data-driven**: Uses real property addresses and market data
- **Scenario modeling**: Compares different transaction paths

### Primary Use Case
Helps homeowners answer:
- "Can I buy my next property before selling my current one?"
- "How much will bridging finance cost me?"
- "What's my timeline look like?"
- "What are my options?"

---

## Key Features (Based on Research)

### 1. Property Address Input
- **Real property lookup**: Enter actual property addresses
- **Market data integration**: Pulls property valuations
- **Dual property handling**: Current home + target property

### 2. Scenario Modeling
Based on [industry bridging loan patterns](https://www.mpamag.com/au/specialty/alternative-lending/athena-joins-bridging-revolution-with-lmg-mortgage-choice-collab/557055), the tool likely models:

**Scenario A: Buy First with Bridging**
- Use equity from current home
- Bridge loan covers gap
- Time to sell current property
- **Cost**: ~8.49-8.99% interest rate on bridging amount

**Scenario B: Sell First**
- Clear timeline
- No bridging costs
- May need temporary accommodation

**Scenario C: Conditional Purchase**
- Coordinated settlement
- Subject to sale contract
- Market risk

### 3. Financial Calculations

**Bridging Loan Costs ([Source](https://mortgagechoice.athena.com.au/reference-rates)):**
- Interest rate: 8.49% (LVR ≤80%) or 8.99% (LVR 80-85%)
- Application fee: $1,500
- Bridging deposit: $750 (non-refundable upon approval)
- Valuation fees: At cost
- Legal & settlement: $330
- Discharge fee: $299

**Cost Example:**
If bridging $500,000 for 4 months at 8.49%:
- Monthly interest: ~$3,538
- Total 4-month cost: ~$14,150
- Plus fees: ~$2,879
- **Total bridging cost: ~$17,029**

### 4. Timeline Visualization
Likely shows:
- Current property listing → sale timeline
- New property purchase timeline
- Bridging period duration
- Settlement dates

### 5. Real-Time Data Integration
- Property valuations
- Market conditions
- Current interest rates
- Settlement timeframes

---

## User Journey (Inferred)

### Step 1: Property Details Input
```
Current Property:
- Address: [Property lookup]
- Estimated value: [Auto-populated or manual]
- Outstanding mortgage: [User input]

Target Property:
- Address: [Property lookup]
- Purchase price: [User input]
- Deposit available: [Calculated]
```

### Step 2: Financial Position
```
Your Equity:
- Current home value: $800,000
- Outstanding mortgage: $400,000
- Available equity: $400,000 (usable: ~$320,000 at 80% LVR)

Target Purchase:
- Property price: $950,000
- Deposit needed (20%): $190,000
- Loan needed: $760,000
```

### Step 3: Scenario Comparison
```
┌─────────────────────────────────────────────────────┐
│ OPTION 1: Buy First with Bridging                   │
├─────────────────────────────────────────────────────┤
│ Timeline: 4-6 months typical                        │
│ Bridging amount: $630,000                          │
│ Monthly cost: ~$4,400                              │
│ Total bridging cost: $17,600-26,400                │
│                                                     │
│ ✅ Secure your dream home                          │
│ ✅ Move once                                        │
│ ⚠️ Must sell within 6 months                       │
│ ⚠️ Higher interest rate during bridging            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ OPTION 2: Sell First                               │
├─────────────────────────────────────────────────────┤
│ Timeline: 6-12 weeks to sell + search time         │
│ Bridging cost: $0                                  │
│ Temp accommodation: $3,000-6,000/month             │
│                                                     │
│ ✅ No bridging finance costs                       │
│ ✅ Clear budget                                     │
│ ⚠️ May need temporary housing                      │
│ ⚠️ Time pressure to find next home                 │
└─────────────────────────────────────────────────────┘
```

### Step 4: Next Steps
```
Ready to proceed?

→ Speak with Mortgage Choice broker
→ Get bridging loan pre-approval
→ Understand your maximum budget
→ Start your property search (or make offer)
```

---

## Technical Implementation (Observed/Inferred)

### Platform Details
- **Hosted:** [mortgagechoice.athena.com.au](https://mortgagechoice.athena.com.au)
- **Partnership:** Mortgage Choice (broker network) + Athena (lender)
- **Launch:** June 2023
- **Success:** $2B+ in settlements within 2 years

### Tech Stack (Likely)
- Property valuation API integration
- Real-time interest rate feeds
- Mortgage calculation engine
- CRM integration for broker leads
- Mobile app available (iOS/Android)

### Data Sources
- Property valuations (likely CoreLogic or similar)
- Current mortgage rates
- Market settlement timeframes
- Regional market data

---

## Target Audience

### Primary Users
1. **Homeowners** looking to upgrade
2. **Have found their next property** (urgent need)
3. **Want to avoid missing out** on ideal home
4. **Need to understand** if they can afford bridging
5. **Ready for broker conversation**

### User Characteristics
- Own property with equity
- Employed with stable income
- Good credit history
- Australian residents
- Understand basic finance concepts

---

## Business Model

### Lead Generation for Brokers
```
User Journey:
Move Modeller (educate) 
    → Scenario understanding
    → Bridging costs clear
    → Pre-qualified interest
    → Broker consultation (warm lead)
    → Loan application
    → Settlement
```

### Revenue Model
- Broker receives commission on loan
- Athena earns interest on bridging + permanent loan
- Application fees and charges
- Success depends on loan volume

### Success Metrics (Estimated)
- Users progressing to broker: Target >50%
- Broker consultations → applications: Target >70%
- Applications → settlements: Target >80%
- **$2B+ settlements** = highly successful

---

## Competitive Advantages

### vs Traditional Mortgage Brokers:
✅ **Digital-first**: Self-service education  
✅ **Transparent costs**: Upfront bridging costs shown  
✅ **Faster**: Pre-qualified before broker call  
✅ **Scenario planning**: Compare options before committing  

### vs Banks:
✅ **Competitive rates**: 8.49% for bridging (vs 9-11% typical)  
✅ **No loyalty tax**: Existing customers get same rates as new  
✅ **Automatic rate reductions**: As LVR improves  
✅ **Transparent fees**: Clear cost structure  

### Product Differentiation:
✅ **Integrated solution**: Bridging + permanent loan together  
✅ **Real property data**: Not generic calculators  
✅ **Broker network**: 600+ Mortgage Choice brokers  
✅ **Digital tools**: App for ongoing management  

---

## UX Patterns We Can Learn From

### 1. Education-First Approach
- **Pattern**: Explain bridging finance before asking for details
- **Why it works**: Reduces anxiety, builds trust
- **Apply to our tools**: Quick Path Finder should educate, not just calculate

### 2. Real Property Addresses
- **Pattern**: Use actual addresses, not abstract inputs
- **Why it works**: Makes it concrete and real
- **Apply to our tools**: Consider property value sliders with regional context

### 3. Cost Transparency
- **Pattern**: Show all costs upfront, broken down
- **Why it works**: Builds trust, reduces surprises
- **Apply to our tools**: Show bridging costs explicitly in recommendations

### 4. Scenario Comparison
- **Pattern**: Side-by-side comparison of options
- **Why it works**: Helps users see trade-offs clearly
- **Apply to our tools**: Decision Wizard should show alternative paths

### 5. Progressive Complexity
- **Pattern**: Simple inputs → Complex calculations → Clear outputs
- **Why it works**: Users don't need to understand math
- **Apply to our tools**: Hide complexity, show insights

---

## What's Different in Our Project

| Aspect | Move Modeller | Our Tools (Phase 1) |
|--------|---------------|---------------------|
| **Audience** | Broker-assisted | Self-service consumers |
| **Depth** | Detailed financial modeling | Quick guidance → Deeper tool |
| **Timeline** | Ready to buy NOW | Exploring → Ready |
| **Commitment** | High (providing real addresses) | Low → Progressive |
| **Product** | Specific (Freedom Move) | Educational (general paths) |
| **Entry Point** | Found property already | Thinking about moving |
| **Output** | Detailed costs + broker lead | Directional recommendation |

### Our Innovation: Progressive Engagement Funnel

```
Move Modeller approach:
[Deep dive immediately] → Broker consultation

Our approach:
[Quick Path Finder 30-sec] 
    → [Decision Wizard 3-min] 
    → [Broker consultation]

Advantage: 
- Catch users earlier in journey
- Lower barrier to entry
- Build confidence progressively
- Higher conversion overall
```

---

## Technical Capabilities to Match/Exceed

### Must Have (Table Stakes):
- ✅ Scenario comparison
- ✅ Cost transparency
- ✅ Clear timeline visualization
- ✅ Mobile-responsive
- ✅ Lead capture integration

### Should Have (Competitive):
- ✅ Progressive complexity (our innovation)
- ✅ Multiple entry points (Quick Path + Wizard)
- ✅ Lower barrier (no property address required initially)
- ✅ Educational focus (build confidence)

### Could Have (Future):
- Property address lookup (Phase 2)
- Real-time market data integration
- Save/resume functionality
- Broker matching by location
- Calendar/timeline features

---

## Key Insights for Our Design

### 1. Bridging Finance is Complex
**Implication:** Need strong educational layer in our tools. Quick Path Finder should explain what bridging is, not assume knowledge.

### 2. Cost is a Major Concern
**Implication:** Show costs clearly in recommendations. "Bridging costs ~$3,500/month for 4 months = $14,000 total"

### 3. Timeline Matters
**Implication:** Decision Wizard should show timeline, not just recommendation. "Week 1-4: List property, Week 5-8: Sale expected"

### 4. Trade-offs Need Context
**Implication:** Don't just say "buy first" or "sell first" - explain WHY for their situation.

### 5. Real Numbers Build Confidence
**Implication:** Even if estimates, use real numbers. "$800k property → $320k equity available → Can buy up to $1.1M"

---

## Competitive Positioning

### Where Move Modeller Excels:
- Deep financial modeling
- Real property data
- Integrated with actual loan product
- Broker network backing

### Where We Can Differentiate:
- **Earlier in journey**: Catch explorers, not just buyers
- **Lower commitment**: No property addresses needed initially
- **Progressive engagement**: Light → Deep funnel
- **Broader appeal**: Not just bridging, all move paths
- **Educational focus**: Build confidence before broker call

### Our Unique Value Proposition:
> "Understand your moving home options in 30 seconds, get personalized guidance in 3 minutes, speak to a broker when you're ready - not before."

---

## Recommendations for Our Tools

### Quick Path Finder (Concept 04):
1. ✅ **Keep it simple** - Move Modeller requires addresses; we don't
2. ✅ **Explain bridging finance** - Many users won't know what it is
3. ✅ **Show cost ranges** - "Bridging typically costs $2,500-4,000/month"
4. ✅ **Include "Buy First with Bridging"** as option (key insight from Move Modeller)

### Decision Wizard (Concept 02):
1. ✅ **Ask about equity** - Key input from Move Modeller
2. ✅ **Calculate rough bridging costs** - Show transparency
3. ✅ **Timeline visualization** - Critical for decision-making
4. ✅ **Compare scenarios** - Buy first vs sell first vs conditional
5. ✅ **Next steps clarity** - "1. Get valuation, 2. Speak to broker, 3. Get pre-approval"

### Both Tools:
1. ✅ **Link between them** - Quick Path → "Want more detail?" → Decision Wizard
2. ✅ **Educational tooltips** - Explain terms like "bridging," "LVR," "equity"
3. ✅ **Cost transparency** - Show all costs, not just interest
4. ✅ **Broker CTA** - Clear path to human expert
5. ✅ **Trust signals** - "Based on 10,000+ successful moves" (when we have data)

---

## Questions Answered by This Analysis

### Q: What does Move Modeller do?
**A:** It's a bridging finance planning tool that helps homeowners model buying before selling, showing costs, timelines, and scenarios.

### Q: How is it different from our tools?
**A:** It's broker-assisted and requires deep commitment (property addresses). We're self-service and progressively engaging (light → deep).

### Q: What can we learn from it?
**A:** Cost transparency, scenario comparison, timeline visualization, educational approach, and the importance of bridging finance as an option.

### Q: Should we compete directly with it?
**A:** No - we complement it. We catch users earlier (exploring) and guide them toward broker conversations (where Move Modeller can be used).

### Q: What's our competitive advantage?
**A:** Progressive engagement funnel (Quick Path → Decision Wizard → Broker), lower barrier to entry, broader appeal beyond just bridging finance.

---

## Next Steps for Our Project

### Immediate:
1. ✅ **Validate bridging costs** in our recommendations ($2,500-4,000/month range)
2. ✅ **Add educational content** about bridging to Quick Path Finder
3. ✅ **Include timeline visualization** in Decision Wizard outputs
4. ✅ **Emphasize cost transparency** in both tools

### Short-term:
1. Consider adding "equity calculator" to Decision Wizard
2. Create "What is bridging finance?" explainer content
3. Design timeline visualization (Phase 1 or 2?)
4. Test if users understand "buy first" vs "sell first" terminology

### Long-term (Post-Phase 1):
1. Property address lookup integration (like Move Modeller)
2. Real-time market data
3. Actual cost calculations (vs estimates)
4. Integration with broker network

---

## Conclusion

The **Move Modeller is a successful, sophisticated tool** ($2B+ in loans) that validates our approach. Key learnings:

1. **Education matters** - Users need to understand options
2. **Cost transparency builds trust** - Show all costs upfront
3. **Scenario comparison helps decisions** - Side-by-side is powerful
4. **Timelines are critical** - Users need to see "what happens when"
5. **Broker connection is the goal** - Digital tools generate warm leads

Our **competitive advantage** is catching users earlier with lower commitment, then progressively engaging them toward a broker conversation. We're not replacing Move Modeller - we're feeding it qualified, educated leads.

**Strategic positioning:** 
- Move Modeller = "I found my dream home, can I afford bridging?"
- Our tools = "I'm thinking about moving, what are my options?"

We complement, not compete.

---

**References:**
- [Mortgage Choice Freedom Move](https://mortgagechoice.athena.com.au/move-modeller/)
- [Freedom Move Rates](https://mortgagechoice.athena.com.au/reference-rates)
- [Athena-Mortgage Choice Partnership](https://www.athena.com.au/learn/mortgage-choice-and-athena-home-loans)
- [Industry Coverage](https://www.mpamag.com/au/specialty/alternative-lending/athena-joins-bridging-revolution-with-lmg-mortgage-choice-collab/557055)
- [$2B Milestone](https://www.mpamag.com/au/news/general/mortgage-choice-freedom-hits-2-billion-milestone/532312)

**Analysis by:** AI Team Kit  
**For:** Next Home Buyer Tool Planning  
**Date:** 2026-01-08
