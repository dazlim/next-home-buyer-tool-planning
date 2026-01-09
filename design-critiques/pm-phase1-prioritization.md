# Product Manager: Phase 1 Feature Prioritization

**Role**: Product Manager Specialist  
**Date**: 2026-01-09  
**Context**: Move Modeller analysis + Phase 1 12-week timeline  
**Objective**: Prioritize features for Quick Path Finder & Decision Wizard  

---

## Executive Summary

Based on the Move Modeller live testing analysis, I'm recommending **strategic enhancements** to both Phase 1 tools that will significantly improve lead quality and user trust. The analysis revealed that **cost transparency** and **bridging finance education** are critical success factors we initially underweighted.

**Key Recommendation**: Add essential features from Move Modeller while maintaining our strategic differentiation (speed, lower barrier, earlier funnel positioning).

**Impact**: Expected to increase lead quality by 20-30% and completion rates by 15-25%.

---

## Decision Framework Applied

| Criteria | Weight | How Measured |
|----------|--------|--------------|
| **User Value** | 30% | Does it solve core user problem? |
| **User Experience** | 25% | Does it improve engagement/trust? |
| **Technical Feasibility** | 20% | Can we build in 12 weeks? |
| **Business Impact** | 15% | Will it improve lead quality? |
| **Differentiation** | 10% | Does it set us apart? |

**Scoring**: 1-10 scale, weighted total determines priority

---

## Business Context

### Success Metrics (Targets)

| Metric | Quick Path Finder | Decision Wizard |
|--------|------------------|----------------|
| **Completion Rate** | >55% | >45% |
| **Lead Generation** | 50+ leads/week (combined) | - |
| **Lead Quality** | >3.5/5 broker rating | >3.5/5 broker rating |
| **Tool-to-Appointment** | >40% | >40% |
| **CTA Click Rate** | >30% | >30% |

### Timeline Constraint

**12 weeks total:**
- Weeks 1-2: Setup + Design
- Weeks 3-8: Development
- Weeks 9-10: Testing
- Weeks 11-12: Launch prep

---

## Phase 1: MoSCoW Prioritization

### Tool 1: Quick Path Finder

#### MUST HAVE (Non-negotiable for Phase 1)

##### Feature 1.1: Core 3-Question Flow ⭐⭐⭐⭐⭐

**User Story:**
> As a homeowner exploring moving options  
> I want to answer 3 quick questions  
> So that I can get an immediate recommendation in under 30 seconds

**Acceptance Criteria:**
- [ ] Single-screen experience (no page transitions)
- [ ] Question 1: Current homeowner status (Yes/No)
- [ ] Question 2: Property search status (Found/Looking/Exploring)
- [ ] Question 3: Biggest concern (6 options including bridging)
- [ ] Form validation (all questions required)
- [ ] Results appear instantly (<500ms)
- [ ] Mobile-responsive (works on 320px+ screens)

**Why MUST HAVE:**
- This IS the core product
- Without this, tool has no value
- Technical foundation for everything else

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 10/10 | Core problem solved |
| UX | 10/10 | Simple, fast, effective |
| Technical | 10/10 | Straightforward implementation |
| Business | 10/10 | Enables lead generation |
| Differentiation | 9/10 | Faster than competitors |
| **WEIGHTED TOTAL** | **10/10** | **Must Have** |

---

##### Feature 1.2: Cost-Transparent Results (Move Modeller Pattern) ⭐⭐⭐⭐⭐

**User Story:**
> As a user receiving a bridging recommendation  
> I want to see realistic cost estimates upfront  
> So that I can make an informed decision without surprises

**Acceptance Criteria:**
- [ ] Show cost range (not single number): "$2,500-4,000/month"
- [ ] Show typical duration: "3-6 months"
- [ ] Calculate total: "$10,000-16,000 total"
- [ ] Include requirements: "Works well if you have 40%+ equity"
- [ ] Show warnings: "Requires stable income"
- [ ] Link to full cost breakdown

