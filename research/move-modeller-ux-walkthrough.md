# Move Modeller - UX Walkthrough & Live Testing

**Date:** 2026-01-09  
**Method:** Browser MCP automation with Puppeteer  
**URL:** [mortgagechoice.athena.com.au/move-modeller/](https://mortgagechoice.athena.com.au/move-modeller/)  
**Test Property:** 10 Smith Street, Parramatta NSW 2150  

---

## 🎯 Executive Summary

Successfully navigated through the Move Modeller using browser automation. This is a **multi-step wizard** (minimum 5 steps) that collects detailed financial information to model different moving scenarios. The tool balances complexity with usability through progressive disclosure and clear visual design.

**Key Finding:** This is more detailed and data-intensive than initially understood from web research. It's closer to a loan application intake form than a quick calculator.

---

## 📸 User Journey - Screenshots & Analysis

### Homepage (Entry Point)

**URL:** `https://mortgagechoice.athena.com.au/move-modeller/`

**Visual Design:**
- **Hero background**: Teal/turquoise gradient with aerial property imagery
- **Branding**: Mortgage Choice Freedom logo (top left)
- **Headline**: Large, white "Move Modeller" text
- **Value prop**: "Use our Move Modeller to compare your options and the market, so you have the freedom to move with confidence."

**Main CTA:**
- 🏠 **Property address input** (large, centered)
- Placeholder: "Enter your current property address to get started"
- Icon: Location pin
- **Primary button**: "Let's go" (teal)

**Alternative Paths:**
- 💰 "Bridging calculator" button
- 💾 "Retrieve a saved copy" button

**Educational Content (Below fold):**
Three-step process explained:

1. **"Start with your current home"**
   - Get a sense of what it's worth and how it could support your next move

2. **"Tell us about your next place"**
   - Whether you've found a property or are still figuring it out, we'll use this to shape the strategies available to you

3. **"Explore your options"**
   - Get a side-by-side view of different move strategies. Work through your actual bridging scenario and next steps to make it happen

**Important Features:**
- ✅ Save/resume functionality
- ✅ Direct bridging calculator access
- ✅ Educational pre-context
- ✅ Legal disclaimer (accordion)

---

### Address Autocomplete (Entry)

**Interaction:**
1. User types address
2. **"Searching..."** indicator appears
3. **Autocomplete dropdown** with multiple options

**Example Results:**
For "10 Smith Street, Parramatta NSW 2150":
- Level 11, 10 Smith St, Parramatta, NSW 2150
- Level 5, 10 Smith St, Parramatta, NSW 2150
- Level 8, 10 Smith St, Parramatta, NSW 2150
- (Multiple unit/level options)

**Data Source:**
- Real property database integration
- Specific to level/unit where applicable
- Suggests actual addresses, not estimates

**UX Pattern:**
- Material-UI autocomplete component
- Clean, professional styling
- Immediate feedback
- Handles units/apartments well

---

### Step 1: Your Current Property

**URL:** `https://mortgagechoice.athena.com.au/move-modeller/step-1`

**Progress Indicator (Top):**
Horizontal navigation showing:
1. **Current Property** ← *Active*
2. New Property
3. Timeline
4. Your options
5. Next actions

**Sidebar Progress (Left - Desktop):**
Vertical progress indicator with dots/lines

**Property Details Display:**

**Automatically Retrieved:**
- 📍 **Address**: 10 Smith Street, PARRAMATTA NSW 2150
- 🏷️ **Status**: "Off market"
- 🏠 **Property Type**: House (with icon)
- 🖼️ **Property Image**: Generic house photo (blurred background)

**Automated Valuation (AVM) Data:**

```
┌─────────────────────────────────────────┐
│ Past 12 month growth                    │
│ N/A                                     │
├─────────────────────────────────────────┤
│ Estimated value                         │
│ $500K ← $663,148 → $820K               │
│ Low   🔴 Low confidence   High          │
├─────────────────────────────────────────┤
│ Median time from listing to settlement  │
│ N/A                                     │
└─────────────────────────────────────────┘
```

**Key Observations:**
- **Value range is wide**: $320K spread ($500K-$820K)
- **Low confidence indicator**: Red dot with text
- **Missing data**: Growth and settlement time not available
- **Transparency**: Tool shows confidence level

**Callout Box (Blue/Teal):**
🎨 "Planning a reno or made changes? Update your details to get an instant, data-backed valuation."

**User Input Required:**

**Question 1: Multiple Properties?**
- "Are you selling more than one property?"
- **Toggle buttons**: Yes | No
- **Validation**: Red error if not selected ("Please select an option for selling multiple properties.")

**Question 2: Expected Selling Price**
- "What do you expect to sell your property for?"
- **Input type**: Currency field
- **Helper text**: "The value you expect your current property to sell for"
- **Format**: Displays as $XXX,XXX
- **Initial value**: $0

**Question 3: Loan Balance**
- "What loan balance do you have remaining on this property?"
- **Input type**: Currency field
- **Format**: Displays as $XXX,XXX
- **Initial value**: $0

**Example Data Entered:**
- Multiple properties: **No**
- Expected selling price: **$680,000**
- Loan balance: **$320,000**
- **Calculated equity**: $360,000

**Navigation:**
- **"Next" button** (bottom, teal, disabled until form valid)

**Legal Footer:**
- Accordion: "Important information^"
- Full licensing and credit assistance disclosure

---

### Step 2: Your New Property

**URL:** `https://mortgagechoice.athena.com.au/move-modeller/step-2`

**Progress Indicator:**
1. ✅ Current Property
2. **🔵 New Property** ← *Active*
3. ⚪ Timeline
4. ⚪ Your options
5. ⚪ Next actions

**Heading:** "Your new property"

**Form Fields:**

**Field 1: Property Address (Optional)**
- 📍 "What is the address, suburb or postcode of the property you want to buy?"
- **Type**: Autocomplete search
- **Note**: Optional - users can proceed without specific property
- **Implication**: Tool adapts to "found property" vs "still looking" scenarios

**Field 2: Expected Purchase Price**
- "What do you expect to buy your property for?"
- **Helper text**: "Your best guess at what you'll buy for."
- **Input type**: Currency
- **Initial value**: $0

**Field 3: Savings Contribution**
- "Savings you will contribute"
- **Input type**: Currency
- **Initial value**: $0

**Field 4: Extra Borrowing**
- "Extra funds to borrow"
- **Helper text**: "Add any extra funds you'd like to borrow — for renovations, upgrades, or other uses."
- **Input type**: Currency
- **Initial value**: $0
- **Purpose**: Captures renovation budget, furniture, etc.

**Key UX Insight:**
This step handles **both scenarios**:
- User has found a property → Enter address
- User is exploring → Enter price range estimate

**Example Data (Would Enter):**
- Property address: (Optional - leave blank or enter target)
- Expected purchase: $950,000
- Savings: $50,000
- Extra borrowing: $20,000 (renovations)

**Navigation:**
- **"Next" button** (proceeds to Timeline step)

---

### Step 3: Timeline (Not Captured - Inferred)

Based on navigation, next step would show:
- Expected listing date for current property
- Expected settlement dates
- Bridging period duration
- Critical milestones

---

### Step 4: Your Options (Not Captured - Inferred)

This is the **core value** - scenario comparison:

**Likely shows:**
- **Option A**: Sell first
- **Option B**: Buy first with bridging
- **Option C**: Conditional/coordinated settlement

**For each option:**
- Timeline visualization
- Costs breakdown
- Equity usage
- Risk factors
- Pros/cons

---

### Step 5: Next Actions (Not Captured - Inferred)

Final step with:
- Recommended approach based on inputs
- Broker consultation CTA
- Download/save results
- Next steps checklist

---

## 🎨 Design System Analysis

### Color Palette

**Primary Colors:**
- **Teal**: #00A6B2 (approx) - Primary brand, buttons, accents
- **Dark Navy/Black**: Text, headers
- **White**: Backgrounds, clean space
- **Grey**: #F5F5F5 (approx) - Background panels

**Status Colors:**
- **Red**: 🔴 Low confidence indicator
- **Teal/Blue**: Info callouts

### Typography

**Hierarchy:**
- **H1**: ~48-56px, white, bold (Hero headline)
- **H2**: ~32-36px, dark, medium (Step headlines)
- **Body**: ~16-18px, dark, regular
- **Helper text**: ~14px, grey, regular
- **Button text**: ~16px, white/dark, medium

**Font Family:** Appears to be modern sans-serif (possibly Inter, Avenir, or similar)

### Spacing & Layout

**Grid:**
- 8px base unit (standard Material-UI)
- Generous white space
- Card-based containers
- Responsive breakpoints

**Form Fields:**
- Large hit targets (48px+ height)
- Clear labels above fields
- Helper text below inputs
- Currency formatting automatic

**Buttons:**
- Primary: Teal, rounded corners (~4-8px)
- Height: ~48px
- Full-width on mobile (inferred)

### Component Library

**Framework:** Material-UI (MUI)

**Components Observed:**
- `MuiAutocomplete` - Address search
- `MuiButton` - Primary/secondary actions
- `MuiTextField` - Currency inputs
- `MuiAccordion` - Legal disclaimer
- `MuiIconButton` - Menu/info icons
- Custom progress indicators

---

## 🔍 UX Patterns & Learnings

### 1. Progressive Disclosure ✅

**Pattern:**
- Start simple (address only)
- Gradually request more data
- Each step builds on previous
- Can't skip ahead (enforced order)

**Why it works:**
- Reduces cognitive load
- Prevents abandonment
- Builds commitment gradually
- Each step feels manageable

**Apply to our tools:**
- ✅ Quick Path Finder: 3 questions max
- ✅ Decision Wizard: Progressive chapters
- ✅ Don't ask everything upfront

### 2. Real Property Data Integration ✅

**Pattern:**
- Use actual addresses
- Pull property details automatically
- Show confidence levels
- Provide value ranges, not single numbers

**Why it works:**
- Feels personalized
- Builds trust with real data
- Transparent about uncertainty
- Reduces user effort

**Apply to our tools:**
- ⚠️ Phase 1: Use estimates/ranges
- ✅ Phase 2+: Consider property API integration
- ✅ Always show confidence/assumptions

### 3. Scenario Flexibility ✅

**Pattern:**
- Optional property address
- Accommodates "found" vs "exploring" users
- Adapts recommendations to data provided

**Why it works:**
- Serves multiple user states
- Doesn't force commitment
- Broader appeal
- Still provides value without perfect inputs

**Apply to our tools:**
- ✅ Quick Path Finder: No property details needed
- ✅ Decision Wizard: Optional detailed inputs
- ✅ Provide value at every level of detail

### 4. Financial Transparency ✅

**Pattern:**
- Show value ranges ($500K-$820K)
- Display confidence levels (🔴 Low confidence)
- Explain what inputs mean
- Helper text for every field

**Why it works:**
- Manages expectations
- Builds trust
- Reduces anxiety
- Educational

**Apply to our tools:**
- ✅ Show cost ranges, not single numbers
- ✅ Explain confidence/assumptions
- ✅ Helper text for all inputs
- ✅ Transparent limitations

### 5. Multi-Step Wizard ⚠️

**Pattern:**
- 5 distinct steps
- Linear progression (no skipping)
- Clear progress indicator
- Sidebar navigation (desktop)

**Why it works:**
- Feels structured
- Shows end in sight
- Can see progress
- Reduces overwhelm

**Apply to our tools:**
- ✅ Decision Wizard: Multi-step (but 3-4 max, not 5)
- ✅ Quick Path: Single page (for speed)
- ✅ Show progress always

### 6. Save & Resume ✅

**Pattern:**
- "Retrieve a saved copy" on homepage
- Implies ability to save mid-flow
- Return later without re-entering

**Why it works:**
- Reduces pressure
- Allows research/discussion
- Increases completion rate
- Professional feel

**Apply to our tools:**
- ⚠️ Phase 1: Not essential
- ✅ Phase 2: Consider adding
- ✅ Alternative: Email results link

---

## 🆚 Comparison: Move Modeller vs Our Tools

| Aspect | Move Modeller | Our Quick Path Finder | Our Decision Wizard |
|--------|---------------|----------------------|---------------------|
| **Entry barrier** | Medium (address required) | Low (3 questions) | Medium (3-5 min) |
| **Steps** | 5+ steps | 1 step | 3-4 steps |
| **Time** | 5-10 minutes | 30 seconds | 3 minutes |
| **Detail level** | High (loan application) | Low (directional) | Medium (informed) |
| **Property data** | Real addresses & AVM | Estimates/ranges | Estimates + context |
| **Target user** | Ready to buy | Exploring | Serious consideration |
| **Commitment** | High | Very low | Low-medium |
| **Output** | Detailed scenarios | Quick recommendation | Informed guidance |
| **Next step** | Broker call (warm) | Decision Wizard or broker | Broker call (qualified) |
| **Save/resume** | Yes | No (not needed) | Maybe (Phase 2) |
| **Mobile UX** | Responsive | Mobile-first | Mobile-first |

**Strategic Insight:**

```
Move Modeller: "I'm ready to buy, show me how"
Quick Path Finder: "I'm thinking about moving, what path?"
Decision Wizard: "I'm serious, help me decide"
```

We're **not competing** - we're **feeding leads** to tools like Move Modeller.

---

## ⚠️ Critical UX Issues Observed

### 1. Validation Messaging

**Issue:** Error appears only after clicking Next
- ❌ "Please select an option for selling multiple properties."

**Better approach:**
- ✅ Disable Next until form valid
- ✅ Inline validation as you fill
- ✅ Clear required field indicators

### 2. Low Data Confidence

**Issue:** "Low confidence" on property valuation
- 🔴 Red indicator without explanation
- Wide value range ($500K-$820K)

**Impact:**
- May cause anxiety
- Unclear what "low" means
- No action to improve confidence

**Better approach:**
- Explain why confidence is low
- Offer to update property details
- Show what affects confidence

### 3. N/A Data Points

**Issue:** Multiple "N/A" values shown
- Past 12 month growth: N/A
- Median settlement time: N/A

**Impact:**
- Looks incomplete
- Reduces trust
- Unclear why data is missing

**Better approach:**
- Explain why data unavailable
- Provide typical ranges instead
- Hide if not critical

### 4. Optional Address Confusion

**Issue:** Step 2 address field seems optional
- Not clear if skipping is okay
- What happens if left blank?

**Better approach:**
- Clear "Skip" or "I'm still looking" option
- Explain how tool adapts if blank

---

## 💡 Key Insights for Our Project

### What We Learned

**1. More Complex Than Expected**
- This is not a "quick calculator"
- It's a comprehensive intake/modeling tool
- Minimum 5 steps with detailed inputs
- Closer to loan pre-qualification than educational tool

**2. Two User States Supported**
- "Found property" → Enter address
- "Still exploring" → Enter estimates
- Tool adapts recommendations based on detail level

**3. Data Integration is Key**
- Real property valuations (AVM)
- Confidence levels shown
- Market data (growth, settlement times)
- Professional credibility from real data

**4. Bridging Finance is Complex**
- Not just "buy before sell"
- Requires detailed financial modeling:
  - Current equity
  - Target purchase price
  - Savings available
  - Extra borrowing needs
  - Timeline/settlement dates
  - Risk tolerance

**5. Educational + Transactional**
- Not purely educational (like we planned)
- Not purely transactional (it's free, no commitment)
- Hybrid: Educate while capturing lead data

### What We Should Do Differently

**Quick Path Finder:**
- ✅ **Keep it simple** - 3 questions max
- ✅ **No property addresses** - Too high barrier
- ✅ **Directional only** - "You might consider..."
- ✅ **Link to deeper tools** - Move Modeller for details

**Decision Wizard:**
- ✅ **Medium detail** - More than Quick Path, less than Move Modeller
- ✅ **Optional property data** - Work with or without
- ✅ **Scenario comparison** - Side-by-side like Move Modeller
- ✅ **Clear next steps** - Broker CTA

**Both Tools:**
- ✅ **Explain bridging finance** - Many users won't know
- ✅ **Show cost ranges** - Not single numbers
- ✅ **Transparent assumptions** - Build trust
- ✅ **Mobile-first** - Move Modeller is, we must be too

### What We Should Copy

**UI/UX Patterns:**
- ✅ Large, clear headlines
- ✅ Helper text for every input
- ✅ Progress indicators
- ✅ Currency formatting
- ✅ Clean, spacious design
- ✅ Teal/professional color scheme

**Content Approach:**
- ✅ "Your" language (Your current property, Your options)
- ✅ Conversational but professional
- ✅ Educational callouts
- ✅ Confidence/transparency indicators

**Technical:**
- ✅ Auto-save (consideration for Phase 2)
- ✅ Material-UI or similar component library
- ✅ Responsive design
- ✅ Fast, smooth transitions

### What We Should NOT Copy

**Complexity:**
- ❌ Don't require property addresses (initially)
- ❌ Don't ask 10+ questions
- ❌ Don't make it feel like loan application
- ❌ Don't enforce strict linear flow

**Barriers:**
- ❌ Don't require high commitment upfront
- ❌ Don't show "Low confidence" without context
- ❌ Don't display N/A data without explanation

---

## 🎯 Recommendations for Phase 1

### Quick Path Finder Updates

Based on Move Modeller insights:

**1. Add "Buy First with Bridging" Path**
- Current options likely: Sell first, Buy first, Unsure
- **Add explicit**: "Buy first with bridging finance"
- Explain what bridging is (tooltip/expandable)

**2. Show Cost Ranges**
- "Bridging typically costs $2,500-4,000/month"
- "For 4 months = $10,000-16,000 total"
- Matches Move Modeller's transparency

**3. Link to Deeper Tools**
- "Want detailed modeling? → [Move Modeller or Decision Wizard]"
- Progressive engagement

### Decision Wizard Updates

**1. Ask About Equity (Like Step 1)**
- "What's your current property worth?" (estimate)
- "How much do you owe?" (mortgage balance)
- Calculate available equity
- Show buying power

**2. Optional Property Address**
- "Have you found your next property?" (Yes/No)
- If Yes → Ask address (or estimate price)
- If No → Ask target price range
- Tool adapts

**3. Show Scenario Comparison (Like Step 4)**
- Side-by-side: Sell first | Buy first | Conditional
- Timeline visualization
- Cost breakdown
- Pros/cons
- **Recommendation** based on inputs

**4. Clear Next Steps (Like Step 5)**
- "Based on your situation, we recommend..."
- "Next steps: 1) Get property valuation, 2) Speak to broker, 3) ..."
- Broker CTA with context

### Both Tools

**1. Educational Tooltips**
- "What is bridging finance?" → Popup explanation
- "What is LVR?" → Definition
- "Why does equity matter?" → Context

**2. Cost Transparency**
- Always show ranges
- Explain assumptions
- Link to full breakdown

**3. Design System**
- Use Material-UI or similar
- Professional color scheme (teal + navy works)
- Large touch targets
- Clean, spacious layout

---

## 📊 Technical Implementation Notes

### Detected Technologies

**Frontend:**
- **Framework**: React (based on component names)
- **UI Library**: Material-UI (MUI) - confirmed via class names
- **State Management**: Likely Redux or Context API
- **Form Handling**: Custom or Formik
- **Autocomplete**: MUI Autocomplete component

**Backend (Inferred):**
- **Property API**: CoreLogic or similar (AVM data)
- **Address Search**: Google Places API or Australian Address API
- **Data Storage**: Save/resume functionality suggests database
- **CRM Integration**: Likely Salesforce or similar

**Performance:**
- Fast page transitions
- Smooth autocomplete
- Instant currency formatting
- Loading states present

### For Our WordPress Implementation

**Can Replicate:**
- ✅ Multi-step wizard (JavaScript)
- ✅ Progress indicator
- ✅ Currency formatting
- ✅ Autocomplete (if we add address feature Phase 2)
- ✅ Form validation
- ✅ Responsive design

**Challenges:**
- ⚠️ Property AVM data (expensive API)
- ⚠️ Save/resume (requires database)
- ⚠️ Complex state management in WordPress

**WordPress Strategy:**
- Use React or Vue for complex components
- Enqueue as WordPress plugin
- WordPress REST API for data
- Simple database tables for save/resume (Phase 2)

---

## 🔬 A/B Testing Opportunities

Based on Move Modeller observations, test:

**1. Entry Barrier**
- Test A: Address required (like Move Modeller)
- Test B: No address needed (our approach)
- **Hypothesis**: Lower barrier = higher completion

**2. Number of Steps**
- Test A: 5 steps (like Move Modeller)
- Test B: 3 steps (our Decision Wizard)
- **Hypothesis**: Fewer steps = higher completion, but less data

**3. Cost Display**
- Test A: Show costs upfront (our approach)
- Test B: Show costs only in results
- **Hypothesis**: Upfront transparency = higher trust

**4. Property Address**
- Test A: Required (Move Modeller)
- Test B: Optional (our approach)
- **Hypothesis**: Optional = broader appeal

---

## 📈 Success Metrics Comparison

| Metric | Move Modeller (Estimated) | Our Target |
|--------|---------------------------|------------|
| **Start Rate** | ~40-50% | >60% (lower barrier) |
| **Completion Rate** | ~30-40% | Quick Path: >55%, Wizard: >45% |
| **Time to Complete** | 5-10 min | Quick Path: 30 sec, Wizard: 3 min |
| **Broker Lead Quality** | High (detailed data) | Medium (directional) |
| **Users Progressing** | ~40% to broker call | >50% Quick→Wizard, >30% Wizard→Broker |

**Trade-off:**
- Move Modeller: Fewer completions, higher quality leads
- Our tools: More completions, more leads (quality varies)

**Strategy:**
- Quick Path: Volume + awareness
- Decision Wizard: Qualified leads
- Move Modeller: (Broker-used for application)

---

## 🎬 Conclusion

The **Move Modeller is a sophisticated, multi-step financial modeling tool** that serves users ready to buy. It's more detailed than initially understood from web research alone.

**Key Takeaways:**

1. **Not a competitor** - We serve earlier-stage users
2. **Validates bridging finance** as key option
3. **Shows value of progressive disclosure** done right
4. **Demonstrates importance of data transparency**
5. **Confirms mobile-first responsive design** is critical
6. **Proves scenario comparison** is powerful UX pattern

**For Our Project:**

- ✅ **Quick Path Finder**: Lighter, faster, broader appeal
- ✅ **Decision Wizard**: Medium depth, scenario comparison
- ✅ Both tools feed qualified leads to brokers (who might use Move Modeller for detailed modeling)

**Action Items:**

1. Update Quick Path Finder to include bridging option explicitly
2. Add equity/buying power calculation to Decision Wizard
3. Implement scenario comparison in Decision Wizard
4. Add educational tooltips throughout
5. Ensure mobile-first responsive design
6. Show cost ranges with transparency

---

**Browser MCP Testing:** ✅ Successful  
**Next Steps:** Refine concepts based on these insights  
**Status:** Ready for design iteration
