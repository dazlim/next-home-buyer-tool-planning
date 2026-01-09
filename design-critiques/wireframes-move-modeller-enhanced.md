# Enhanced Wireframes - Incorporating Move Modeller Patterns

**Created:** 2026-01-09  
**Based on:** Move Modeller live testing analysis  
**Tools:** Quick Path Finder + Decision Wizard  
**Platform:** WordPress (realestate.com.au/home-loans/next-home-buyer/)

---

## Design Principles from Move Modeller

✅ **Cost transparency** - Always show ranges  
✅ **Large touch targets** - 48px+ buttons  
✅ **Professional aesthetics** - Teal + Navy color scheme  
✅ **Helper text** - Every input has context  
✅ **Progress indicators** - Always visible  
✅ **Educational first** - Tooltips and explanations  
✅ **Mobile-first** - Single column on mobile  

---

## Tool 1: Quick Path Finder (Enhanced)

### Wireframe 1A: Single-Screen Input (Desktop)

```
┌─────────────────────────────────────────────────────────────────────┐
│ realestate.com.au / home loans / next-home-buyer                    │
└─────────────────────────────────────────────────────────────────────┘
                                                                       
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│                                                                   │
│               🏠 What's Your Best Path to Move Home?              │
│                                                                   │
│           Get your personalized recommendation in 30 seconds      │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │                                                           │   │
│ │  Question 1 of 3                                          │   │
│ │                                                           │   │
│ │  Do you currently own your home?                          │   │
│ │                                                           │   │
│ │  ┌──────────────────┐  ┌──────────────────┐             │   │
│ │  │                  │  │                  │             │   │
│ │  │   ✓ Yes, I do    │  │   No, I rent     │             │   │
│ │  │                  │  │                  │             │   │
│ │  └──────────────────┘  └──────────────────┘             │   │
│ │                                                           │   │
│ │  ─────────────────────────────────────────────────────    │   │
│ │                                                           │   │
│ │  Question 2 of 3                                          │   │
│ │                                                           │   │
│ │  Have you found your next property?                       │   │
│ │                                                           │   │
│ │  ○ Yes, I've found it                                     │   │
│ │  ○ I'm actively looking                                   │   │
│ │  ○ Just starting to explore                               │   │
│ │  ○ Not sure yet ← NEW                                     │   │
│ │                                                           │   │
│ │  ─────────────────────────────────────────────────────    │   │
│ │                                                           │   │
│ │  Question 3 of 3                                          │   │
│ │                                                           │   │
│ │  What's your biggest concern?                             │   │
│ │                                                           │   │
│ │  ○ Understanding bridging finance ← NEW, PROMINENT        │   │
│ │  ○ Having enough deposit                                  │   │
│ │  ○ Coordinating sell/buy timing                           │   │
│ │  ○ Not finding the right property                         │   │
│ │  ○ Managing the overall costs                             │   │
│ │  ○ Not sure yet ← NEW                                     │   │
│ │                                                           │   │
│ │                                                           │   │
│ │            ┌────────────────────────────┐                │   │
│ │            │  Get My Recommendation  →  │                │   │
│ │            └────────────────────────────┘                │   │
│ │                    (Teal button)                          │   │
│ │                                                           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│                    ⏱️ Takes 30 seconds                            │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘

     🔒 Your info stays private   |   💬 Free expert advice available
```

**Key Updates:**
- ✅ Added "Not sure yet" options (reduces abandonment)
- ✅ "Understanding bridging finance" as first concern option
- ✅ Clearer language ("Coordinating sell/buy timing")
- ✅ Trust indicators below fold
- ✅ Large card-style layout (like Move Modeller)

---

