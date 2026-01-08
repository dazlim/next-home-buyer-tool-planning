# Implementation Plan: Phase 1 Tools

**Project**: Next Home Buyer Tool - Quick Path Finder + Decision Wizard
**Platform**: WordPress (realestate.com.au/home-loans/next-home-buyer/)
**Timeline**: 12 weeks (concept to launch)
**Status**: Ready for Development

---

## Executive Summary

This plan details the implementation of two complementary WordPress tools:

1. **Quick Path Finder** (30-second tool) - Entry point for quick guidance
2. **Decision Wizard** (3-minute tool) - Deeper engagement with personalized recommendations

Both tools integrate seamlessly with the existing realestate.com.au design system, create a progressive engagement funnel, and generate qualified leads for Mortgage Choice brokers.

---

## Strategic Placement

### Quick Path Finder
**Location**: Immediately below hero banner on /next-home-buyer/ page
**Visibility**: Inline, no click required, immediately visible
**Alternative**: Floating sidebar widget (sticky on scroll)

### Decision Wizard
**Location**: Mid-page section after trust indicators, before FAQ
**Activation**: Click to expand/launch
**Mobile**: Full-screen overlay experience

### Progressive Engagement Flow
```
Page Load
    ↓
Quick Path Finder (30 sec) → Instant recommendation
    ↓
    ├─→ [Speak to Broker] → Lead capture → CRM
    ├─→ [Want more detail?] → Decision Wizard (seamless transition)
    └─→ [Calculate costs] → External calculators

Decision Wizard (3 min) → Comprehensive plan
    ↓
    ├─→ [Speak to Broker] → Qualified warm lead
    ├─→ [Email My Plan] → Email capture + follow-up
    └─→ [Compare Options] → Alternative paths
```

---

## Design System Alignment

### Color Palette
```css
--color-teal-primary: #006875;        /* Dark teal */
--color-teal-light: #A7F0F4;          /* Light teal gradient */
--color-coral-cta: #E4002B;           /* Red/coral CTAs */
--color-navy: #1A2940;                /* Navy headers */
```

### Typography
- **H1**: 48-56px bold navy (mobile: 36px)
- **H2**: 36-40px semi-bold navy (mobile: 28px)
- **Body**: 16-18px regular grey
- **CTA buttons**: 18px semi-bold (mobile: 16px)

### Spacing System (8px grid)
- Section padding: 80px vertical (mobile: 60px)
- Card padding: 32px (mobile: 24px)
- Card gap: 24px
- Border radius: 8-12px
- Shadow: 0 2px 8px rgba(0,0,0,0.08)

---

## WordPress Technical Architecture

### Plugin Structure

**Quick Path Finder Plugin:**
```
wp-content/plugins/mc-quick-path-finder/
├── mc-quick-path-finder.php          # Main plugin file
├── includes/
│   ├── class-shortcode.php           # [mc_quick_path_finder]
│   ├── class-recommendations.php     # Decision logic
│   ├── class-analytics.php           # Event tracking
│   └── class-lead-capture.php        # CRM integration
├── public/
│   ├── css/path-finder.min.css       # Styles
│   ├── js/path-finder.min.js         # Client logic
│   └── partials/                     # Templates
├── data/
│   ├── decision-matrix.json          # Logic rules
│   └── recommendations.json          # Content
└── admin/                            # Settings panel
```

**Decision Wizard Plugin:**
```
wp-content/plugins/mc-decision-wizard/
├── mc-decision-wizard.php            # Main plugin file
├── includes/
│   ├── class-shortcode.php           # [mc_decision_wizard]
│   ├── class-decision-engine.php     # Tree traversal
│   ├── class-calculator.php          # Financial calcs
│   └── class-lead-capture.php        # CRM integration
├── public/
│   ├── css/wizard.min.css
│   ├── js/wizard.min.js
│   └── partials/
├── data/
│   ├── decision-tree.json            # Question tree
│   ├── outcomes.json                 # Recommendations
│   └── calculations.json             # Formulas
└── admin/
```