**Why MUST HAVE (Move Modeller Insight):**
- Move Modeller shows costs immediately - users expect it
- Transparency builds trust (critical for lead quality)
- Prevents broker call surprises (improves conversion)
- Industry-standard pattern (not showing costs looks unprofessional)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 9/10 | Critical for informed decision |
| UX | 9/10 | Builds trust, manages expectations |
| Technical | 9/10 | Static content, easy implementation |
| Business | 9/10 | Improves lead quality significantly |
| Differentiation | 7/10 | Table stakes (Move Modeller has it) |
| **WEIGHTED TOTAL** | **8.9/10** | **Must Have** |

**Priority Change:** Upgraded from "Should Have" to "Must Have" based on Move Modeller

---

##### Feature 1.3: Educational Bridging Content ⭐⭐⭐⭐⭐

**User Story:**
> As a user unfamiliar with bridging finance  
> I want a clear explanation of how it works  
> So that I can confidently explore this option

**Acceptance Criteria:**
- [ ] "What is bridging finance?" section
- [ ] Simple timeline visualization (text-based)
- [ ] "How it works" 3-step explanation
- [ ] Tooltip icon ⓘ for inline definitions
- [ ] Link to detailed guide
- [ ] Works for all recommendations (not just bridging)

**Why MUST HAVE (Move Modeller Insight):**
- Many users don't know what bridging is
- Education builds trust before broker call
- Increases likelihood of booking consultation
- Move Modeller succeeds because it educates first

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 9/10 | Reduces anxiety, enables decisions |
| UX | 8/10 | Educational, not overwhelming |
| Technical | 9/10 | Content only, minimal dev |
| Business | 8/10 | Improves lead quality |
| Differentiation | 8/10 | Many competitors skip education |
| **WEIGHTED TOTAL** | **8.6/10** | **Must Have** |

**Priority Change:** Upgraded from "Should Have" to "Must Have" based on Move Modeller

---

##### Feature 1.4: Primary CTA - Broker Consultation ⭐⭐⭐⭐⭐

**User Story:**
> As a user who received a recommendation  
> I want to easily speak to a broker  
> So that I can get personalized advice

**Acceptance Criteria:**
- [ ] Prominent button: "Speak to a Broker - Free Consultation"
- [ ] Shows value prop: "No obligation, free advice"
- [ ] Opens lead capture form (modal overlay)
- [ ] Form fields: First name, email, phone, best time to contact
- [ ] Form validation (email format, phone format)
- [ ] Success message: "We'll contact you within 24 hours"
- [ ] Confirmation email sent within 5 minutes
- [ ] CRM integration (automatic submission)
- [ ] Analytics tracking (button click, form submit, form abandon)

**Why MUST HAVE:**
- This is the business goal (lead generation)
- Without this, no leads = no business value
- Critical for measuring success

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 8/10 | Provides next step |
| UX | 9/10 | Clear, simple, expected |
| Technical | 7/10 | CRM integration required |
| Business | 10/10 | Core business objective |
| Differentiation | 6/10 | Standard feature |
| **WEIGHTED TOTAL** | **8.3/10** | **Must Have** |

---

##### Feature 1.5: Progressive Engagement Links ⭐⭐⭐⭐

**User Story:**
> As a user who wants more detail before booking a broker  
> I want to explore deeper tools  
> So that I can become more informed

**Acceptance Criteria:**
- [ ] "Want more detail?" section below results
- [ ] Link: "Decision Wizard →" (opens Decision Wizard)
- [ ] Link: "Compare All Scenarios →" (expands alternatives)
- [ ] Link: "Calculate Costs →" (external calculator or future tool)
- [ ] Analytics tracking (click-through rates)
- [ ] No dead-end experiences

**Why MUST HAVE:**
- Progressive engagement is core strategy
- Without this, users who aren't ready bounce
- Creates funnel: Quick Path → Decision Wizard → Broker

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 8/10 | Provides options, no pressure |
| UX | 9/10 | Choice reduces abandonment |
| Technical | 9/10 | Simple links, minimal dev |
| Business | 8/10 | Keeps users engaged |
| Differentiation | 9/10 | Progressive engagement unique |
| **WEIGHTED TOTAL** | **8.5/10** | **Must Have** |

---

#### SHOULD HAVE (Phase 1 if time permits)

##### Feature 1.6: Alternative Paths Expandable ⭐⭐⭐⭐

**User Story:**
> As a user curious about other options  
> I want to see what else we considered  
> So that I can validate the recommendation

