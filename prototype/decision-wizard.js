// Decision Wizard - Conversational Question Flow
// ============================================================================

// Wizard State
let wizardState = {
    currentQuestion: 0,
    answers: {},
    questionPath: []
};

// Question Tree Definition
const wizardQuestions = [
    {
        id: 'situation',
        question: "What best describes your situation?",
        subtitle: "This helps us understand where you are in your journey",
        type: 'radio',
        options: [
            { value: 'found', label: "I've found a property I want to buy", icon: "✅" },
            { value: 'looking', label: "I'm actively looking to buy", icon: "🔍" },
            { value: 'planning', label: "I'm thinking about moving in the next 6 months", icon: "📅" },
            { value: 'exploring', label: "I'm exploring my options", icon: "💭" }
        ],
        required: true
    },
    {
        id: 'ownership',
        question: "Have you owned property before?",
        subtitle: "This affects what options are available to you",
        type: 'radio',
        options: [
            { value: 'current', label: "Yes, I currently own my home", icon: "🏠" },
            { value: 'previous', label: "Yes, but I don't own currently", icon: "🔑" },
            { value: 'first', label: "No, this will be my first property", icon: "🌟" }
        ],
        required: true
    },
    {
        id: 'currentValue',
        question: "How much is your current home worth approximately?",
        subtitle: "Use the slider or enter an estimate - we'll help you get a precise valuation later",
        type: 'slider',
        min: 300000,
        max: 3000000,
        step: 25000,
        default: 800000,
        format: 'currency',
        showIf: (answers) => answers.ownership === 'current'
    },
    {
        id: 'mortgageOwing',
        question: "How much do you still owe on your mortgage?",
        subtitle: "This helps us calculate your available equity",
        type: 'slider',
        min: 0,
        max: 3000000,
        step: 25000,
        default: 400000,
        format: 'currency',
        showIf: (answers) => answers.ownership === 'current',
        maxValue: (answers) => answers.currentValue || 3000000
    },
    {
        id: 'timeline',
        question: "What's your timeline to move?",
        subtitle: "Be honest - there's no wrong answer!",
        type: 'radio',
        options: [
            { value: 'urgent', label: "Urgent - I've found the one!", icon: "🚀" },
            { value: '3months', label: "Within 3 months", icon: "⏰" },
            { value: '6months', label: "3-6 months", icon: "📅" },
            { value: '12months', label: "6-12 months", icon: "🗓️" },
            { value: 'exploring', label: "Just exploring for now", icon: "🔭" }
        ],
        required: true
    },
    {
        id: 'mainConcern',
        question: "What's your biggest concern about moving?",
        subtitle: "Select the one that worries you most",
        type: 'radio',
        options: [
            { value: 'deposit', label: "Having enough deposit", icon: "💰" },
            { value: 'timing', label: "Coordinating the timing", icon: "⏰" },
            { value: 'property', label: "Finding the right property", icon: "🏡" },
            { value: 'selling', label: "Getting a good price for current home", icon: "💵" },
            { value: 'costs', label: "Managing costs and fees", icon: "💸" },
            { value: 'stress', label: "The overall stress and complexity", icon: "😰" }
        ],
        required: true
    },
    {
        id: 'priorities',
        question: "Which matters most to you?",
        subtitle: "Rank these from most important (1) to least important (3)",
        type: 'ranking',
        options: [
            { value: 'financial', label: "Minimizing financial stress/costs" },
            { value: 'secure', label: "Securing my ideal next home" },
            { value: 'speed', label: "Moving quickly" },
            { value: 'avoid_temp', label: "Avoiding temporary accommodation" }
        ],
        selectCount: 3,
        required: true
    }
];

// Initialize Decision Wizard
document.addEventListener('DOMContentLoaded', function() {
    initializeDecisionWizard();
});

