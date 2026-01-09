# Next Home Buyer Tool - Interactive Prototype

This is a fully functional prototype of the **Quick Path Finder** and **Decision Wizard** tools, designed to integrate with the realestate.com.au Next Home Buyer landing page.

## 🚀 Quick Start

### Option 1: Open Directly in Browser
Simply open `index.html` in your web browser:
```bash
open index.html
# or double-click the file
```

### Option 2: Run with Local Server (Recommended)
For the best experience, run with a local web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 📁 Files Structure

```
prototype/
├── index.html                  # Main HTML page
├── styles.css                  # Complete design system & styles
├── quick-path-finder.js        # Quick Path Finder logic (30-sec tool)
├── decision-wizard.js          # Decision Wizard logic (3-min tool)
├── main.js                     # General page interactions
└── README.md                   # This file
```

## 🎯 What's Included

### 1. Quick Path Finder (30-Second Tool)
- **Location**: Appears immediately below hero section
- **Questions**: 3 simple questions
- **Output**: Instant personalized recommendation
- **Features**:
  - 6 different recommendation paths
  - Visual card-based interface
  - Progressive disclosure (option to explore deeper)
  - Mobile-responsive design

### 2. Decision Wizard (3-Minute Tool)
- **Location**: Mid-page section
- **Questions**: 7-10 adaptive questions with branching logic
- **Output**: Comprehensive personalized plan
- **Features**:
  - Progress tracking
  - Smart question branching (questions adapt to answers)
  - Financial calculations (equity, affordability)
  - Multiple input types (radio, slider, ranking)
  - Back/forward navigation
  - Mobile-optimized full-screen experience

### 3. Supporting Page Sections
- Hero section
- Next steps cards
- Mortgage calculator preview
- Information cards
- Guides section
- Broker listings
- FAQ accordion
- Full responsive design

## 🎨 Design System

Matches realestate.com.au design language:

**Colors:**
- Teal Primary: `#006875`
- Teal Light: `#A7F0F4`
- Coral CTA: `#E4002B`
- Navy: `#1A2940`

**Typography:**
- System font stack (Apple, Google, Microsoft fonts)
- Mobile-first responsive sizes
- 8px spacing grid system

**Components:**
- Card-based layouts
- Radio button cards with icons
- Sliders with value display
- Progress indicators
- Animated transitions

## 📊 Decision Logic

### Quick Path Finder Matrix
Maps 3 answers to 6 recommendation paths:
- Buy First with Bridging Loan
- Conditional Purchase (Subject to Sale)
- Sell First, Then Buy
- Explore Options First
- First Home Buyer
- Speak to Expert (fallback)

### Decision Wizard Algorithm
- Calculates equity percentage from home value & mortgage
- Determines optimal path based on:
  - Current ownership status
  - Property search stage
  - Financial position (equity)
  - Timeline urgency
  - Primary concerns
  - Personal priorities

## 🔧 Customization

### Updating Recommendation Content
Edit the `recommendations` object in `quick-path-finder.js`:

```javascript
const recommendations = {
    buy_first_bridging: {
        title: "...",
        why: [...],
        what: "...",
        details: {...},
        nextSteps: [...]
    }
    // ... more recommendations
}
```

### Modifying Questions
Edit the `wizardQuestions` array in `decision-wizard.js`:

```javascript
const wizardQuestions = [
    {
        id: 'situation',
        question: "...",
        type: 'radio',
        options: [...]
    }
    // ... more questions
]
```

### Styling Changes
All styles are in `styles.css` with CSS variables at the top:

```css
:root {
    --color-teal-primary: #006875;
    --spacing-md: 24px;
    /* etc. */
}
```

## 📱 Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 991px`
- Desktop: `> 992px`

All tools are fully mobile-optimized with:
- Stacked layouts
- Full-width buttons
- Touch-friendly targets (44px minimum)
- Reduced font sizes and padding

## 🧪 Testing

### Manual Testing Checklist
- [ ] Quick Path Finder completes all question flows
- [ ] All 6 recommendation paths display correctly
- [ ] Decision Wizard progresses through all questions
- [ ] Back button works in wizard
- [ ] Slider inputs update values
- [ ] Ranking questions allow selection
- [ ] Results display correctly
- [ ] Mobile responsive at all breakpoints
- [ ] FAQ accordion expands/collapses
- [ ] All CTAs trigger appropriate actions