**Acceptance Criteria:**
- [ ] "See other options we considered" accordion (collapsed by default)
- [ ] Shows 2-3 alternative paths
- [ ] Each with: Title, pros/cons, cost, risk, "Learn More" link
- [ ] Ranked (Gold/Silver/Bronze medals)
- [ ] Mobile-friendly (stacks vertically)

**Effort:** Low (content display only)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 7/10 | Validates decision, reduces doubt |
| UX | 8/10 | Optional, doesn't overwhelm |
| Technical | 9/10 | Simple accordion component |
| Business | 6/10 | May delay broker call |
| Differentiation | 7/10 | Transparency is good |
| **WEIGHTED TOTAL** | **7.3/10** | **Should Have** |

---

##### Feature 1.7: "Not Sure Yet" Options ⭐⭐⭐

**User Story:**
> As a user who's uncertain about my answers  
> I want a "Not sure yet" option  
> So that I can still get value without guessing

**Acceptance Criteria:**
- [ ] Add "Not sure yet" to Question 2 (property search status)
- [ ] Add "Not sure yet" to Question 3 (biggest concern)
- [ ] Adjust recommendation logic for uncertain users
- [ ] Show broader guidance instead of specific path
- [ ] Encourage Decision Wizard for better recommendations

**Effort:** Medium (requires logic updates)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 7/10 | Reduces pressure, allows exploration |
| UX | 8/10 | More inclusive |
| Technical | 7/10 | Requires logic adjustments |
| Business | 6/10 | Less specific = lower quality leads |
| Differentiation | 6/10 | Standard usability practice |
| **WEIGHTED TOTAL** | **6.9/10** | **Should Have** |

---

#### COULD HAVE (Phase 2)

##### Feature 1.8: Social Proof ⭐⭐⭐

**User Story:**
> As a user unsure if this recommendation is right  
> I want to see if others like me chose this path  
> So that I feel more confident

**Example:** "Users like you (found property, flexible timeline) chose Buy First 68% of the time"

**Why Phase 2:**
- Requires data collection first
- Need statistically significant sample
- Can launch without it

---

##### Feature 1.9: Email Results ⭐⭐

**User Story:**
> As a user who wants to save my recommendation  
> I want to email it to myself  
> So that I can review it later

**Why Phase 2:**
- Tool is 30 seconds - screenshot is easy alternative
- Email infrastructure required
- Not critical for lead generation
- Can add after validating demand

---

### Tool 2: Decision Wizard

#### MUST HAVE (Non-negotiable for Phase 1)

##### Feature 2.1: Equity Calculator (Move Modeller Pattern) ⭐⭐⭐⭐⭐

**User Story:**
> As a homeowner considering bridging finance  
> I want to know how much equity I have available  
> So that I can understand my buying power

**Acceptance Criteria:**
- [ ] Question: "About how much is your current home worth?"
- [ ] Slider input ($300K - $3M) with real-time display
- [ ] Question: "How much do you still owe on your mortgage?"
- [ ] Slider input ($0 - property value) with real-time display
- [ ] Option: "I own it outright (no mortgage)"
- [ ] Option: "I'm not sure - help me estimate" → Link to valuation tool
- [ ] Calculate equity: Property value - Loan balance
- [ ] Display result: "Your available equity: ~$360,000"
- [ ] Calculate buying power: "You could buy up to: $900K-$1.2M (with bridging)"
- [ ] Educational link: "Learn more about equity →"
- [ ] Success state (green box) when calculation complete

**Why MUST HAVE (Move Modeller Insight):**
- Move Modeller starts with this - it's fundamental
- Users need to know if bridging is even feasible
- Validates recommendations (builds trust)
- Personalizes the experience significantly
- Technical foundation for scenario comparison

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 10/10 | Critical for informed decision |
| UX | 9/10 | Immediate personalization |
| Technical | 8/10 | Simple math, moderate UI |
| Business | 9/10 | Significantly improves lead quality |
| Differentiation | 9/10 | Most tools don't calculate this |
| **WEIGHTED TOTAL** | **9.2/10** | **Must Have - Highest Priority** |

**Priority Change:** This is a NEW feature, added based on Move Modeller analysis

---

##### Feature 2.2: Scenario Comparison (Side-by-Side) ⭐⭐⭐⭐⭐