### Wireframe 1B: Results Screen (Enhanced)

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│       ✨ Your Recommended Path: Buy First with Bridging           │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │                                                           │   │
│ │   Why this works for you:                                 │   │
│ │   ✓ You've found your next home (great!)                  │   │
│ │   ✓ This secures it while you sell                        │   │
│ │   ✓ Timing is handled by the bridging loan                │   │
│ │                                                           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ─────────────────────────────────────────────────────────────    │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ ❓ What is bridging finance?                     [Tooltip]│   │
│ │                                                           │   │
│ │ A short-term loan that lets you buy your next home       │   │
│ │ before selling your current one, so you don't miss        │   │
│ │ out on the right property.                                │   │
│ │                                                           │   │
│ │ HOW IT WORKS:                                             │   │
│ │ ═══════════════════════════════════════════════════       │   │
│ │                                                           │   │
│ │ TODAY ──→ Buy new ──→ Move in ──→ Sell current ──→ Done  │   │
│ │           home        (enjoy!)   property                 │   │
│ │           (2-4 wks)              (3-6 months)             │   │
│ │                                                           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ┌───────────────────────────────────────────────────────────┐   │
│ │ 💰 TYPICAL COSTS (What to Expect)                         │   │
│ │                                                           │   │
│ │   Monthly cost:      $2,500 - 4,000                      │   │
│ │   Typical duration:  3-6 months                           │   │
│ │   ─────────────────────────────────────────               │   │
│ │   Total bridging:    $10,000 - 16,000                     │   │
│ │                                                           │   │
│ │   Plus standard buying costs (stamp duty, etc.)           │   │
│ │                                                           │   │
│ │   ✓ Works well if you have 40%+ equity available          │   │
│ │   ⚠ Requires stable income & existing property equity     │   │
│ │                                                           │   │
│ └───────────────────────────────────────────────────────────┘   │
│                                                                   │
│ ─────────────────────────────────────────────────────────────    │
│                                                                   │
│ ✅ Your next steps:                                               │
│                                                                   │
│    1. Get your current property valued                            │
│    2. Get pre-approved for bridging loan                          │
│    3. Make your offer with confidence                             │
│                                                                   │
│                                                                   │
│           ┌─────────────────────────────────────┐                │
│           │  🎯 Speak to a Broker - Free Now    │                │
│           │     (No obligation consultation)     │                │
│           └─────────────────────────────────────┘                │
│                     (Large teal button)                           │
│                                                                   │
│                                                                   │
│   Want more detail?                                               │
│   ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│   │  Decision    │ │  Compare All │ │  Calculate   │           │
│   │  Wizard  →   │ │  Scenarios → │ │  Costs  →    │           │
│   └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                   │
│                                                                   │
│   ℹ️ This recommendation is based on 3 quick questions.           │
│      For personalized advice specific to your finances,           │
│      speak to a Mortgage Choice broker.                           │
│                                                                   │
│   ┌──────────────────────────────────────────────┐               │
│   │ 📊 See Other Options We Considered   [▼]     │               │
│   └──────────────────────────────────────────────┘               │
│                   (Expandable accordion)                          │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

**Key Enhancements:**
- ✅ **Cost transparency upfront** (like Move Modeller)
- ✅ **Timeline visualization** (simple text-based)
- ✅ **Educational content** (What is bridging?)
- ✅ **Requirements shown** (40% equity, stable income)
- ✅ **Clear disclaimers** (based on limited info)
- ✅ **Progressive engagement** (links to deeper tools)
- ✅ **Prominent CTA** (Free broker consultation)

---

### Wireframe 1C: Mobile View (Results)

