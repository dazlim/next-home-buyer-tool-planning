// Quick Path Finder - Decision Logic and Interactions
// ============================================================================

// Decision Matrix - Maps answers to recommendations
const decisionMatrix = {
    // Format: "owns|found|concern" -> recommendation
    "yes|found|deposit": "buy_first_bridging",
    "yes|found|timing": "buy_first_bridging",
    "yes|found|costs": "conditional_purchase",
    "yes|found|finding": "buy_first_bridging",
    
    "yes|looking|deposit": "sell_first",
    "yes|looking|timing": "conditional_purchase",
    "yes|looking|costs": "sell_first",
    "yes|looking|finding": "buy_first_bridging",
    
    "yes|exploring|deposit": "general_guidance",
    "yes|exploring|timing": "general_guidance",
    "yes|exploring|costs": "general_guidance",
    "yes|exploring|finding": "general_guidance",
    
    "no|found|deposit": "first_home_buyer",
    "no|found|timing": "first_home_buyer",
    "no|found|costs": "first_home_buyer",
    "no|found|finding": "first_home_buyer",
    
    "no|looking|deposit": "first_home_buyer_exploring",
    "no|looking|timing": "first_home_buyer_exploring",
    "no|looking|costs": "first_home_buyer_exploring",
    "no|looking|finding": "first_home_buyer_exploring",
    
    "no|exploring|deposit": "first_home_buyer_exploring",
    "no|exploring|timing": "first_home_buyer_exploring",
    "no|exploring|costs": "first_home_buyer_exploring",
    "no|exploring|finding": "first_home_buyer_exploring",
};

// Recommendation Content
const recommendations = {
    buy_first_bridging: {
        title: "Buy First with Bridging Loan",
        icon: "🏡",
        why: [
            "You've found your next home - securing it is the priority",
            "This approach lets you buy before selling",
            "No need for temporary accommodation",
            "Timing coordination is handled by the bridging period"
        ],
        what: "A bridging loan is a short-term loan that lets you buy your next property before selling your current home. It 'bridges' the gap between buying and selling, so you don't lose your dream property.",
        details: {
            "Typical cost": "$2,500-$4,000/month",
            "Typical duration": "3-6 months",
            "Best for": "Competitive markets where speed matters"
        },
        nextSteps: [
            "Get your current property valued",
            "Speak with a broker about bridging loan pre-approval",
            "Understand your maximum budget for next property",
            "Make your offer with confidence"
        ]
    },
    
    conditional_purchase: {
        title: "Conditional Purchase (Subject to Sale)",
        icon: "🤝",
        why: [
            "You want to minimize financial stress",
            "This approach coordinates timing automatically",
            "No bridging loan costs",
            "Good balance between security and flexibility"
        ],
        what: "A conditional purchase means your offer to buy is conditional on selling your current home first. Both transactions happen in a coordinated way, with settlement dates aligned.",
        details: {
            "Typical cost": "$0 (no bridging required)",
            "Typical duration": "90-120 days settlement",
            "Best for": "Buyers with negotiating power in softer markets"
        },
        nextSteps: [
            "Get your property ready to sell",
            "Find a real estate agent to list your home",
            "Make conditional offers on properties you like",
            "Work with broker to have finance pre-approved"
        ]
    },
    
    sell_first: {
        title: "Sell First, Then Buy",
        icon: "🏠",
        why: [
            "You'll have financial certainty before buying",
            "No bridging costs or double mortgages",
            "Know exactly what you can afford",
            "Lower financial risk"
        ],
        what: "This is the safest financial approach - sell your current home first, then use the proceeds to buy your next property. You'll need temporary accommodation between properties.",
        details: {
            "Typical cost": "Temporary accommodation ($400-$800/week)",
            "Typical duration": "Varies (depends on market)",
            "Best for": "Buyers who prioritize financial certainty"
        },
        nextSteps: [
            "Get your property valued and ready to sell",
            "Find a real estate agent",
            "Plan temporary accommodation options",
            "Start searching for your next home while selling"
        ]
    },
    
    general_guidance: {
        title: "Explore Your Options First",
        icon: "🗺️",
        why: [
            "You're still in the exploration phase",
            "Smart to understand all options before committing",
            "No rush to make decisions yet",
            "Time to build your knowledge and confidence"
        ],
        what: "Since you're just exploring, now is the perfect time to learn about different approaches, understand your finances, and figure out what strategy suits you best.",
        details: {
            "Best first step": "Speak with a broker to understand borrowing capacity",
            "Timeline": "Take your time - start when you're ready",
            "Focus": "Education and preparation"
        },
        nextSteps: [
            "Calculate your potential borrowing capacity",
            "Review your current financial position",
            "Research property markets you're interested in",
            "Speak with a broker for personalized advice"
        ]
    },
    
    first_home_buyer: {
        title: "First Home Buyer Path",
        icon: "🎉",
        why: [
            "You're entering the property market for the first time",
            "You may be eligible for first home buyer benefits",
            "No existing property to coordinate with",
            "Exciting journey ahead!"
        ],
        what: "As a first home buyer, you'll focus on saving your deposit, getting pre-approved, and finding the right property. There are government schemes and benefits that can help.",
        details: {
            "First Home Loan Deposit Scheme": "Buy with as little as 5% deposit",
            "First Home Owner Grant": "Check eligibility in your state",
            "Stamp duty concessions": "May be available depending on location"
        },
        nextSteps: [
            "Check your borrowing capacity",
            "Explore first home buyer government schemes",
            "Start saving your deposit",
            "Get pre-approved before you start looking seriously"
        ]
    },
    
    first_home_buyer_exploring: {
        title: "First Home Buyer - Exploration Phase",
        icon: "🌟",
        why: [
            "You're taking the right first steps",
            "Plenty of time to learn and prepare",
            "Building knowledge now will help later",
            "No pressure - explore at your own pace"
        ],
        what: "You're at the start of an exciting journey! Now is the time to learn about the home buying process, understand what you can afford, and start building your deposit.",
        details: {
            "Timeline": "Take your time to learn and save",
            "Focus": "Education, savings, and preparation",
            "Resources": "Government schemes, calculators, broker advice"
        },
        nextSteps: [
            "Use our borrowing calculator to see what you might afford",
            "Learn about government first home buyer schemes",
            "Start or boost your savings plan",
            "Speak with a broker when you're ready to get serious"
        ]
    },
    
    default: {
        title: "Let's Talk to an Expert",
        icon: "💬",
        why: [
            "Your situation is unique",
            "A broker can provide personalized advice",
            "Every circumstance is different"
        ],
        what: "Based on your answers, we recommend speaking directly with a Mortgage Choice broker who can understand your full situation and provide tailored guidance.",
        details: {
            "Next step": "Free consultation with a broker",
            "What to expect": "Personalized advice for your specific situation",
            "Timeline": "Book a call at your convenience"
        },
        nextSteps: [
            "Book a free consultation with a broker",
            "Prepare questions about your specific situation",
            "Bring any financial documents if you have them"
        ]
    }
};

