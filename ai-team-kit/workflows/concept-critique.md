# Concept Critique Workflow

A comprehensive evaluation process combining Product Manager, Design Critic, and Principal Engineer perspectives to assess a concept holistically.

## When to Use This Workflow

- Evaluating new product concepts before development
- Comparing multiple concept alternatives
- Getting multi-perspective assessment
- Making go/no-go decisions on features
- Validating concept direction with stakeholders

## Duration

**Estimated Time:** 2-3 hours for complete analysis

## Prerequisites

- Concept document exists with clear description
- User needs and goals are defined
- Technical constraints are known
- Success criteria established

## Workflow Steps

### Step 1: Product Manager Analysis (30-45 min)

**Objective:** Assess business value and user needs alignment

**Activation:**
```
"Act as the Product Manager specialist (ai-team-kit/specialists/product-manager.md)
and analyze [CONCEPT NAME] for user value and business impact.

Consider:
- Does this solve a real user problem?
- How does it align with business goals?
- What's the value proposition?
- How should we prioritize this?

Use the Product Manager's evaluation format.
Save output to: feedback/pm-analysis-[concept-name]-[date].md"
```

**Key Questions to Answer:**
- What user need does this address?
- How does this drive business goals (lead generation, conversion)?
- What's the MVP vs nice-to-have?
- What are the success metrics?
- How does this compare to alternatives?

**Deliverable:** PM Analysis document with:
- User need assessment
- Business value rating
- Feature prioritization
- Success metrics
- Recommendation

---

### Step 2: Design Critic Evaluation (45-60 min)

**Objective:** Evaluate UX quality, usability, and user experience

**Activation:**
```
"Act as the Design Critic specialist (ai-team-kit/specialists/design-critic.md)
and evaluate [CONCEPT NAME] for UX quality.

Consider:
- User journey flow
- Nielsen's usability heuristics
- Mobile experience
- Accessibility
- Conversion potential

Use the Design Critic's critique format.
Save output to: design-critiques/critique-[concept-name].md"
```

**Key Questions to Answer:**
- Is the user journey clear and intuitive?
- Are there usability issues?
- How well does it work on mobile?
- Is it accessible (WCAG 2.1 AA)?
- Will it convert well?
- What are the critical UX improvements needed?

**Deliverable:** Design Critique document with:
- Overall UX rating
- Strengths and weaknesses
- User journey evaluation
- Heuristic analysis
- Specific recommendations

---

### Step 3: Principal Engineer Assessment (30-45 min)

**Objective:** Assess technical feasibility, effort, and risks

**Activation:**
```
"Act as the Principal Engineer specialist (ai-team-kit/specialists/principal-engineer.md)
and assess the technical feasibility of [CONCEPT NAME].

Consider:
- Can we build this in WordPress?
- What's the implementation complexity?
- What are the performance implications?
- What are the technical risks?
- What's the effort estimate?

Use the Principal Engineer's feasibility assessment format.
Save output to: technical-specs/feasibility-[concept-name].md"
```

**Key Questions to Answer:**
- Is this technically feasible given our constraints?
- What's the implementation approach?
- What's the effort estimate (T-shirt size)?
- What are the technical risks?
- What's the performance impact?
- Are there integration challenges?

**Deliverable:** Technical Feasibility document with:
- Feasibility verdict
- Implementation approach
- Effort estimate
- Risk assessment
- Technical recommendations

---

### Step 4: Synthesis & Recommendation (30-45 min)

**Objective:** Combine all perspectives into coherent recommendation

**Activation:**
```
"Based on the three specialist analyses:
1. Product Manager analysis (feedback/pm-analysis-[concept-name]-[date].md)
2. Design Critic evaluation (design-critiques/critique-[concept-name].md)
3. Principal Engineer assessment (technical-specs/feasibility-[concept-name].md)

Synthesize findings and provide an overall recommendation.

Use this format:
- Executive Summary
- Key Findings (from each specialist)
- Scoring Matrix
- Overall Recommendation
- Next Steps

Save to: design-critiques/synthesis-[concept-name].md"
```

**Synthesis Framework:**