```
┌─────────────────────────┐
│  ☰  Home Loans          │
└─────────────────────────┘

┌─────────────────────────┐
│                         │
│    ✨ Your Path:        │
│                         │
│  Buy First with         │
│  Bridging               │
│                         │
├─────────────────────────┤
│                         │
│ Why this works:         │
│ ✓ You found your home   │
│ ✓ Secures it now        │
│ ✓ Timing handled        │
│                         │
├─────────────────────────┤
│                         │
│ ❓ What is bridging?    │
│ [Tap to expand ▼]       │
│                         │
├─────────────────────────┤
│                         │
│ 💰 Typical Costs:       │
│                         │
│ $2,500-4,000 / month    │
│ For 3-6 months          │
│ ──────────────          │
│ $10,000-16,000 total    │
│                         │
│ ✓ Need 40%+ equity      │
│                         │
├─────────────────────────┤
│                         │
│ Next Steps:             │
│ 1. Get property valued  │
│ 2. Pre-approval         │
│ 3. Make offer           │
│                         │
├─────────────────────────┤
│                         │
│ ┌─────────────────────┐ │
│ │ 🎯 Speak to Broker  │ │
│ │    (Free & Quick)   │ │
│ └─────────────────────┘ │
│   (Full width button)   │
│                         │
├─────────────────────────┤
│                         │
│ Want more detail?       │
│                         │
│ [Decision Wizard  →]    │
│ [Compare Options  →]    │
│ [Calculate Costs  →]    │
│                         │
├─────────────────────────┤
│                         │
│ ℹ️ Based on 3 questions │
│    Speak to broker for  │
│    personalized advice  │
│                         │
└─────────────────────────┘

[Scroll for other options ▼]
```

**Mobile Optimizations:**
- ✅ Single column layout
- ✅ Large tap targets (48px+)
- ✅ Expandable sections (reduce scrolling)
- ✅ Sticky CTA button (optional)
- ✅ Minimal typing required

---

## Tool 2: Decision Wizard (Enhanced)

### Wireframe 2A: Welcome Screen

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│                                                                   │
│            🧭 Let's Find Your Best Path to Move Home              │
│                                                                   │
│                                                                   │
│     We'll ask about your current property, target property,       │
│     and what matters most to you. Then we'll show you three       │
│     personalized options side-by-side.                            │
│                                                                   │
│                                                                   │
│              📊 Takes about 3 minutes                             │
│              🔒 Your info stays private (not saved)               │
│              ✨ Get scenario comparison + cost breakdown          │
│                                                                   │
│                                                                   │
│                  ┌───────────────────┐                           │
│                  │   Start Now  →    │                           │
│                  └───────────────────┘                           │
│                     (Teal button)                                 │
│                                                                   │
│                                                                   │
│              [See an Example]  |  [Already did Quick Path?]      │
│                                                                   │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

### Wireframe 2B: Question Screen (Equity Calculator)

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│  ← Back              Question 3 of 7              Skip question > │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━○  43%              │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│                                                                   │
│         About how much is your current home worth?                │
│                                                                   │
│         We'll use this to calculate your available equity         │
│                                                                   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                                                         │    │
│  │  $300K  ●━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━━━━  $3M       │    │
│  │                                                         │    │
│  │              Your estimate: $680,000                    │    │
│  │                                                         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│                                                                   │
│         ○ I'm not sure - help me estimate [Link to tool]         │
│                                                                   │
│                                                                   │
│                                                                   │
│         How much do you still owe on your mortgage?               │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                                                         │    │
│  │  $0  ●━━━━━━━●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  $680K     │    │
│  │                                                         │    │
│  │              Remaining loan: $320,000                   │    │
│  │                                                         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│         ○ I own it outright (no mortgage)                         │
│                                                                   │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ✓ Your available equity: ~$360,000                          │ │
│ │                                                             │ │
│ │   This could help you buy a property worth:                │ │
│ │   ~$900,000 - $1.2M (with bridging finance)                 │ │
│ │                                                             │ │
│ │   [Learn more about equity →]                               │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                        (Success state box)                        │
│                                                                   │
│                                                                   │
│                    ┌────────────────┐                            │
│                    │   Continue  →  │                            │
│                    └────────────────┘                            │
│                                                                   │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- ✅ **Progress bar** with percentage (like Move Modeller)
- ✅ **Large sliders** with real-time value display
- ✅ **Immediate feedback** (equity calculation shown)
- ✅ **Educational links** ("Learn more about equity")
- ✅ **Skip option** (optional question)
- ✅ **Back button** always available
- ✅ **Helper text** explains why we ask