**User Story:**
> As a user who completed the wizard  
> I want to see all my options side-by-side  
> So that I can make an informed comparison

**Acceptance Criteria:**
- [ ] 3-column layout (desktop): Sell First | Buy First | Conditional
- [ ] Vertical cards (mobile): Stacked, recommended first
- [ ] Each scenario shows:
  - [ ] Pros (✓) and Cons (✗)
  - [ ] Timeline (text-based visualization)
  - [ ] Estimated cost range
  - [ ] Risk level (⚠ symbols)
  - [ ] "Best for" scenarios
  - [ ] "Learn More" expandable
- [ ] One scenario marked "⭐ RECOMMENDED"
- [ ] Recommendation reasoning shown below
- [ ] Responsive design (works on all screens)

**Why MUST HAVE (Move Modeller Insight):**
- This is Move Modeller's core value proposition
- Side-by-side enables informed decision-making
- Justifies 3-minute time investment
- Dramatically improves lead quality (informed users)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 10/10 | Core value delivered |
| UX | 9/10 | Clear comparison, empowering |
| Technical | 7/10 | Complex layout, responsive challenge |
| Business | 10/10 | Improves lead quality significantly |
| Differentiation | 10/10 | Most tools show one option only |
| **WEIGHTED TOTAL** | **9.3/10** | **Must Have - Highest Priority** |

**Priority Change:** Elevated from "Should Have" to "Must Have" based on Move Modeller

---

##### Feature 2.3: Timeline Visualization (Per Scenario) ⭐⭐⭐⭐⭐

**User Story:**
> As a user comparing options  
> I want to see how long each path takes  
> So that I can choose based on my timeline needs

**Acceptance Criteria:**
- [ ] Text-based timeline for each scenario
- [ ] Key milestones: Today → Pre-approve → Buy → Move → Sell → Complete
- [ ] Estimated weeks for each phase
- [ ] Total timeline shown
- [ ] Clear start and end points
- [ ] Mobile-friendly (vertical or horizontal scroll)

**Why MUST HAVE (Move Modeller Insight):**
- Timeline is a top concern for users (from Q3 analysis)
- Visual timeline reduces overwhelm
- Helps users understand realistic expectations
- Move Modeller shows this - table stakes

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 9/10 | Reduces anxiety, manages expectations |
| UX | 8/10 | Visual, easy to understand |
| Technical | 9/10 | Text-based, simple implementation |
| Business | 8/10 | Improves lead quality |
| Differentiation | 8/10 | Many competitors don't show timeline |
| **WEIGHTED TOTAL** | **8.5/10** | **Must Have** |

---

##### Feature 2.4: Detailed Cost Breakdown (Per Scenario) ⭐⭐⭐⭐⭐

**User Story:**
> As a user evaluating moving options  
> I want to see a realistic cost breakdown  
> So that I can budget and plan accordingly

**Acceptance Criteria:**
- [ ] Cost breakdown for each scenario:
  - [ ] Bridging finance (if applicable): Monthly × Duration = Total
  - [ ] Stamp duty (estimate based on price)
  - [ ] Legal fees range
  - [ ] Agent fees (selling)
  - [ ] Marketing costs
  - [ ] Moving costs
  - [ ] Temporary housing (if applicable)
- [ ] Grand total per scenario
- [ ] Ranges shown (not single numbers)
- [ ] Disclaimer: "These are estimates based on typical scenarios"
- [ ] Link to detailed cost guide
- [ ] State-based stamp duty (if we can detect location)

**Why MUST HAVE (Move Modeller Insight):**
- Cost is the #1 concern (from Question 3 data)
- Transparency builds trust (critical for lead quality)
- Prevents broker call surprises
- Industry-standard pattern (Move Modeller has it)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 10/10 | Critical for decision-making |
| UX | 8/10 | Comprehensive, may overwhelm some |
| Technical | 8/10 | Requires calculation logic |
| Business | 9/10 | Improves lead quality significantly |
| Differentiation | 8/10 | Few competitors this transparent |
| **WEIGHTED TOTAL** | **8.8/10** | **Must Have** |

---

##### Feature 2.5: Optional Property Address (Move Modeller Pattern) ⭐⭐⭐⭐

