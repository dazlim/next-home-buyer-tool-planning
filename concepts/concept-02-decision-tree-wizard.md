# Concept 02: Smart Decision Tree Wizard

**Created by**: Lead Designer + Product Manager
**Date**: 2026-01-08
**Type**: Conversational guided decision-making

---

## Core Concept
A conversational, wizard-style tool that asks smart questions and guides users down a decision tree to determine the optimal moving strategy. More personal, less overwhelming than calculators.

## User Experience Philosophy
- **Conversational**: Feels like chatting with a knowledgeable friend
- **Progressive disclosure**: One question at a time, no overwhelming forms
- **Smart branching**: Questions adapt based on previous answers
- **Visual feedback**: Progress bar, visual confirmations, micro-animations

## User Journey

### Welcome Screen
```
"Let's find the right way for you to move to your next home"

We'll ask a few questions about your situation and goals.
It takes about 3 minutes.

[Start] [See an example]
```

### Question Flow (Adaptive)

**Q1: What best describes your situation?**
□ I've found a property I want to buy
□ I'm actively looking to buy
□ I'm thinking about moving in the next 6 months
□ I'm exploring my options

**Q2: Have you owned property before?**
○ Yes, I currently own my home
○ Yes, but I don't own currently
○ No, this will be my first property

**[Branch A: Current Homeowner Path]**