### Database Schema
```sql
-- Leads table
CREATE TABLE wp_mc_tool_leads (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(50),
    tool_used VARCHAR(50),
    recommendation VARCHAR(100),
    user_answers TEXT,
    crm_submitted BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Analytics events
CREATE TABLE wp_mc_tool_analytics (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_name VARCHAR(100),
    tool_name VARCHAR(50),
    event_data TEXT,
    session_id VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## Key Components

### Quick Path Finder - 3 Questions
1. **Q1**: Do you currently own your home? (Yes/No)
2. **Q2**: Have you found your next property? (Found it / Looking / Exploring)
3. **Q3**: What's your biggest concern? (Deposit / Timing / Property / Costs)

**Decision Matrix**: `answers → recommendation` logic
**Recommendations**: 5-6 paths (Buy First with Bridging, Sell First, Conditional Purchase, etc.)

### Decision Wizard - 7-10 Adaptive Questions
1. What best describes your situation?
2. Have you owned property before?
3. How much is your current home worth? (Slider)
4. How much do you still owe? (Slider)
5. What's your timeline to move?
6. What's your biggest concern?
7. Which matters most to you? (Ranking)

**Branching Logic**: Questions adapt based on previous answers
**Financial Calculations**: Equity, affordability, bridging costs
**Output**: Comprehensive personalized plan with timeline

---

## Analytics & Tracking

### Key Events
```javascript
// Quick Path Finder
- mc_tool_loaded
- mc_tool_started
- mc_question_answered (each question)
- mc_recommendation_shown
- mc_cta_clicked
- mc_lead_submitted

// Decision Wizard
- mc_wizard_started
- mc_wizard_question_answered (with progress %)
- mc_wizard_back
- mc_wizard_abandoned (drop-off tracking)
- mc_wizard_completed
- mc_results_emailed
```

### Success Metrics
**Engagement:**
- Tool Start Rate: >60%
- Completion Rate: >55% (Quick Path), >45% (Wizard)
- CTA Click Rate: >30%

**Business:**
- Lead Generation: 50+ qualified leads/week
- Lead Quality: >3.5/5 broker rating
- Tool-to-Appointment: >40%

**Technical:**
- Page Load: <2s desktop, <3s mobile
- Lighthouse Performance: >90
- No JavaScript errors

---

## 12-Week Build Plan

### Phase 1: Foundation (Week 1-2)
- ✅ Requirements finalized
- ✅ Environment setup
- ✅ Quick Path Finder core development

### Phase 2: Quick Path Finder (Week 3-4)
- ✅ Interactive logic & results
- ✅ Lead capture & CRM integration
- ✅ Analytics implementation
- ✅ Testing & QA

### Phase 3: Decision Wizard (Week 5-7)
- ✅ Wizard foundation
- ✅ Question flow & calculations
- ✅ Polish & integration
- ✅ Progressive engagement (Quick Path → Wizard)

### Phase 4: Testing (Week 8-9)
- ✅ Comprehensive QA
- ✅ Cross-browser/device testing
- ✅ Accessibility audit (WCAG 2.1 AA)
- ✅ Performance optimization
- ✅ UAT & launch prep

### Phase 5: Soft Launch (Week 10)
- ✅ Deploy to production (10-20% traffic)
- ✅ Monitor & collect feedback
- ✅ Quick fixes

### Phase 6: Full Launch (Week 11-12)
- ✅ 100% traffic rollout
- ✅ Marketing coordination
- ✅ First optimization iteration
- ✅ A/B test setup

---

## Mobile Responsive Strategy

### Breakpoints
- Mobile: <768px (edge-to-edge, stacked layout)
- Tablet: 768px-991px
- Desktop: >992px

### Mobile Adaptations

**Quick Path Finder:**
- Radio buttons stack vertically (full width)
- Reduce padding: 32px → 24px
- Font sizes -15%
- Sticky CTA at bottom

**Decision Wizard:**
- Full-screen overlay (not inline)
- Fixed header with progress
- Fixed footer with Continue button
- Larger tap targets (min 44x44px)
- Simplified slider with value picker

---

## CRM Integration

### Lead Capture Flow
```
User submits form
    ↓
Validate inputs (client + server)
    ↓
Store in WordPress DB
    ↓
Send to CRM API (async)
    ↓
Send confirmation email
    ↓
Track conversion event
    ↓