### Test Scenarios

**Scenario 1: Buy First with Bridging**
- Owns: Yes
- Found: Yes, I've found it
- Concern: Coordinating the timing

**Scenario 2: Sell First**
- Owns: Yes
- Found: I'm actively looking
- Concern: Having enough deposit

**Scenario 3: First Home Buyer**
- Owns: No
- Found: Yes, I've found it
- Concern: Having enough deposit

## 📈 Analytics Events

The prototype logs analytics events to console. In production, these would send to:
- Google Analytics 4
- Adobe Analytics
- Custom analytics API

**Tracked Events:**
- `qpf_question_answered`
- `qpf_recommendation_shown`
- `qpf_cta_clicked`
- `wizard_started`
- `wizard_question_shown`
- `wizard_completed`
- `page_loaded`
- `scroll_depth`
- `faq_opened`

## 🔌 WordPress Integration

To convert this to WordPress plugins:

### Quick Path Finder Plugin
```
wp-content/plugins/mc-quick-path-finder/
├── mc-quick-path-finder.php          # Plugin header
├── includes/
│   └── class-shortcode.php           # [mc_quick_path_finder]
├── public/
│   ├── css/path-finder.css           # From styles.css
│   └── js/path-finder.js             # From quick-path-finder.js
└── data/
    └── recommendations.json           # Export from JS
```

### Decision Wizard Plugin
```
wp-content/plugins/mc-decision-wizard/
├── mc-decision-wizard.php
├── includes/
│   ├── class-shortcode.php           # [mc_decision_wizard]
│   └── class-decision-engine.php
├── public/
│   ├── css/wizard.css
│   └── js/wizard.js
└── data/
    └── decision-tree.json
```

## 🚧 What's NOT Included (Yet)

This prototype focuses on frontend functionality. Still needed:

- [ ] Backend CRM integration
- [ ] Email results functionality
- [ ] Lead capture forms
- [ ] Database storage
- [ ] WordPress plugin packaging
- [ ] Admin panel for content management
- [ ] A/B testing setup
- [ ] Production analytics integration
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing
- [ ] Performance optimization

## 🎓 Learning Resources

**Files to Study:**
1. Start with `index.html` - understand the page structure
2. Review `styles.css` - see the design system
3. Explore `quick-path-finder.js` - simple decision matrix
4. Dive into `decision-wizard.js` - complex state management

**Key Concepts:**
- Progressive disclosure UX pattern
- Decision tree traversal
- State management without frameworks
- Mobile-first responsive design
- Semantic HTML structure
- CSS custom properties (variables)
- Event-driven JavaScript

## 📝 Next Steps

### For Development:
1. Test all user flows
2. Gather feedback on UX
3. Refine recommendation logic
4. Add more recommendation paths
5. Create WordPress plugins
6. Implement backend integration

### For Stakeholders:
1. Review user experience
2. Validate recommendation logic
3. Approve copy and messaging
4. Provide brand assets (photos, logos)
5. Confirm CRM integration requirements

## 🐛 Known Issues / Limitations

- Placeholder images (use emoji icons)
- Alert dialogs instead of proper modals
- No actual CRM integration
- No email sending
- No data persistence
- Console-only analytics
- Limited error handling
- No loading states

## 💡 Ideas for Enhancement

**Phase 2 Features:**
- Save/resume via email link
- Share results with partner
- Print/PDF export of plan
- Video explanations for each path
- Property valuation API integration
- Real-time broker availability
- Chat with broker directly
- Timeline visualization
- Cost calculators
- Document checklist

## 📞 Support

For questions or issues:
- Check the Implementation Plan: `/IMPLEMENTATION_PLAN.md`
- Review concept documents: `/concepts/`
- Consult technical specs: `/technical-specs/`

---

**Version**: 1.0 (Prototype)  
**Date**: January 9, 2026  
**Status**: Ready for review and testing  
**Next**: Stakeholder feedback → WordPress development