```markdown
# Concept Evaluation Synthesis: [CONCEPT NAME]

## Executive Summary

[2-3 sentence overall recommendation]

## Evaluation Scores

| Criterion | Weight | Score (1-10) | Weighted Score | Notes |
|-----------|--------|--------------|----------------|-------|
| User Value | 30% | [X] | [Y] | [From PM] |
| User Experience | 25% | [X] | [Y] | [From Design Critic] |
| Technical Feasibility | 20% | [X] | [Y] | [From Engineer] |
| Business Impact | 15% | [X] | [Y] | [From PM] |
| Differentiation | 10% | [X] | [Y] | [From PM/Design] |

**Total Weighted Score:** [X.XX / 10]

## Key Findings

### From Product Manager:
- ✅ Strengths: [List]
- ⚠️ Concerns: [List]
- 📊 Business Value: [Rating and rationale]

### From Design Critic:
- ✅ Strengths: [List]
- ⚠️ Concerns: [List]
- 📊 UX Quality: [Rating and rationale]

### From Principal Engineer:
- ✅ Strengths: [List]
- ⚠️ Concerns: [List]
- 📊 Feasibility: [Rating and effort estimate]

## Areas of Agreement

All specialists agree on:
1. [Point of consensus]
2. [Point of consensus]

## Areas of Concern

Multiple specialists flagged:
1. [Shared concern] - Raised by [PM/Design/Engineering]
2. [Shared concern] - Raised by [specialists]

## Trade-Offs Identified

**High Value but Complex:**
- [Feature or aspect that's valuable but difficult]
- Recommendation: [How to handle]

**Low Effort but Limited Value:**
- [Feature that's easy but limited impact]
- Recommendation: [How to handle]

## Overall Recommendation

**Verdict:** [Pursue / Refine & Pursue / Deprioritize / Do Not Pursue]

**Rationale:**
[Evidence-based reasoning combining all three perspectives]

**Confidence Level:** [High / Medium / Low]

## If We Pursue This Concept

### Must Have (Critical for Success):
1. [Requirement from evaluation]
2. [Requirement from evaluation]

### Should Have (Important Improvements):
1. [Recommendation from evaluation]
2. [Recommendation from evaluation]

### Could Have (Nice to Have):
1. [Enhancement suggestion]
2. [Enhancement suggestion]

## Risks & Mitigation

| Risk | Source | Severity | Mitigation Strategy |
|------|--------|----------|---------------------|
| [Risk] | [Which specialist identified] | [H/M/L] | [How to address] |

## Next Steps

### Immediate Actions:
1. [Specific next step]
2. [Specific next step]

### Before Development:
1. [Validation or refinement needed]
2. [Additional information required]

### Success Criteria:
- [ ] [How we'll measure success]
- [ ] [How we'll measure success]
```

**Deliverable:** Synthesis document with overall recommendation

---

## Workflow Output Summary

After completing all steps, you will have:

1. **PM Analysis** (`feedback/pm-analysis-[concept]-[date].md`)
   - User value assessment
   - Business impact
   - Prioritization

2. **Design Critique** (`design-critiques/critique-[concept].md`)
   - UX quality evaluation
   - Usability issues
   - Recommendations

3. **Technical Feasibility** (`technical-specs/feasibility-[concept].md`)
   - Implementation approach
   - Effort estimate
   - Risk assessment

4. **Synthesis** (`design-critiques/synthesis-[concept].md`)
   - Combined recommendation
   - Scoring matrix
   - Next steps

---

## Tips for Success

### Before Starting:
- ✅ Have concept document ready and clear
- ✅ Define what decisions this evaluation will inform
- ✅ Set aside time for all four steps
- ✅ Prepare to share findings with stakeholders

### During Execution:
- ✅ Complete steps in order (PM → Design → Engineering → Synthesis)
- ✅ Save each output before moving to next step
- ✅ Review each output to ensure quality
- ✅ Note questions that arise for follow-up

### After Completion:
- ✅ Share synthesis with stakeholders
- ✅ Schedule decision meeting
- ✅ Document decision and rationale
- ✅ If pursuing concept, create implementation plan

---

## Variations

### Light Version (Faster)
Skip Step 4 synthesis, just review three analyses side-by-side.  
**Time:** 1.5-2 hours

### Deep Dive Version
Add User Researcher step before PM Analysis to validate assumptions.  
**Time:** 3-4 hours

### Comparative Version
Run full workflow on 2-3 concepts, then compare in synthesis.  
**Time:** 6-8 hours for 3 concepts

---

## Example Activation (Complete Workflow)

```
"I need to evaluate Concept 02: Decision Tree Wizard using the concept-critique workflow.

Step 1: Act as Product Manager specialist and analyze this concept for user value.
[Wait for response, save output]

Step 2: Act as Design Critic specialist and evaluate UX quality.
[Wait for response, save output]

Step 3: Act as Principal Engineer specialist and assess technical feasibility.
[Wait for response, save output]

Step 4: Synthesize all three analyses and provide overall recommendation.
[Wait for response, save output]

Please execute each step sequentially."
```

---

## Success Criteria

Workflow is successful when:
- [ ] All four deliverables are complete
- [ ] Clear recommendation made (pursue/refine/deprioritize)
- [ ] Stakeholders can make informed decision
- [ ] Next steps are actionable
- [ ] Trade-offs are explicitly stated

---

**Version:** 1.0  
**Last Updated:** 2026-01-08  
**Maintained By:** AI Team Kit
