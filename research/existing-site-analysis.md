# Existing Site Analysis - realestate.com.au/home-loans

**Date**: 2026-01-08
**Source**: Downloaded HTML from production site

---

## Site Overview

**Primary Goal**: Connect homebuyers with Mortgage Choice brokers for home loan financing
**Brand Partnership**: realestate.com.au + Mortgage Choice co-branded experience
**Platform**: WordPress (confirmed from HTML structure)

---

## Page Structure & Content

### Hero Section
**Headline**: "Home loans that give you the edge"
**Subheadline**: "Whether you're looking to buy your first home, refinance, or invest in property, we've got you covered."
**Branding**: REA + Mortgage Choice dual logo
**Visual**: Hero image with animated circular gradients (teal/aqua color scheme)

### Quick Links / User Segmentation (Primary CTAs)
Four main audience segments presented as cards:

1. **First home buyers**
   - "Get step-by-step advice on financing your first home."
   - Links to: `/first-home-buyer/`

2. **Next home buyers** ⭐ *TARGET AUDIENCE*
   - "See how your current home can help you find your next one."
   - Links to: `/next-home-buyer/`

3. **Refinancers**
   - "Save money by optimising your mortgage."
   - Links to: `/refinance/`

4. **Investors**
   - "Find investment loans to expand your portfolio."
   - Links to: `/investor/`

---

## Value Propositions

### 1. "On your side"
**Message**: Expert mortgage brokers maximize chances, money, and loan outcomes
**CTA**: Find a mortgage broker
**Image**: Broker consultation imagery

### 2. "Spoilt for choice"
**Message**: Choose from 35+ lenders, brokers understand all the details
**CTA**: Find home loans (Compare page)
**Image**: Rate comparison interface

### 3. "In the know"
**Message**: Market-leading data and intel on property/lending becomes your advantage
**CTA**: Track your home and home loan
**Image**: Data dashboard/insights visualization

---

## Trust Indicators / Social Proof

**Main Stat**: "Helping Australians settle a home loan every 11 minutes"

**Supporting Stats**:
- **35+** Lenders to compare from
- **1,000+** Home loan products
- **30+** Years of trusted advice

---

## "We're under the same roof" Section
**Message**: Mortgage Choice brokers nationwide, part of realestate.com.au
**CTA**: Find a mortgage broker

---

## Featured Product Section

**Headline**: "Unlock more borrowing power for your home"
**Product**: Mortgage Choice Freedom (specific loan product)
**CTA**: "See the details"

---

## Content Sections

### Latest Home Loan News (Carousel)
Recent articles on:
- Economic growth & rate cuts
- Interest rate predictions
- Home prices & demographics
- Suburb price trends

**CTA**: View all news

### Your Questions Answered (FAQ Accordion)
Key questions:
- What are the advantages of using a mortgage broker?
- What are the advantages of using a bank for my home loan?
- What are the different types of home loans?
- How much can I borrow?
- How to choose the right home loan?

---

## Call-to-Action Patterns

### Primary CTAs (Multiple appearances)
1. **Talk to a broker** (Header)
2. **Find a mortgage broker** (Value prop sections)
3. **Request a call back** (Modal form)
4. **Call us on 132 732** (Phone)

### Secondary CTAs
- Compare home loans
- Find home loans
- Track your home and home loan
- View all news

### Bottom Section CTAs
"The things that really help" strip:
1. **A helping hand** - Expert guidance CTA
2. **A pre-approval** - Get pre-approved CTA

---

## Navigation Structure

### Main Nav
**Primary Sections**:
- First home buyer
- Buying your next home ⭐
- Refinance
- Property investment

**Tools & Resources**:
- Compare home loans
- Mortgage brokers
- Calculators (submenu - not detailed in HTML)
- News & guides

**User Account**:
- Sign in
- Join

**Help Menu**:
- Find a broker
- Request a call back
- Call us on 132 732

---

## Design System Observations