function initializeDecisionWizard() {
    const startWizardBtn = document.getElementById('startWizard');
    const closeWizardBtn = document.getElementById('closeWizard');
    const wizardBackBtn = document.getElementById('wizardBack');
    const wizardNextBtn = document.getElementById('wizardNext');
    
    if (startWizardBtn) {
        startWizardBtn.addEventListener('click', startWizard);
    }
    
    if (closeWizardBtn) {
        closeWizardBtn.addEventListener('click', closeWizard);
    }
    
    if (wizardBackBtn) {
        wizardBackBtn.addEventListener('click', goToPreviousQuestion);
    }
    
    if (wizardNextBtn) {
        wizardNextBtn.addEventListener('click', goToNextQuestion);
    }
}

function startWizard() {
    // Reset state
    wizardState = {
        currentQuestion: 0,
        answers: {},
        questionPath: []
    };
    
    // Hide intro, show wizard container
    document.getElementById('wizardIntro').style.display = 'none';
    document.getElementById('wizardContainer').style.display = 'block';
    
    // Show first question
    showQuestion(0);
    
    // Track event
    trackWizardEvent('wizard_started', {});
    
    // Scroll to wizard
    setTimeout(() => {
        document.getElementById('decisionWizard').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

function closeWizard() {
    // Show intro, hide wizard
    document.getElementById('wizardIntro').style.display = 'block';
    document.getElementById('wizardContainer').style.display = 'none';
    document.getElementById('wizardResults').style.display = 'none';
    
    // Track event
    const progress = (wizardState.currentQuestion / wizardQuestions.length) * 100;
    trackWizardEvent('wizard_closed', {
        progress: progress.toFixed(0) + '%',
        questionsAnswered: Object.keys(wizardState.answers).length
    });
}

function showQuestion(index) {
    const question = getNextQuestion(index);
    
    if (!question) {
        // No more questions - show results
        showWizardResults();
        return;
    }
    
    wizardState.currentQuestion = index;
    wizardState.questionPath.push(question.id);
    
    // Update progress
    const totalQuestions = getTotalQuestionsCount();
    const currentQuestionNumber = wizardState.questionPath.length;
    const progress = (currentQuestionNumber / totalQuestions) * 100;
    
    document.getElementById('wizardProgress').style.width = progress + '%';
    document.getElementById('wizardProgressText').textContent = 
        `Question ${currentQuestionNumber} of ${totalQuestions}`;
    
    // Render question
    renderQuestion(question);
    
    // Update buttons
    updateWizardButtons();
    
    // Track event
    trackWizardEvent('wizard_question_shown', {
        questionId: question.id,
        questionNumber: currentQuestionNumber,
        progress: progress.toFixed(0) + '%'
    });
}

function getNextQuestion(fromIndex) {
    for (let i = fromIndex; i < wizardQuestions.length; i++) {
        const q = wizardQuestions[i];
        
        // Check if question should be shown based on previous answers
        if (q.showIf && !q.showIf(wizardState.answers)) {
            continue; // Skip this question
        }
        
        return q;
    }
    
    return null; // No more questions
}

function getTotalQuestionsCount() {
    let count = 0;
    for (const q of wizardQuestions) {
        if (!q.showIf || q.showIf(wizardState.answers)) {
            count++;
        }
    }
    return count;
}

function renderQuestion(question) {
    const content = document.getElementById('wizardContent');
    
    let html = `
        <div class="wizard-question">
            <h3>${question.question}</h3>
            ${question.subtitle ? `<p>${question.subtitle}</p>` : ''}
            <div class="wizard-input-group">
    `;
    
    switch (question.type) {
        case 'radio':
            html += `<div class="wizard-radio-group">`;
            question.options.forEach(option => {
                const isChecked = wizardState.answers[question.id] === option.value ? 'checked' : '';
                html += `
                    <label class="radio-card">
                        <input type="radio" 
                               name="wizard_${question.id}" 
                               value="${option.value}"
                               ${isChecked}
                               onchange="handleWizardAnswerChange('${question.id}', '${option.value}')">
                        <span class="radio-content">
                            <span class="radio-icon">${option.icon || '📍'}</span>
                            <span class="radio-text">${option.label}</span>
                        </span>
                    </label>
                `;
            });
            html += `</div>`;
            break;
            
        case 'slider':
            const currentValue = wizardState.answers[question.id] || question.default;
            const maxValue = question.maxValue ? question.maxValue(wizardState.answers) : question.max;
            html += `
                <div class="slider-container">
                    <div class="slider-label">
                        <span>Amount:</span>
                        <span class="slider-value" id="slider_${question.id}_display">
                            ${formatCurrency(currentValue)}
                        </span>
                    </div>
                    <input type="range" 
                           id="slider_${question.id}"
                           min="${question.min}" 
                           max="${maxValue}"
                           step="${question.step}"
                           value="${currentValue}"
                           oninput="handleWizardSliderChange('${question.id}', this.value)">
                    ${question.id === 'mortgageOwing' ? `
                        <label style="margin-top: 16px; display: block;">
                            <input type="checkbox" 
                                   id="ownOutright_${question.id}"
                                   onchange="handleOwnOutright('${question.id}')">
                            I own it outright (no mortgage)
                        </label>
                    ` : ''}
                </div>
            `;
            break;
            
        case 'ranking':
            html += `
                <div class="ranking-container">
                    <p><em>Click to select your top ${question.selectCount} priorities (order matters)</em></p>
                    <div class="ranking-list" id="ranking_${question.id}">
                        ${question.options.map(option => `
                            <div class="ranking-item" data-value="${option.value}">
                                <span class="ranking-number"></span>
                                <span class="ranking-label">${option.label}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            // Initialize ranking after render
            setTimeout(() => initializeRanking(question.id, question.selectCount), 50);
            break;
    }
    
    html += `
            </div>
        </div>
    `;
    
    content.innerHTML = html;
}

function handleWizardAnswerChange(questionId, value) {
    wizardState.answers[questionId] = value;
    updateWizardButtons();
    
    trackWizardEvent('wizard_answer_changed', {
        questionId: questionId,
        answer: value
    });
}

function handleWizardSliderChange(questionId, value) {
    wizardState.answers[questionId] = parseInt(value);
    document.getElementById(`slider_${questionId}_display`).textContent = formatCurrency(value);
    updateWizardButtons();
}

function handleOwnOutright(questionId) {
    const checkbox = document.getElementById(`ownOutright_${questionId}`);
    const slider = document.getElementById(`slider_${questionId}`);
    
    if (checkbox.checked) {
        wizardState.answers[questionId] = 0;
        slider.value = 0;
        slider.disabled = true;
        document.getElementById(`slider_${questionId}_display`).textContent = formatCurrency(0);
    } else {
        slider.disabled = false;
    }
    
    updateWizardButtons();
}

function initializeRanking(questionId, selectCount) {
    const items = document.querySelectorAll(`#ranking_${questionId} .ranking-item`);
    let selectedItems = [];
    
    items.forEach(item => {
        item.addEventListener('click', function() {
            const value = this.dataset.value;
            
            // If already selected, remove it
            const existingIndex = selectedItems.indexOf(value);
            if (existingIndex > -1) {
                selectedItems.splice(existingIndex, 1);
                this.classList.remove('selected');
            } else if (selectedItems.length < selectCount) {
                // Add if under limit
                selectedItems.push(value);
                this.classList.add('selected');
            } else {
                // At limit - replace the oldest selection
                const oldestValue = selectedItems.shift();
                document.querySelector(`#ranking_${questionId} [data-value="${oldestValue}"]`)
                    .classList.remove('selected');
                selectedItems.push(value);
                this.classList.add('selected');
            }
            
            // Update numbering
            updateRankingNumbers(questionId, selectedItems);
            
            // Save to state
            wizardState.answers[questionId] = [...selectedItems];
            updateWizardButtons();
        });
    });
}

function updateRankingNumbers(questionId, selectedItems) {
    const items = document.querySelectorAll(`#ranking_${questionId} .ranking-item`);
    items.forEach(item => {
        const value = item.dataset.value;
        const rank = selectedItems.indexOf(value);
        const numberSpan = item.querySelector('.ranking-number');
        
        if (rank > -1) {
            numberSpan.textContent = rank + 1;
            numberSpan.style.display = 'inline-block';
        } else {
            numberSpan.textContent = '';
            numberSpan.style.display = 'none';
        }
    });
}

function updateWizardButtons() {
    const backBtn = document.getElementById('wizardBack');
    const nextBtn = document.getElementById('wizardNext');
    
    // Back button - show if not on first question
    if (wizardState.questionPath.length > 1) {
        backBtn.style.display = 'block';
    } else {
        backBtn.style.display = 'none';
    }
    
    // Next button - enable if current question is answered
    const currentQuestion = wizardQuestions.find(q => 
        q.id === wizardState.questionPath[wizardState.questionPath.length - 1]
    );
    
    const isAnswered = currentQuestion && wizardState.answers[currentQuestion.id] !== undefined;
    nextBtn.disabled = !isAnswered;
}

function goToNextQuestion() {
    showQuestion(wizardState.currentQuestion + 1);
}

function goToPreviousQuestion() {
    // Remove current question from path
    wizardState.questionPath.pop();
    
    // Show previous question
    const previousQuestionId = wizardState.questionPath[wizardState.questionPath.length - 1];
    const previousIndex = wizardQuestions.findIndex(q => q.id === previousQuestionId);
    
    wizardState.currentQuestion = previousIndex;
    wizardState.questionPath.pop(); // Will be re-added by showQuestion
    
    showQuestion(previousIndex);
    
    trackWizardEvent('wizard_back', {
        toQuestion: previousQuestionId
    });
}

function showWizardResults() {
    // Hide wizard container
    document.getElementById('wizardContainer').style.display = 'none';
    
    // Generate and show results
    const results = generateWizardRecommendation();
    displayWizardResults(results);
    
    // Show results section
    document.getElementById('wizardResults').style.display = 'block';
    
    // Track completion
    trackWizardEvent('wizard_completed', {
        answers: wizardState.answers,
        recommendation: results.path
    });
    
    // Scroll to results
    setTimeout(() => {
        document.getElementById('wizardResults').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

function generateWizardRecommendation() {
    const answers = wizardState.answers;
    
    // Calculate equity if homeowner
    let equity = 0;
    let equityPercent = 0;
    if (answers.currentValue && answers.mortgageOwing !== undefined) {
        equity = answers.currentValue - answers.mortgageOwing;
        equityPercent = (equity / answers.currentValue) * 100;
    }
    
    // Determine recommended path based on answers
    let recommendedPath = 'general_guidance';
    let reasoning = [];
    
    if (answers.ownership === 'first') {
        recommendedPath = 'first_home_buyer';
        reasoning.push("You're entering the market for the first time");
        reasoning.push("Explore first home buyer schemes and grants");
    } else if (answers.ownership === 'current') {
        // Logic for current homeowners
        if (equityPercent >= 40 && answers.situation === 'found') {
            recommendedPath = 'buy_first_bridging';
            reasoning.push(`You have ${equityPercent.toFixed(0)}% equity available`);
            reasoning.push("You've found your ideal property");
            reasoning.push("Bridging loan can secure it while you sell");
        } else if (answers.timeline === 'urgent' && equityPercent >= 30) {
            recommendedPath = 'buy_first_bridging';
            reasoning.push("Your urgent timeline requires quick action");
            reasoning.push(`You have ${equityPercent.toFixed(0)}% equity to work with`);
        } else if (answers.mainConcern === 'costs' || equityPercent < 30) {
            recommendedPath = 'sell_first';
            reasoning.push("Selling first provides financial certainty");
            reasoning.push("No bridging costs or double mortgages");
        } else if (answers.situation === 'looking') {
            recommendedPath = 'conditional_purchase';
            reasoning.push("You're actively looking but haven't found property yet");
            reasoning.push("Conditional purchase coordinates timing perfectly");
        }
    }
    
    return {
        path: recommendedPath,
        reasoning: reasoning,
        equity: equity,
        equityPercent: equityPercent,
        answers: answers
    };
}

function displayWizardResults(results) {
    const resultsContainer = document.getElementById('wizardResults');
    
    // Get recommendation details from Quick Path Finder recommendations
    const recDetails = typeof recommendations !== 'undefined' 
        ? recommendations[results.path] 
        : null;
    
    const html = `
        <div class="wizard-results-content">
            <div class="result-header">
                <span class="result-icon">${recDetails ? recDetails.icon : '✨'}</span>
                <h2>${recDetails ? recDetails.title : 'Your Personalized Plan'}</h2>
            </div>
            
            ${results.equity > 0 ? `
                <div class="equity-summary">
                    <h3>Your Financial Position:</h3>
                    <div class="equity-grid">
                        <div class="equity-item">
                            <span class="equity-label">Current Value:</span>
                            <span class="equity-value">${formatCurrency(results.answers.currentValue)}</span>
                        </div>
                        <div class="equity-item">
                            <span class="equity-label">Mortgage Owing:</span>
                            <span class="equity-value">${formatCurrency(results.answers.mortgageOwing)}</span>
                        </div>
                        <div class="equity-item highlight">
                            <span class="equity-label">Available Equity:</span>
                            <span class="equity-value">${formatCurrency(results.equity)} (${results.equityPercent.toFixed(0)}%)</span>
                        </div>
                    </div>
                </div>
            ` : ''}
            
            <div class="result-why">
                <h4>Why this path suits you:</h4>
                <ul>
                    ${results.reasoning.map(point => `<li>${point}</li>`).join('')}
                    ${recDetails ? recDetails.why.slice(0, 2).map(point => `<li>${point}</li>`).join('') : ''}
                </ul>
            </div>
            
            ${recDetails ? `
                <div class="result-what">
                    <h4>How it works:</h4>
                    <p>${recDetails.what}</p>
                </div>
                
                <div class="result-details">
                    <h4>Key Details:</h4>
                    ${Object.entries(recDetails.details).map(([key, value]) => `
                        <div class="detail-row">
                            <span><strong>${key}:</strong></span>
                            <span>${value}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="result-next-steps">
                    <h4>Your Action Plan:</h4>
                    <ol>
                        ${recDetails.nextSteps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
            ` : ''}
            
            <div class="result-cta">
                <button class="btn btn-primary btn-large" onclick="handleBrokerCTA()">
                    🎯 Get Personalized Broker Advice
                </button>
                <button class="btn btn-secondary" onclick="handleEmailResults()">
                    📧 Email Me This Plan
                </button>
            </div>
            
            <div class="wizard-restart">
                <button class="btn-link" onclick="restartWizard()">← Start Over</button>
            </div>
        </div>
    `;
    
    resultsContainer.innerHTML = html;
}

function handleBrokerCTA() {
    alert('This would open a lead capture form to connect with a Mortgage Choice broker.\n\nThe form would include:\n- Name, email, phone\n- Preferred contact time\n- Brief summary of situation\n\nAll wizard answers would be passed to the broker for context.');
    
    trackWizardEvent('wizard_broker_cta_clicked', {
        recommendation: wizardState.answers
    });
}

function handleEmailResults() {
    const email = prompt('Enter your email address to receive your personalized plan:');
    if (email) {
        alert(`Great! We'll send your personalized plan to: ${email}\n\nIn production, this would:\n1. Email a PDF summary\n2. Add to email list\n3. Trigger follow-up sequence`);
        
        trackWizardEvent('wizard_email_results', {
            email: email
        });
    }
}

function restartWizard() {
    closeWizard();
    setTimeout(() => {
        document.getElementById('wizardIntro').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Utility Functions
function formatCurrency(value) {
    return '$' + parseInt(value).toLocaleString();
}

function trackWizardEvent(eventName, eventData) {
    console.log('📊 Wizard Event:', eventName, eventData);
    
    // In production, send to analytics
    if (typeof trackEvent === 'function') {
        trackEvent(eventName, eventData);
    }
}

// Make functions globally accessible for onclick handlers
window.handleWizardAnswerChange = handleWizardAnswerChange;
window.handleWizardSliderChange = handleWizardSliderChange;
window.handleOwnOutright = handleOwnOutright;
window.handleBrokerCTA = handleBrokerCTA;
window.handleEmailResults = handleEmailResults;
window.restartWizard = restartWizard;