---

### Wireframe 2C: Question Screen (Target Property - Optional Address)

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│  ← Back              Question 4 of 7                Skip question >│
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━━━━━━━━━○  57%              │
│                                                                   │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│                                                                   │
│              Have you found a specific property?                  │
│                                                                   │
│                                                                   │
│  ┌──────────────────────┐     ┌──────────────────────┐          │
│  │                      │     │                      │          │
│  │   ✓ Yes, found one   │     │  No, still looking   │          │
│  │                      │     │                      │          │
│  └──────────────────────┘     └──────────────────────┘          │
│         (Selected)                                                │
│                                                                   │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                             │ │
│ │   Great! You can enter the address or just the price:      │ │
│ │                                                             │ │
│ │   Property address (optional):                              │ │
│ │   ┌───────────────────────────────────────────────┐  🔍    │ │
│ │   │  10 Smith Street, Parramatta NSW 2150         │        │ │
│ │   └───────────────────────────────────────────────┘        │ │
│ │                  (Autocomplete dropdown)                    │ │
│ │                                                             │ │
│ │   - OR -                                                    │ │
│ │                                                             │ │
│ │   What do you expect to buy it for?                         │ │
│ │   ┌───────────────────────────────────────────────┐        │ │
│ │   │  $ 950,000                                     │        │ │
│ │   └───────────────────────────────────────────────┘        │ │
│ │            (Currency input, auto-formatted)                 │ │
│ │                                                             │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│                                                                   │
│              How much savings will you contribute?                │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  $0  ●━━━━●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  $200K        │    │
│  │                                                         │    │
│  │               Your savings: $50,000                     │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│                                                                   │
│                    ┌────────────────┐                            │
│                    │   Continue  →  │                            │
│                    └────────────────┘                            │
│                                                                   │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

**Key Features:**
- ✅ **Optional property address** (like Move Modeller)
- ✅ **Autocomplete** if address entered
- ✅ **Flexibility** (address OR price, not both required)
- ✅ **Currency formatting** (automatic)
- ✅ **Large sliders** for savings

---