// State Management
let currentAnswers = {
    owns: null,
    found: null,
    concern: null
};

// Initialize Quick Path Finder
document.addEventListener('DOMContentLoaded', function() {
    initializeQuickPathFinder();
});

function initializeQuickPathFinder() {
    // Get DOM elements
    const getRecommendationBtn = document.getElementById('qpfGetRecommendation');
    const startOverBtn = document.getElementById('qpfStartOver');
    const questionSection = document.getElementById('qpfQuestions');
    const resultsSection = document.getElementById('qpfResults');
    
    // Radio button change listeners
    const radioInputs = document.querySelectorAll('#qpfQuestions input[type="radio"]');
    radioInputs.forEach(input => {
        input.addEventListener('change', handleRadioChange);
    });
    
    // Button listeners
    if (getRecommendationBtn) {
        getRecommendationBtn.addEventListener('click', handleGetRecommendation);
    }
    
    if (startOverBtn) {
        startOverBtn.addEventListener('click', handleStartOver);
    }
    
    // "See All Options" button in results
    const btnSeeAllOptions = document.getElementById('btnSeeAllOptions');
    if (btnSeeAllOptions) {
        btnSeeAllOptions.addEventListener('click', showAllOptions);
    }
    
    // "Try Decision Wizard" button
    const btnDecisionWizard = document.getElementById('btnDecisionWizard');
    if (btnDecisionWizard) {
        btnDecisionWizard.addEventListener('click', () => {
            document.getElementById('decisionWizard').scrollIntoView({ behavior: 'smooth' });
            // Optionally auto-start wizard
            setTimeout(() => {
                const startWizardBtn = document.getElementById('startWizard');
                if (startWizardBtn) startWizardBtn.click();
            }, 600);
        });
    }
}