Success message to user
```

### CRM Requirements (To Confirm)
- [ ] CRM system name (Salesforce / HubSpot / Custom)
- [ ] API endpoint URL
- [ ] API authentication method
- [ ] Field mapping requirements
- [ ] Lead scoring rules
- [ ] Error handling & retry logic

---

## Testing Strategy

### Testing Layers
1. **Unit Tests**: JavaScript logic, PHP classes
2. **Integration Tests**: WordPress hooks, CRM API
3. **E2E Tests**: Full user journeys (Cypress/Playwright)
4. **Accessibility**: WCAG 2.1 AA compliance
5. **Performance**: Lighthouse, WebPageTest
6. **Security**: CSRF, XSS, SQL injection prevention

### Browser/Device Matrix
- ✅ Chrome (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Edge (latest 2 versions)
- ✅ iOS Safari (latest 2 versions)
- ✅ Android Chrome (latest 2 versions)

---

## Security Checklist

- [ ] CSRF protection (WordPress nonces)
- [ ] SQL injection prevention (prepared statements)
- [ ] XSS prevention (sanitize inputs, escape outputs)
- [ ] Input validation (server-side)
- [ ] Rate limiting on AJAX endpoints
- [ ] Secure API communication (HTTPS)
- [ ] No sensitive data in JavaScript
- [ ] Content Security Policy headers
- [ ] Regular dependency updates

---

## Launch Checklist

### Pre-Launch
- [ ] All tests passing
- [ ] UAT sign-off
- [ ] Performance benchmarks met
- [ ] Accessibility compliance verified
- [ ] CRM integration tested end-to-end
- [ ] Analytics tracking validated
- [ ] Backup plan ready
- [ ] Rollback procedure documented
- [ ] Support team trained
- [ ] Monitoring & alerts configured

### Launch Day
- [ ] Deploy to production
- [ ] Smoke tests
- [ ] Monitor error rates
- [ ] Monitor analytics
- [ ] Check CRM submissions
- [ ] User feedback collection
- [ ] Stakeholder notification

### Post-Launch (First Week)
- [ ] Daily metrics review
- [ ] Bug triage & fixes
- [ ] User feedback analysis
- [ ] Broker feedback collection
- [ ] Performance monitoring
- [ ] Optimization opportunities identified

---

## Success Criteria

### Week 1 (Soft Launch)
- No critical bugs
- Completion rate >50%
- Load time <2s
- Zero JavaScript errors
- Positive user feedback

### Month 1 (Full Launch)
- 50+ qualified leads/week
- Lead quality >3.5/5
- Completion rate >55% (Quick Path)
- Completion rate >45% (Wizard)
- CTA click rate >30%

### Month 3 (Optimization)
- 100+ qualified leads/week
- Tool-to-appointment >40%
- Mobile completion within 10% of desktop
- A/B test insights implemented
- ROI positive

---

## Next Immediate Actions

1. **Stakeholder Sign-Off** on this implementation plan
2. **Confirm WordPress Environment**:
   - WordPress version
   - Existing theme/plugins
   - Staging environment access
3. **CRM Integration Details**:
   - API credentials
   - Field mapping requirements
   - Test environment
4. **Design Assets**:
   - Final color codes
   - Icon assets (SVG)
   - Photography (if custom needed)
5. **Kickoff Meeting**:
   - Align team on timeline
   - Assign roles
   - Set up project management
   - Sprint planning

---

## Team Structure

**Required Roles:**
- **Product Manager**: Requirements, prioritization, stakeholder management
- **UX/UI Designer**: Visual design, wireframes, user testing
- **WordPress Developer**: PHP, plugin development, WordPress integration
- **Frontend Developer**: HTML/CSS/JavaScript, responsive design
- **QA Engineer**: Testing, accessibility, performance
- **DevOps**: Environment setup, deployment, monitoring

**Recommended Team Size**: 4-6 people for 12-week timeline

---

## Risk Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|------------|
| CRM integration delays | High | Medium | Parallel development, mock API |
| WordPress conflicts | Medium | Medium | Isolated plugin, thorough testing |
| Low completion rates | High | Low | A/B testing, user research |
| Performance issues | Medium | Low | Lazy loading, optimization |
| Browser compatibility | Medium | Medium | Cross-browser testing early |
| Mobile UX problems | High | Medium | Mobile-first design, testing |

---

## Budget Considerations

**Development Costs** (estimated):
- Quick Path Finder: 3-4 weeks × team rate
- Decision Wizard: 4-6 weeks × team rate
- Testing & QA: 2 weeks × team rate
- Project management: 20% overhead

**Ongoing Costs**:
- Hosting/infrastructure (WordPress)
- CRM API usage fees (if applicable)
- Analytics tools (if premium)
- Maintenance & support (20% annually)

---

## Documentation Requirements

1. **Admin User Guide**: How to update content, view analytics
2. **Developer Documentation**: Plugin architecture, extending functionality
3. **Troubleshooting Guide**: Common issues and solutions
4. **API Documentation**: CRM integration, webhook specifications
5. **Analytics Guide**: Understanding metrics, creating reports

---

## Future Enhancements (Post-Phase 1)

**6 Months Post-Launch:**
- Save/resume via email link
- Property valuation API integration
- Broker matching by location
- Video explanations for each path

**12 Months Post-Launch:**
- Visual Timeline Planner (Concept 03)
- AI-powered follow-up questions
- Collaborative mode (share with partner)
- Mobile app (PWA)

---

**Status**: Ready for stakeholder approval and development kickoff
**Last Updated**: 2026-01-08
**Document Owner**: Product Team

For detailed technical specifications, see: `/technical-specs/wordpress-implementation-details.md`
For visual design specifications, see: `/design/visual-design-system.md`
For data structures, see: `/technical-specs/data-models.md`