### Wireframe 2D: Results Screen (Scenario Comparison)

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                                                                                   │
│                     Your Three Options - Side by Side                             │
│                                                                                   │
│     Based on your situation, here's how each approach compares:                   │
│                                                                                   │
│                                                                                   │
│ ┌─────────────────────┬─────────────────────┬─────────────────────┐             │
│ │                     │                     │                     │             │
│ │   SELL FIRST        │   BUY FIRST    ⭐   │   CONDITIONAL       │             │
│ │                     │   (BRIDGING)        │   PURCHASE          │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │ ✓ No bridging costs │ ✓ Secure dream home │ ✓ Coordinated       │             │
│ │ ✓ Clear budget      │ ✓ No temp housing   │   timing            │             │
│ │ ✓ Lower risk        │ ✓ No rush to sell   │ ✓ No bridging       │             │
│ │                     │                     │   costs             │             │
│ │ ✗ Time pressure     │ ✗ Bridging costs    │ ✗ Harder in hot     │             │
│ │ ✗ May lose dream    │ ✗ Requires equity   │   markets           │             │
│ │   property          │ ✗ Higher monthly    │ ✗ Seller must       │             │
│ │ ✗ Temp housing?     │   costs             │   agree             │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │ 📅 TIMELINE:        │ 📅 TIMELINE:        │ 📅 TIMELINE:        │             │
│ │                     │                     │                     │             │
│ │ Today               │ Today               │ Today               │             │
│ │   ↓                 │   ↓                 │   ↓                 │             │
│ │ List & sell (12-20  │ Pre-approve (2-4    │ Find property (?)   │             │
│ │ weeks)              │ weeks)              │                     │             │
│ │   ↓                 │   ↓                 │   ↓                 │             │
│ │ Find property (?)   │ Buy new (4 weeks)   │ Make conditional    │             │
│ │   ↓                 │   ↓                 │ offer               │             │
│ │ Buy new (4-6 weeks) │ Move in (2 weeks)   │   ↓                 │             │
│ │   ↓                 │   ↓                 │ List & sell (12-20  │             │
│ │ Move in             │ Sell old (8-20 wks) │ weeks)              │             │
│ │                     │   ↓                 │   ↓                 │             │
│ │ TOTAL: 16-26 weeks  │ Bridge paid off     │ Settlement (4-6     │             │
│ │                     │                     │ weeks)              │             │
│ │                     │ TOTAL: 16-30 weeks  │   ↓                 │             │
│ │                     │                     │ Move in             │             │
│ │                     │                     │                     │             │
│ │                     │                     │ TOTAL: 16-30 weeks  │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │ 💰 ESTIMATED COSTS: │ 💰 ESTIMATED COSTS: │ 💰 ESTIMATED COSTS: │             │
│ │                     │                     │                     │             │
│ │ Selling:            │ Bridging:           │ Selling:            │             │
│ │ • Agent fees: ~$18K │ • $3,500/mo × 4mo:  │ • Agent fees: ~$18K │             │
│ │ • Marketing: ~$4K   │   $14,000           │ • Marketing: ~$4K   │             │
│ │                     │                     │                     │             │
│ │ Buying:             │ Standard buying:    │ Buying:             │             │
│ │ • Stamp duty: ~$35K │ • Stamp duty: ~$35K │ • Stamp duty: ~$35K │             │
│ │ • Legal: ~$2K       │ • Legal: ~$2K       │ • Legal: ~$2K       │             │
│ │ • Moving: ~$3K      │ • Moving: ~$3K      │ • Moving: ~$3K      │             │
│ │                     │                     │                     │             │
│ │ Temp housing:       │ Standard selling:   │                     │             │
│ │ • $2-4K (maybe)     │ • Agent fees: ~$18K │                     │             │
│ │                     │ • Marketing: ~$4K   │                     │             │
│ │ ──────────────────  │ ──────────────────  │ ──────────────────  │             │
│ │ TOTAL: $62-66K      │ TOTAL: ~$76K        │ TOTAL: ~$62K        │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │ 🎯 BEST FOR:        │ 🎯 BEST FOR:        │ 🎯 BEST FOR:        │             │
│ │                     │                     │                     │             │
│ │ • Flexible timeline │ • Found dream home  │ • Balanced approach │             │
│ │ • Budget-conscious  │ • 40%+ equity       │ • Cooperative       │             │
│ │ • Low risk tolerance│ • Stable income     │   sellers           │             │
│ │                     │ • Competitive       │ • Good negotiation  │             │
│ │                     │   market            │   skills            │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │ Risk Level:         │ Risk Level:         │ Risk Level:         │             │
│ │ ⚠ Medium            │ ⚠⚠ Medium-High      │ ⚠ Medium            │             │
│ │                     │                     │                     │             │
│ ├─────────────────────┼─────────────────────┼─────────────────────┤             │
│ │                     │                     │                     │             │
│ │  [Learn More]       │  [Learn More]  ⭐    │  [Learn More]       │             │
│ │                     │  RECOMMENDED         │                     │             │
│ │                     │                     │                     │             │
│ └─────────────────────┴─────────────────────┴─────────────────────┘             │
│                                                                                   │
│                                                                                   │
│ ┌─────────────────────────────────────────────────────────────────────────────┐ │
│ │  Why we recommend "Buy First with Bridging" for you:                        │ │
│ │                                                                             │ │
│ │  ✓ You have ~$360K equity available (well above 40% threshold)              │ │
│ │  ✓ You've found a property you want (time-sensitive)                        │ │
│ │  ✓ You prioritized securing your ideal home over minimizing costs           │ │
│ │  ✓ The $14K bridging cost is manageable compared to losing your target      │ │
│ │    property                                                                 │ │
│ │                                                                             │ │
│ │  [See detailed breakdown →]                                                 │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                   │
│                                                                                   │
│ ┌─────────────────────────────────────────────────────────────────────────────┐ │
│ │                            Your Next Steps:                                  │ │
│ │                                                                             │ │
│ │  1. Get your current property professionally valued (~$300-500)              │ │
│ │  2. Speak to a Mortgage Choice broker about bridging pre-approval            │ │
│ │  3. Understand your maximum budget for the new property                      │ │
│ │  4. Make your offer with confidence                                          │ │
│ │                                                                             │ │
│ │            ┌───────────────────────────────────────────┐                    │ │
│ │            │  🎯 Book Free Broker Consultation         │                    │ │
│ │            │     Get personalized advice in 24 hours    │                    │ │
│ │            └───────────────────────────────────────────┘                    │ │
│ │                      (Large teal button)                                     │ │
│ │                                                                             │ │
│ │                                                                             │ │
│ │  [✉ Email Me This Comparison]  [🔄 Start Over]  [💬 Ask a Question]        │ │
│ │                                                                             │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                   │
│                                                                                   │
│  ⚠ IMPORTANT DISCLAIMER:                                                         │
│  These are estimates based on your inputs and typical scenarios. Your actual      │
│  costs, timeline, and best option may differ. A Mortgage Choice broker will       │
│  provide personalized advice based on your complete financial situation.          │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘
```

**Key Enhancements (from Move Modeller):**
- ✅ **Side-by-side comparison** (3 columns)
- ✅ **Timeline visualization** for each option
- ✅ **Detailed cost breakdown** (ranges, not single numbers)
- ✅ **Pros/cons** clearly listed
- ✅ **Risk levels** indicated
- ✅ **Clear recommendation** with reasoning
- ✅ **"Best for"** scenarios
- ✅ **Next steps** actionable
- ✅ **Email results** option
- ✅ **Prominent CTA**
- ✅ **Strong disclaimer** (manage expectations)

---

### Wireframe 2E: Mobile View (Scenario Comparison)

```
┌─────────────────────────────┐
│  Your Three Options         │
├─────────────────────────────┤
│                             │
│ ⭐ RECOMMENDED               │
│                             │
│ ┌─────────────────────────┐ │
│ │ BUY FIRST (BRIDGING)    │ │
│ │                         │ │
│ │ ✓ Secure dream home     │ │
│ │ ✓ No temp housing       │ │
│ │ ✓ No rush to sell       │ │
│ │                         │ │
│ │ ✗ Bridging costs (~$14K)│ │
│ │ ✗ Requires 40%+ equity  │ │
│ │                         │ │
│ │ ─────────────────────── │ │
│ │                         │ │
│ │ Timeline: 16-30 weeks   │ │
│ │ Total Cost: ~$76K       │ │
│ │ Risk: ⚠⚠ Medium-High    │ │
│ │                         │ │
│ │ [See Full Details ▼]    │ │
│ └─────────────────────────┘ │
│                             │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │ SELL FIRST              │ │
│ │                         │ │
│ │ ✓ No bridging costs     │ │
│ │ ✓ Clear budget          │ │
│ │ ✓ Lower risk            │ │
│ │                         │ │
│ │ ✗ Time pressure         │ │
│ │ ✗ May lose dream home   │ │
│ │                         │ │
│ │ Timeline: 16-26 weeks   │ │
│ │ Total Cost: ~$62K       │ │
│ │ Risk: ⚠ Medium          │ │
│ │                         │ │
│ │ [See Full Details ▼]    │ │
│ └─────────────────────────┘ │
│                             │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │ CONDITIONAL PURCHASE    │ │
│ │                         │ │
│ │ ✓ Coordinated timing    │ │
│ │ ✓ No bridging costs     │ │
│ │                         │ │
│ │ ✗ Harder in hot markets │ │
│ │ ✗ Seller must agree     │ │
│ │                         │ │
│ │ Timeline: 16-30 weeks   │ │
│ │ Total Cost: ~$62K       │ │
│ │ Risk: ⚠ Medium          │ │
│ │                         │ │
│ │ [See Full Details ▼]    │ │
│ └─────────────────────────┘ │
│                             │
├─────────────────────────────┤
│                             │
│ Why Buy First works:        │
│ ✓ $360K equity available    │
│ ✓ You found a property      │
│ ✓ Priority: secure home     │
│                             │
├─────────────────────────────┤
│                             │
│ Your Next Steps:            │
│ 1. Get property valued      │
│ 2. Pre-approval for bridge  │
│ 3. Understand max budget    │
│ 4. Make offer               │
│                             │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │ 🎯 Book Free Broker     │ │
│ │    Consultation         │ │
│ └─────────────────────────┘ │
│   (Sticky button)           │
│                             │
├─────────────────────────────┤
│                             │
│ [✉ Email Results]           │
│ [🔄 Start Over]             │
│                             │
└─────────────────────────────┘
```

**Mobile Optimizations:**
- ✅ **Vertical stacking** (3 cards, not columns)
- ✅ **Expandable details** (tap to expand full breakdown)
- ✅ **Recommended shown first**
- ✅ **Sticky CTA** button (always accessible)
- ✅ **Simplified content** (core info only, expand for more)

---

## Design System Specifications

### Color Palette (Based on Move Modeller)

```
PRIMARY COLORS:
──────────────
Teal Primary:     #00A6B2   ███  Buttons, links, accents
Teal Light:       #A7F0F4   ███  Backgrounds, hover states
Navy Dark:        #1A2940   ███  Headings, main text
Grey Dark:        #4A5568   ███  Body text
Grey Medium:      #A0AEC0   ███  Helper text
Grey Light:       #EDF2F7   ███  Backgrounds, borders
White:            #FFFFFF   ███  Cards, main background