function handleRadioChange(event) {
    const name = event.target.name;
    const value = event.target.value;
    currentAnswers[name] = value;
    
    // Check if all questions are answered
    const allAnswered = currentAnswers.owns && currentAnswers.found && currentAnswers.concern;
    const getRecommendationBtn = document.getElementById('qpfGetRecommendation');
    
    if (getRecommendationBtn) {
        getRecommendationBtn.disabled = !allAnswered;
    }
    
    // Track event
    trackEvent('qpf_question_answered', {
        question: name,
        answer: value
    });
}

function handleGetRecommendation() {
    // Get recommendation based on answers
    const key = `${currentAnswers.owns}|${currentAnswers.found}|${currentAnswers.concern}`;
    const recommendationKey = decisionMatrix[key] || 'default';
    const recommendation = recommendations[recommendationKey];
    
    // Display results
    displayRecommendation(recommendation);
    
    // Track event
    trackEvent('qpf_recommendation_shown', {
        answers: currentAnswers,
        recommendation: recommendationKey
    });
    
    // Scroll to results
    setTimeout(() => {
        document.getElementById('qpfResults').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

function displayRecommendation(recommendation) {
    const questionSection = document.getElementById('qpfQuestions');
    const resultsSection = document.getElementById('qpfResults');
    
    // Hide questions, show results
    questionSection.style.display = 'none';
    resultsSection.style.display = 'block';
    
    // Populate results
    document.getElementById('resultTitle').textContent = recommendation.title;
    
    // Why section
    const whyHTML = `
        <h4>Why this works for you:</h4>
        <ul>
            ${recommendation.why.map(point => `<li>${point}</li>`).join('')}
        </ul>
    `;
    document.getElementById('resultWhy').innerHTML = whyHTML;
    
    // What section
    const whatHTML = `
        <h4>What is this approach?</h4>
        <p>${recommendation.what}</p>
    `;
    document.getElementById('resultWhat').innerHTML = whatHTML;
    
    // Details section
    const detailsHTML = `
        <h4>Key Details:</h4>
        ${Object.entries(recommendation.details).map(([key, value]) => `
            <div class="detail-row">
                <span><strong>${key}:</strong></span>
                <span>${value}</span>
            </div>
        `).join('')}
    `;
    document.getElementById('resultDetails').innerHTML = detailsHTML;
    
    // Next steps
    const stepsHTML = `
        <h4>Your Next Steps:</h4>
        <ol>
            ${recommendation.nextSteps.map(step => `<li>${step}</li>`).join('')}
        </ol>
    `;
    document.getElementById('resultNextSteps').innerHTML = stepsHTML;
}

function handleStartOver() {
    // Reset state
    currentAnswers = {
        owns: null,
        found: null,
        concern: null
    };
    
    // Clear all radio selections
    const radioInputs = document.querySelectorAll('#qpfQuestions input[type="radio"]');
    radioInputs.forEach(input => {
        input.checked = false;
    });
    
    // Show questions, hide results
    document.getElementById('qpfQuestions').style.display = 'block';
    document.getElementById('qpfResults').style.display = 'none';
    
    // Disable button
    const getRecommendationBtn = document.getElementById('qpfGetRecommendation');
    if (getRecommendationBtn) {
        getRecommendationBtn.disabled = true;
    }
    
    // Scroll to top of tool
    document.getElementById('quickPathFinder').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
    
    // Track event
    trackEvent('qpf_start_over', {});
}

function showAllOptions() {
    // This would open a modal or expand a section showing all path options
    // For now, just show an alert
    alert('This would show all possible paths in a comparison view.\n\nOptions:\n- Buy First with Bridging\n- Conditional Purchase\n- Sell First\n- First Home Buyer\n- And more...');
    
    trackEvent('qpf_see_all_options', {
        from_recommendation: document.getElementById('resultTitle').textContent
    });
}

// Analytics tracking helper
function trackEvent(eventName, eventData) {
    // In production, this would send to Google Analytics, Segment, etc.
    console.log('📊 Event:', eventName, eventData);
    
    // Example: Google Analytics 4
    // if (window.gtag) {
    //     gtag('event', eventName, eventData);
    // }
    
    // Example: Custom analytics endpoint
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ event: eventName, data: eventData, timestamp: Date.now() })
    // });
}

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        recommendations,
        decisionMatrix,
        trackEvent
    };
}