### Color Palette
- **Primary**: Teal/aqua gradient (#006875, #A7F0F4)
- **Accent**: Dark grey for CTAs
- **Background**: White with section breaks

### Typography
- Heading classes: `mimic-h1`, `mimic-h2`, `mimic-h3`, etc.
- Body classes: `large-body`, `small-body`
- Custom title classes for sections

### CTA Styles
- `cta--grey` (Talk to a broker)
- `cta--outline` (Secondary actions)
- `cta--full-width cta--red` (Forms)
- `cta--dark-grey` (Product CTAs)

### Layout Framework
- Foundation grid system (grid-x, columns, cell)
- Responsive breakpoints: small, medium, large
- `site-container` for content width

---

## Interactive Components Observed

### Multi-carousel
Used for news articles:
```
default: 1 slide
medium-up: 2 slides
large-up: 3 slides
```

### Accordion (Tabccordion)
FAQ section with single-open mode

### Modal Forms
Contact form modal with state-specific messaging
- Pre-call time zone check for WA

### Animation System
AOS (Animate On Scroll) library:
- Fade-up animations
- Staggered delays (150ms, 300ms, etc.)
- Duration: 1500ms

### Background Image System
Custom `respim` (responsive image) system:
- WebP support
- Multiple breakpoints
- Lazy loading

---

## WordPress Technical Details

### Plugin Architecture
- Custom shortcode-based content blocks
- Section-based layout: `cb-section`
- Component types identified:
  - `homepageherobanner`
  - `imagetext`
  - `stats`
  - `featuredcard`
  - `faqs`
  - `ctastrip`

### Section Padding System
Configurable per-section via inline styles:
```css
padding-top: [mobile]px;
padding-bottom: [mobile]px;

@media (min-width: 40em) {
    padding-top: [desktop]px;
    padding-bottom: [desktop]px;
}
```

### Analytics & Tracking
**Multiple tracking systems**:
- `data-m` attributes for event tracking
- Schema tracking: `iglu:au.com.realestate/...`
- Click-through tracking for navigation
- External link tracking
- Home loan click-to-dial tracking

**Example tracking data**:
```json
{
  "clickThroughTargetPathname": "/next-home-buyer/",
  "clickThroughSourceElement": "header-banner-next-home-buyer"
}
```

---

## Lead Capture Strategy

### Contact Form Fields (from modal)
- First Name
- Phone Number
- Email Address
- State checkbox (WA specific timing message)
- Submit: "Request a call back"

### Multiple Entry Points
1. Header CTA
2. Value prop sections
3. Bottom strip
4. Phone number (click-to-call)
5. Navigation help menu

---

## Mobile Considerations

### Mobile Navigation
- Collapsible menu
- Back navigation for submenus
- Mobile-specific layout adjustments

### Responsive Images
- WebP format with fallbacks
- Srcset for multiple sizes
- Lazy loading
- Fetch priority optimization

### Touch Interactions
- Large tap targets for cards
- Carousel swipe on mobile
- Accordion expand/collapse

---

## Key Insights for Tool Design

### 1. User Segmentation is Primary
The site immediately segments users into 4 categories. Our tool should:
- Be specifically for "Next home buyers"
- Reflect this segment's unique concerns
- Speak to the "current home helping you find next one" message

### 2. Trust-Building is Critical
Multiple trust indicators throughout:
- Social proof (every 11 minutes stat)
- Expert broker positioning
- Market data advantage
- Long-term track record (30+ years)

Our tool should:
- Build trust before asking for contact info
- Demonstrate expertise through useful outputs
- Show market knowledge/data advantage

### 3. Broker-Led Model
Everything funnels to broker conversation:
- Multiple "Find a broker" CTAs
- "Request a call back" forms
- Phone number prominently displayed

Our tool should:
- Lead naturally to broker consultation
- Qualify leads (show user needs help)
- Create warm handoff (user has specific questions)

### 4. Education & Empowerment
Balance of:
- Educational content (FAQs, news, guides)
- Tools (calculators menu)
- Expert guidance (brokers)

Our tool should:
- Educate while engaging
- Empower with information
- Show value of expert guidance

### 5. Data & Intel Positioning
"In the know" message emphasizes realestate.com.au's data advantage

Our tool could:
- Leverage market data (average sale times, typical costs)
- Show personalized insights
- Demonstrate value of REA platform

### 6. Clean, Professional Design
- Spacious layouts
- Clear hierarchy
- Minimal friction
- Professional imagery
- Teal/aqua accent color scheme

Our tool should:
- Match visual design system
- Feel native to the page
- Use consistent CTA styles
- Maintain professional tone

---

## Integration Points for Our Tool

### URL Structure
Tool will likely live at: `/home-loans/next-home-buyer/`
Could be embedded via shortcode on existing page

### Design System Integration
**Match these patterns**:
- Section padding system
- `mimic-h*` typography classes
- `cta` button styles (especially `cta--dark-grey` and `cta--outline`)
- Grid system (Foundation framework)
- Color palette (teal gradients, dark grey)

### Analytics Integration
**Implement similar tracking**:
```javascript
data-m="click_through_tracking"
data-click_through_tracking="{
  'clickThroughTargetPathname': '/tool/result',
  'clickThroughSourceElement': 'next-home-buyer-tool-cta'
}"
```

### CTA Integration
Primary CTA from tool should be:
- "Speak to a Broker" or "Find a mortgage broker"
- Use existing modal form or link to broker directory
- Include phone number option

---

## Competitive Position

### Differentiators to Leverage
1. **REA data advantage** - Property market intel
2. **Broker network** - 35+ lenders, expert guidance
3. **Integrated experience** - Property search + financing
4. **Trust & scale** - Loan every 11 minutes

### Market Gaps
Based on what's NOT on this page:
- No interactive scenario planning
- No timeline visualization
- No personalized recommendations (beyond segmentation)
- Calculators linked but not embedded

**Opportunity**: Our tool fills the gap between:
- Generic information (current state)
- Broker consultation (current CTA)

By providing **personalized scenario planning**, we:
- Add value to the user journey
- Qualify leads better
- Create stronger reason to contact broker

---

## Technical Requirements for Integration

### Must-Haves
- WordPress plugin architecture
- Foundation grid compatibility
- Shortcode embedding
- Match existing design system
- Implement tracking events
- Mobile-responsive
- Fast loading (current site uses lazy loading, optimization)

### Should-Haves
- AOS animation compatibility
- WebP image support
- Accordion/modal patterns
- Form integration (existing modal system)
- CRM integration (lead capture)

### Nice-to-Haves
- A/B testing capability
- Admin panel for content updates
- Save/resume functionality
- Email integration for results

---

## Recommendations for Our Tool

### Strategic Positioning
**Message**: "Plan your move with confidence"
- Extends the "See how your current home can help you find your next one" promise
- Provides concrete planning vs just information
- Builds urgency and desire for broker consultation

### Design Approach
- **Clean and spacious** like existing site
- **Teal accent colors** for consistency
- **Progressive disclosure** to avoid overwhelming
- **Trust indicators** throughout (data sources, typical scenarios)

### User Journey
1. User lands on /next-home-buyer/ (existing page)
2. Sees tool embedded or linked prominently
3. Engages with tool (3-10 min depending on concept)
4. Gets personalized results/recommendations
5. **Clear CTA**: "Discuss your plan with a broker"
6. Warm lead to broker consultation

### Success Metrics
- Completion rate (benchmark against industry)
- Lead quality (broker feedback)
- Time on page (engagement indicator)
- CTA click rate (broker conversation)

---

## Next Steps

1. **Review /next-home-buyer/ page specifically** (not just home page)
   - What content is already there?
   - Where would tool fit?
   - What's the current conversion path?

2. **Review calculator pages** (linked in nav)
   - What tools already exist?
   - How sophisticated are they?
   - What can we learn from their UX?

3. **Confirm technical environment**
   - WordPress version
   - Exact theme/framework details
   - CRM integration specifics
   - Analytics setup

4. **Stakeholder alignment**
   - Which concept best fits REA + MC strategy?
   - What are key performance goals?
   - Any existing user research to leverage?