SEMANTIC COLORS:
────────────────
Success Green:    #38A169   ███  Checkmarks, positive states
Warning Amber:    #DD6B20   ███  Cautions, considerations
Error Red:        #E53E3E   ███  Errors, critical info
Info Blue:        #3182CE   ███  Educational callouts
```

### Typography

```
FONT FAMILY:
───────────
Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
(System font stack - fast loading, excellent readability)

SCALE:
──────
H1 (Hero):        48-56px / 1.2 line-height / Bold (700)
H2 (Section):     32-36px / 1.3 line-height / Semi-bold (600)
H3 (Subsection):  24-28px / 1.4 line-height / Semi-bold (600)
Body Large:       18-20px / 1.6 line-height / Regular (400)
Body:             16-18px / 1.6 line-height / Regular (400)
Body Small:       14-16px / 1.5 line-height / Regular (400)
Caption:          12-14px / 1.4 line-height / Regular (400)

RESPONSIVE:
───────────
Desktop:  Base 18px
Tablet:   Base 17px
Mobile:   Base 16px
```

### Spacing System (8px Grid)

```
XXS:  4px    (Micro spacing)
XS:   8px    (Tight spacing)
S:    16px   (Default spacing)
M:    24px   (Section spacing)
L:    32px   (Block spacing)
XL:   48px   (Major section spacing)
XXL:  64px   (Hero spacing)
```

### Component Specifications

**Buttons:**
```
Primary (Teal):
  Height: 48px (mobile), 52px (desktop)
  Padding: 16px 32px
  Border-radius: 6px
  Font-size: 18px
  Font-weight: 600
  Hover: Darken 10%
  Active: Scale 0.98