**Q3: How much is your current home worth approximately?**
[Slider: $300k - $3M] or [I'm not sure - get estimate]

**Q4: How much do you still owe on your mortgage?**
[Slider: $0 - current value] or [I own it outright]

**Q5: What's your timeline to move?**
○ Urgent (found the one!)
○ Within 3 months
○ 3-6 months
○ 6-12 months
○ Just exploring

**Q6: What's your biggest concern about moving?**
□ Finding the right property
□ Getting a good price for my current home
□ Coordinating the timing
□ Having enough deposit for the next one
□ Managing two mortgages temporarily
□ Something else [text input]

**Q7: Which matters most to you?**
(Rank these 3)
- Minimizing financial stress/costs
- Securing my ideal next home
- Moving quickly
- Avoiding temporary accommodation

### Results Screen

Based on your answers, the decision tree arrives at a recommendation:

```
┌─────────────────────────────────────────────────┐
│  Your Recommended Path: Buy First with Bridging │
└─────────────────────────────────────────────────┘

Why this works for you:
✓ You have [X]% equity available
✓ Your timeline is flexible enough to sell within 6 months
✓ You prioritized securing your ideal home
✓ You have income stability to manage bridging period

Here's what this looks like:

[Visual Timeline]
TODAY ──→ Secure new property ──→ Move in ──→ Sell current ──→ Bridge loan paid
         (2-4 weeks)           (4 weeks)   (8-20 weeks)

What you'll need:
• Bridging loan of approximately $[X]
• Monthly cost while bridging: $[Y]
• Buffer savings: $[Z] recommended

Your next steps:
1. Get your current property valued
2. Speak with a Mortgage Choice broker about bridging loan pre-approval
3. Understand your maximum budget for next property

[Speak to a Broker] [Email Me This Plan] [Start Over]
```

### Alternative Paths Shown
```
"We also considered these options for you:

[Expandable] Sell First
  Pros: No bridging costs, clear budget
  Cons: May need temporary accommodation, time pressure
  Why we didn't recommend: You prioritized securing your ideal home

[Expandable] Conditional Purchase
  Pros: Coordinated timing, no bridging
  Cons: Harder in competitive markets
  Why we didn't recommend: Your timeline suggests you may have found property already
```

## Key Features

### Intelligent Branching
- Question order adapts to previous answers
- Skip irrelevant questions (e.g., if "just exploring," don't ask about specific property)
- Smart defaults based on typical scenarios

### Visual Design
- Large, touch-friendly inputs
- Progress indicator (e.g., "Question 3 of 7")
- Smooth transitions between questions
- Illustrations/icons for each question topic
- Color-coded results (not just text)

### Conversational Microcopy
- Friendly, reassuring tone
- Acknowledge user concerns ("We get it, coordinating timing is tricky!")
- Explain why we're asking each question
- Use "you" and "your" throughout

### Trust Elements
- "Your information is private and not stored" message
- "Based on [X] similar scenarios" social proof
- Clear disclaimers (e.g., "estimates only, broker will provide accurate figures")

### Mobile-First
- One question per screen on mobile
- Swipe to advance/go back
- Large tap targets
- Minimal typing (sliders, radio buttons, checkboxes)

## Technical Approach (WordPress)

### Architecture
- **Frontend**: Vue.js or vanilla JS decision tree engine
- **Decision Logic**: JSON-based question tree (easily updatable)
- **State Management**: Client-side only (privacy-first)
- **WordPress Plugin**: Custom shortcode + admin panel

### Decision Tree Structure (JSON)
```json
{
  "questions": [
    {
      "id": "q1",
      "text": "What best describes your situation?",
      "type": "radio",
      "options": [
        {"value": "found", "label": "I've found a property I want to buy", "next": "q2"},
        {"value": "looking", "label": "I'm actively looking", "next": "q2"},
        ...
      ]
    }
  ],
  "outcomes": [
    {
      "id": "buy_first_bridging",
      "title": "Buy First with Bridging",
      "conditions": {
        "q1": ["found", "looking"],
        "equity": ">40%",
        "priority": "secure_home"
      },
      "content": {...}
    }
  ]
}
```

### Plugin Structure
```
wp-content/plugins/mc-decision-wizard/
├── assets/
│   ├── js/
│   │   ├── wizard.js           # Main wizard logic
│   │   ├── decision-engine.js  # Process tree and determine outcome
│   │   └── analytics.js        # Track user path
│   ├── css/wizard.css
│   └── images/                 # Icons and illustrations
├── includes/
│   ├── shortcode.php           # [mc_decision_wizard]
│   ├── admin-panel.php         # Edit decision tree, view analytics
│   ├── lead-capture.php
│   └── email-results.php
├── decision-tree.json          # Editable question tree
└── mc-decision-wizard.php
```

### WordPress Admin Features
- Visual decision tree editor (drag-and-drop questions)
- Outcome templates editor
- A/B test different question flows
- Analytics dashboard (common paths, drop-offs)
- Content management (edit copy without code changes)

## User Experience Details

### Question Types
- Radio buttons (single choice)
- Checkboxes (multiple choice)
- Sliders (ranges)
- Ranking (drag to order)
- Short text (minimal use)

### Micro-interactions
- Checkmark animation on answer selection
- Progress bar fills smoothly
- Gentle vibration on mobile when advancing
- "Thinking..." animation before results (1-2 seconds)
- Confetti or success animation on completion

### Error Handling
- Can't proceed without answering required questions
- "Go back" always available
- "Start over" option at any point
- Auto-save progress (30 seconds idle → prompt to resume)

## Success Metrics
- Completion rate (start to results)
- Average time to complete
- Most common paths taken
- Questions with highest drop-off
- CTA click rate on results screen
- Lead quality from wizard vs other sources

## MVP vs Future

### MVP
- 7-10 core questions
- 4-5 outcome paths
- Basic visual design
- Lead capture + email results
- Mobile responsive

### Future Enhancements
- Natural language input ("Tell us about your situation...")
- Save and resume via email link
- Share results with partner (collaborative decision)
- Video explanations for each outcome
- AI-powered follow-up questions
- Broker matching based on specialist needs

## Differentiation
- More engaging than static calculators
- Less intimidating than forms
- Feels personalized (even though it's automated)
- Faster than scenario modeller (3 min vs 10 min)
- Lower cognitive load (one question at a time)

## Design Considerations

### Personality/Tone
- Friendly but professional
- Empowering not overwhelming
- Honest about complexity
- Non-judgmental about any situation

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader friendly
- High contrast mode
- Clear focus states

### Brand Alignment
- Match realestate.com.au visual style
- Mortgage Choice branding on results
- Consistent with existing page design

## Open Questions
1. How many outcome paths should we support? (4? 6? 10?)
2. Do we need legal approval for decision tree logic?
3. Should we integrate property valuation API?
4. How do we handle edge cases (complex situations)?
5. What happens if user doesn't fit any outcome path?
6. Should we offer "speak to human" escape at every question?