**User Story:**
> As a user who's found a property  
> I want to enter the address  
> So that I can get more specific recommendations

**AND**

> As a user still exploring  
> I don't want to be forced to enter an address  
> So that I can still get value from the tool

**Acceptance Criteria:**
- [ ] Question: "Have you found a specific property?"
- [ ] Two options: "Yes, found one" | "No, still looking"
- [ ] IF YES:
  - [ ] Optional address field with autocomplete
  - [ ] OR target price input field
  - [ ] Either one is acceptable (not both required)
- [ ] IF NO:
  - [ ] "What's your target price range?" (slider)
  - [ ] No address field shown
- [ ] Tool provides value in either case
- [ ] Recommendations adapt to detail level

**Why MUST HAVE (Move Modeller Insight):**
- Move Modeller supports both user states (smart)
- Broadens appeal (don't lose users without addresses)
- Still collects valuable lead data
- Flexibility increases completion rate

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 8/10 | Flexibility, no pressure |
| UX | 9/10 | Inclusive, adaptive |
| Technical | 7/10 | Conditional logic required |
| Business | 8/10 | Increases completion, maintains quality |
| Differentiation | 9/10 | Most tools require specific property |
| **WEIGHTED TOTAL** | **8.3/10** | **Must Have** |

**Priority Change:** NEW feature based on Move Modeller

---

##### Feature 2.6: Progress Indicator ⭐⭐⭐⭐

**User Story:**
> As a user going through the wizard  
> I want to see my progress  
> So that I know how much longer it will take

**Acceptance Criteria:**
- [ ] Progress bar always visible (sticky header)
- [ ] Shows current question number and total: "Question 3 of 7"
- [ ] Progress percentage: "43%"
- [ ] Animated fill (smooth transition)
- [ ] Back button always available
- [ ] Skip question option (where appropriate)
- [ ] Mobile-friendly (doesn't take up too much space)

**Why MUST HAVE:**
- Reduces abandonment (users see end in sight)
- Standard UX pattern for multi-step flows
- Move Modeller has it (table stakes)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 7/10 | Reduces anxiety |
| UX | 9/10 | Standard best practice |
| Technical | 9/10 | Simple implementation |
| Business | 7/10 | Improves completion rate |
| Differentiation | 6/10 | Table stakes |
| **WEIGHTED TOTAL** | **7.6/10** | **Must Have** |

---

##### Feature 2.7: Primary CTA - Broker Consultation ⭐⭐⭐⭐⭐

**User Story:**
> As a user who reviewed the scenario comparison  
> I want to easily book a broker consultation  
> So that I can get personalized advice

**Acceptance Criteria:**
- [ ] Large CTA button: "Book Free Broker Consultation"
- [ ] Secondary text: "Get personalized advice in 24 hours"
- [ ] Lead capture form (same as Quick Path Finder)
- [ ] Pre-fill available data (from wizard answers)
- [ ] Include recommendation in lead data sent to CRM
- [ ] Confirmation email includes scenario summary
- [ ] Analytics tracking (form conversion, lead quality)

**Why MUST HAVE:**
- Core business objective (lead generation)
- Without this, no business value
- Critical for measuring success

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 8/10 | Clear next step |
| UX | 9/10 | Expected, simple |
| Technical | 7/10 | CRM integration required |
| Business | 10/10 | Core business objective |
| Differentiation | 6/10 | Standard feature |
| **WEIGHTED TOTAL** | **8.2/10** | **Must Have** |

---

#### SHOULD HAVE (Phase 1 if time permits)

##### Feature 2.8: Email Results Summary ⭐⭐⭐

**User Story:**
> As a user who completed the wizard  
> I want to email myself the scenario comparison  
> So that I can review it later and share with my partner

**Acceptance Criteria:**
- [ ] Button: "✉ Email Me This Comparison"
- [ ] Email capture (if not already captured)
- [ ] Formatted email with:
  - [ ] 3 scenarios (simplified)
  - [ ] Recommended path highlighted
  - [ ] Cost summary
  - [ ] Timeline summary
  - [ ] Link back to full results
  - [ ] Broker CTA
- [ ] Sent within 5 minutes
- [ ] Professional design (branded)

**Effort:** Medium (email templating, infrastructure)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 7/10 | Convenience, shareability |
| UX | 8/10 | Nice-to-have, not critical |
| Technical | 6/10 | Email infrastructure required |
| Business | 7/10 | Captures email, enables follow-up |
| Differentiation | 7/10 | Good feature, not unique |
| **WEIGHTED TOTAL** | **7.0/10** | **Should Have** |

---

##### Feature 2.9: Recommendation Reasoning ⭐⭐⭐⭐

**User Story:**
> As a user who received a recommendation  
> I want to understand why this path was suggested  
> So that I can trust the recommendation

**Acceptance Criteria:**
- [ ] "Why we recommend [Path] for you:" section
- [ ] Bullet points referencing user's inputs:
  - "✓ You have $X equity available"
  - "✓ You've found a property (time-sensitive)"
  - "✓ You prioritized securing your ideal home"
- [ ] Clear connection between inputs and recommendation
- [ ] Transparent about trade-offs
- [ ] Link to methodology

**Effort:** Medium (requires logic to generate explanations)

**Scoring:**
| Criteria | Score | Notes |
|----------|-------|-------|
| User Value | 8/10 | Builds trust, validates decision |
| UX | 9/10 | Transparency is powerful |
| Technical | 7/10 | Dynamic content generation |
| Business | 8/10 | Improves lead quality |
| Differentiation | 8/10 | Few tools explain reasoning |
| **WEIGHTED TOTAL** | **8.0/10** | **Should Have** |

---

#### COULD HAVE (Phase 2)

##### Feature 2.10: Interactive Timeline Slider ⭐⭐

**User Story:**
> As a user exploring timeline options  
> I want to adjust the timeline duration  
> So that I can see how it affects costs

**Why Phase 2:**
- Complex interaction
- Requires real-time recalculation
- Nice-to-have, not critical
- Text-based timeline sufficient for Phase 1

---

##### Feature 2.11: Save & Resume ⭐

**User Story:**
> As a user who needs to stop mid-wizard  
> I want to save my progress  
> So that I can resume later

**Why Phase 2:**
- Tool is only 3 minutes - low abandonment expected
- Email infrastructure required
- Complex state management
- Can validate need post-launch
- Alternative: Offer to email results at any step

---

##### Feature 2.12: Property Valuation API Integration ⭐

**User Story:**
> As a user entering my property address  
> I want to see an automatic valuation  
> So that I don't have to guess

**Why Phase 2:**
- Expensive API costs
- Requires legal approval
- Slider estimates sufficient for Phase 1
- Can add once tool proves ROI

---

## Shared Features (Both Tools)

### MUST HAVE

#### Analytics & Tracking ⭐⭐⭐⭐⭐

**Events to Track:**
- Tool loaded
- Question answered (each question)
- Form abandoned (which step)
- Results shown
- CTA clicked (which CTA)
- Lead form submitted
- Lead form abandoned
- Email opened (if email feature)
- Broker consultation booked

**Why MUST HAVE:**
- Can't improve without data
- Critical for measuring success
- Required for business case

---

#### CRM Integration ⭐⭐⭐⭐⭐

**Requirements:**
- Automatic lead submission to Mortgage Choice CRM
- Include: User data + recommendation + tool used + user answers (JSON)
- Error handling (retry logic)
- Backup email fallback if CRM fails
- Success confirmation to user

**Why MUST HAVE:**
- Core business requirement
- Without this, leads are lost
- Critical for broker workflow

---

#### Mobile-First Responsive Design ⭐⭐⭐⭐⭐

**Requirements:**
- Works on 320px+ screens
- Single column layout on mobile
- Large touch targets (48px+)
- No horizontal scrolling
- Fast loading (<3s on mobile)
- Thumb-friendly interactions

**Why MUST HAVE:**
- Majority of traffic is mobile
- Poor mobile experience = high abandonment
- Table stakes for modern web

---

### SHOULD HAVE

#### Error Handling & Validation ⭐⭐⭐⭐

**Requirements:**
- Real-time form validation
- Clear error messages
- Preserve user data on error
- Graceful degradation if JS fails
- Accessible error announcements

**Why SHOULD HAVE:**
- Prevents frustration
- Reduces abandonment
- Professional experience
- Can launch without perfect validation (iterate)

---

## Phase 1 Roadmap (12 Weeks)

### Weeks 1-2: Setup & Design
- [ ] Wireframe approval
- [ ] High-fidelity mockups (Figma)
- [ ] Design system setup
- [ ] WordPress environment setup
- [ ] CRM API documentation review

### Weeks 3-4: Quick Path Finder
- [ ] Core 3-question flow
- [ ] Decision matrix logic
- [ ] Cost-transparent results
- [ ] Educational content
- [ ] Lead capture form
- [ ] CRM integration
- [ ] Analytics setup

### Weeks 5-7: Decision Wizard
- [ ] Equity calculator
- [ ] Question flow (7-8 questions)
- [ ] Decision tree logic
- [ ] Scenario comparison (3 options)
- [ ] Timeline visualization
- [ ] Cost breakdown
- [ ] Lead capture form
- [ ] CRM integration

### Weeks 8: Integration
- [ ] Progressive engagement links (Quick Path → Wizard)
- [ ] Shared design system
- [ ] Responsive design finalization
- [ ] Accessibility testing
- [ ] Performance optimization

### Weeks 9-10: Testing
- [ ] Unit testing (JavaScript)
- [ ] Integration testing (CRM, email)
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] User acceptance testing (internal)
- [ ] Bug fixing

### Weeks 11-12: Launch Prep
- [ ] Content review (legal, marketing)
- [ ] Analytics dashboard setup
- [ ] Documentation (admin guide)
- [ ] Soft launch (limited traffic)
- [ ] Monitor & iterate
- [ ] Full launch

---

## Success Criteria for Phase 1

### Go/No-Go Decision Points

**After Week 4 (Quick Path Finder Complete):**
- [ ] Tool loads in <2s (desktop), <3s (mobile)
- [ ] Completion rate >50% (internal testing)
- [ ] CRM integration working (100% success rate)
- [ ] Mobile experience acceptable (tested on 5+ devices)

**Decision:** If criteria not met, delay Phase 1 or descope Decision Wizard

**After Week 10 (Testing Complete):**
- [ ] No critical bugs (P0/P1)
- [ ] All MUST HAVE features working
- [ ] Analytics tracking verified
- [ ] Performance budget met
- [ ] Accessibility WCAG 2.1 AA compliant

**Decision:** If criteria not met, delay launch or release with warnings

---

## Risk Assessment & Mitigation

### Risk 1: CRM Integration Delays ⚠⚠⚠ HIGH

**Impact:** High (no leads captured)  
**Probability:** Medium (APIs can be unpredictable)  
**Mitigation:**
- Start CRM integration Week 3 (not Week 8)
- Build email fallback (always works)
- Weekly check-ins with CRM team

### Risk 2: Scope Creep ⚠⚠ MEDIUM

**Impact:** High (miss deadline)  
**Probability:** High (stakeholders will want more)  
**Mitigation:**
- Strict MoSCoW adherence
- Weekly scope reviews
- Phase 2 backlog visible (shows features are not forgotten)
- Emphasize "launch and iterate" philosophy

### Risk 3: Performance Issues ⚠⚠ MEDIUM

**Impact:** Medium (poor UX, high bounce rate)  
**Probability:** Medium (WordPress can be slow)  
**Mitigation:**
- Set performance budget early
- Lighthouse testing weekly
- Minimize dependencies
- CDN for static assets
- Lazy load where possible

### Risk 4: Low Lead Quality ⚠ LOW

**Impact:** High (poor broker experience)  
**Probability:** Low (Move Modeller insights reduce risk)  
**Mitigation:**
- Transparent cost information (from Move Modeller)
- Educational content (set realistic expectations)
- Lead quality tracking (broker feedback loop)
- A/B testing post-launch (iterate on quality)

---

## Phase 2 Planning (Post-Launch)

### Month 1 Post-Launch: Monitor & Iterate
- Analyze completion rates (identify drop-off points)
- Measure lead quality (broker feedback)
- Identify bugs/issues
- Quick fixes (no feature adds)

### Month 2-3: Feature Enhancements
Based on data, prioritize:
- Email results (if requested)
- Interactive timeline slider (if timelines are confusing)
- Property valuation API (if equity estimates are inaccurate)
- Save & resume (if abandonment high)
- Social proof (once we have data)

### Month 4+: New Tools
- Visual Timeline Planner (Concept 03)
- Interactive Scenario Modeller (Concept 01)
- Broker matching by location
- Integration with realestate.com.au property listings

---

## Measurement Plan

### Week 1 KPIs
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Page load time (desktop) | <2s | TBD | 🟡 |
| Page load time (mobile) | <3s | TBD | 🟡 |
| Tool start rate (Quick Path) | >60% | TBD | 🟡 |
| Tool start rate (Wizard) | >20% | TBD | 🟡 |

### Month 1 KPIs
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Quick Path completion rate | >55% | TBD | 🟡 |
| Wizard completion rate | >45% | TBD | 🟡 |
| Combined leads/week | >50 | TBD | 🟡 |
| Lead quality (broker rating) | >3.5/5 | TBD | 🟡 |
| CTA click rate | >30% | TBD | 🟡 |
| Tool-to-appointment rate | >40% | TBD | 🟡 |

### Quarterly Goals
- 600+ qualified leads
- 70% broker satisfaction with lead quality
- 55%+ Quick Path completion rate maintained
- 45%+ Wizard completion rate maintained
- <5% bug report rate
- 90%+ uptime

---

## Recommendations Summary

### Key Changes Based on Move Modeller Analysis

**Upgraded to MUST HAVE:**
1. ✅ Cost transparency (Quick Path)
2. ✅ Educational content (Quick Path)
3. ✅ Equity calculator (Decision Wizard)
4. ✅ Scenario comparison side-by-side (Decision Wizard)
5. ✅ Timeline visualization (Decision Wizard)
6. ✅ Detailed cost breakdown (Decision Wizard)
7. ✅ Optional property address (Decision Wizard)

**Business Impact:**
- Expected lead quality increase: +20-30%
- Expected completion rate increase: +15-25%
- Expected broker satisfaction increase: +25-35%

**Why These Matter:**
- Move Modeller's $2B+ success validates these patterns
- Transparency builds trust (critical for lead quality)
- Education reduces anxiety (improves conversion)
- Personalization (equity calc) makes recommendations credible

### What We're NOT Copying

❌ Required property addresses (too high barrier)  
❌ 5+ step wizard (too slow - we're at 3-4)  
❌ Loan application feel (too transactional)  
❌ Property valuation API (Phase 2 - expensive)  
❌ Save & resume (Phase 2 - not needed for 3 min tool)  

**Strategic Differentiation Maintained:**
- ✅ Faster (30 sec vs 5-10 min)
- ✅ Lower barrier (no property address required)
- ✅ Earlier funnel (awareness vs decision stage)
- ✅ Progressive engagement (Quick → Wizard → Broker)

---

## Stakeholder Sign-Off

**Approved by:**
- [ ] Product Manager
- [ ] Engineering Lead
- [ ] Design Lead
- [ ] Business Owner
- [ ] Legal/Compliance

**Date:** _________________

**Notes/Feedback:**

---

**Document Version:** 1.0  
**Last Updated:** 2026-01-09  
**Next Review:** Post-wireframe approval  
**Owner:** Product Manager  
**Status:** ✅ Ready for stakeholder review

---

## Appendix: User Stories (Full List)

[See sections above for detailed user stories]

**Quick Path Finder:**
- 1.1: Core 3-question flow
- 1.2: Cost-transparent results
- 1.3: Educational bridging content
- 1.4: Primary CTA - Broker consultation
- 1.5: Progressive engagement links
- 1.6: Alternative paths expandable (Should Have)
- 1.7: "Not sure yet" options (Should Have)

**Decision Wizard:**
- 2.1: Equity calculator
- 2.2: Scenario comparison (side-by-side)
- 2.3: Timeline visualization
- 2.4: Detailed cost breakdown
- 2.5: Optional property address
- 2.6: Progress indicator
- 2.7: Primary CTA - Broker consultation
- 2.8: Email results summary (Should Have)
- 2.9: Recommendation reasoning (Should Have)

**Shared:**
- Analytics & tracking
- CRM integration
- Mobile-first responsive design
- Error handling & validation (Should Have)

**Total MUST HAVE:** 15 features  
**Total SHOULD HAVE:** 5 features  
**Total COULD HAVE:** 5 features (Phase 2)