Secondary (Outline):
  Same as primary
  Border: 2px solid #00A6B2
  Background: transparent
  Color: #00A6B2
  Hover: Background #00A6B2, Color white

Tertiary (Text):
  Height: 40px
  Padding: 12px 24px
  No background
  Color: #00A6B2
  Hover: Underline
```

**Input Fields:**
```
Height: 48px (touch-friendly)
Padding: 12px 16px
Border: 1px solid #E2E8F0
Border-radius: 6px
Font-size: 16px
Focus: Border #00A6B2, Box-shadow 0 0 0 3px rgba(0,166,178,0.1)
```

**Sliders:**
```
Track height: 6px
Thumb size: 24px × 24px
Color: #00A6B2
Active thumb: Scale 1.2
Labels: 14px, Grey medium
```

**Cards:**
```
Background: White
Border: 1px solid #E2E8F0
Border-radius: 8px
Padding: 24px
Box-shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover: Box-shadow 0 4px 12px rgba(0,0,0,0.15)
```

---

## Accessibility Considerations

✅ **WCAG 2.1 AA Compliance:**
- Color contrast ratio ≥ 4.5:1 (text)
- Color contrast ratio ≥ 3:1 (UI components)
- Touch targets ≥ 48px × 48px
- Keyboard navigation (Tab, Enter, Esc)
- Screen reader support (ARIA labels)
- Focus indicators (visible outlines)
- No time limits on interactions
- Expandable sections for overwhelming content

✅ **Mobile Accessibility:**
- Large tap targets
- Single column layout
- No horizontal scrolling
- Sticky CTA (always reachable)
- Swipe gestures optional (buttons always present)

---

## Technical Implementation Notes

### Performance Budget

```
Page Load Time:
  Desktop:  < 2s (target: 1.5s)
  Mobile:   < 3s (target: 2.5s)

Asset Sizes:
  HTML:      < 50KB
  CSS:       < 100KB
  JS:        < 200KB (minified)
  Images:    < 500KB total
  Fonts:     System fonts (0KB)

TOTAL:       < 1MB uncompressed
```

### WordPress Plugin Structure

```
wp-content/plugins/mc-next-home-buyer-tools/
├── assets/
│   ├── js/
│   │   ├── quick-path-finder.js
│   │   ├── decision-wizard.js
│   │   ├── shared-components.js
│   │   └── analytics.js
│   ├── css/
│   │   ├── quick-path-finder.css
│   │   ├── decision-wizard.css
│   │   └── shared-styles.css
│   └── images/
│       └── icons/ (SVG only)
├── includes/
│   ├── quick-path/
│   │   ├── shortcode.php
│   │   ├── recommendations.php
│   │   └── decision-matrix.php
│   ├── decision-wizard/
│   │   ├── shortcode.php
│   │   ├── questions.json
│   │   └── outcomes.php
│   ├── shared/
│   │   ├── lead-capture.php
│   │   ├── crm-integration.php
│   │   └── analytics.php
│   └── admin/
│       ├── settings.php
│       └── analytics-dashboard.php
└── mc-next-home-buyer-tools.php
```

### Key Technologies

```
Frontend:
  - Vanilla JavaScript (Quick Path Finder)
  - Vue.js 3 (Decision Wizard - state management)
  - CSS Grid + Flexbox (layouts)
  - CSS Custom Properties (theming)

Backend:
  - WordPress REST API
  - PHP 7.4+
  - MySQL (lead storage)

Integrations:
  - Google Tag Manager (analytics)
  - Mortgage Choice CRM API
  - Email service (SendGrid or similar)

Testing:
  - Jest (JS unit tests)
  - Cypress (E2E tests)
  - BrowserStack (cross-browser)
  - Lighthouse (performance)
```

---

## Next Steps

1. **Validate wireframes** with stakeholders
2. **Create high-fidelity mockups** in Figma/Sketch
3. **Build component library** (Storybook)
4. **Develop MVP** (12-week sprint)
5. **User testing** (prototype)
6. **Launch** and iterate

---

**Version:** 1.0  
**Created:** 2026-01-09  
**Status:** Ready for stakeholder review  
**Based on:** Move Modeller live testing insights
