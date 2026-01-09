# Technical Review Workflow

A focused technical assessment process for evaluating feasibility, effort, and implementation approach for features or concepts.

## When to Use This Workflow

- Need technical feasibility assessment quickly
- Want effort estimates before committing
- Evaluating technical risks
- Choosing between implementation approaches
- Planning sprint/phase scope

## Duration

**Estimated Time:** 1-2 hours for complete analysis

## Prerequisites

- Feature or concept clearly defined
- Technical requirements known
- Platform constraints documented
- Timeline context available

## Workflow Steps

### Step 1: Technical Feasibility Assessment (30-45 min)

**Objective:** Determine if we can build this given constraints

**Activation:**
```
"Act as the Principal Engineer specialist (ai-team-kit/specialists/principal-engineer.md)
and assess the technical feasibility of [FEATURE/CONCEPT].

Platform: [Your platform, e.g., WordPress]
Constraints: [Performance, timeline, etc.]
Requirements: [What it needs to do]

Focus on:
- Can we build this?
- What approach would work?
- What are the technical challenges?

Use the feasibility assessment format.
Save to: technical-specs/feasibility-[feature-name].md"
```

**Key Questions:**
- Is this technically possible on our platform?
- What implementation approach should we use?
- What are the main technical challenges?
- Are there platform limitations we'll hit?
- Do we have the technical capabilities needed?

**Deliverable:** Feasibility document with:
- Feasible? (Yes/No/With caveats)
- Implementation approach
- Technical challenges
- Platform considerations

---

### Step 2: Effort Estimation (20-30 min)

**Objective:** Estimate development effort and timeline

**Activation:**
```
"Continuing as Principal Engineer, estimate the development effort for [FEATURE].

Break down into:
- Core functionality development
- Integration work
- Testing & QA
- Buffer for unknowns

Platform: [Your platform]
Team: [Your team size/composition]

Provide:
- Task breakdown
- Time estimates
- T-shirt size
- Confidence level

Use the effort estimation format.
Append to: technical-specs/feasibility-[feature-name].md"
```

**Key Questions:**
- How long will this take to build?
- What are the major development tasks?
- What's the effort in days/weeks?
- What's our confidence level?
- What assumptions affect the estimate?

**Deliverable:** Effort estimate with:
- Task breakdown
- Time estimates (days/weeks)
- T-shirt sizing (XS/S/M/L/XL)
- Confidence level (High/Medium/Low)
- Key assumptions

---

### Step 3: Risk Analysis (20-30 min)

**Objective:** Identify and assess technical risks

**Activation:**
```
"Continuing as Principal Engineer, identify technical risks for [FEATURE].

Consider:
- Implementation risks (complexity, unknowns)
- Integration risks (third-party dependencies)
- Performance risks (scale, mobile)
- Security risks (data handling)
- Timeline risks (what could delay us)

For each risk:
- Probability (High/Medium/Low)
- Impact (High/Medium/Low)
- Mitigation strategy

Use risk assessment format.
Append to: technical-specs/feasibility-[feature-name].md"
```

**Key Questions:**
- What could go wrong technically?
- What are our biggest risks?
- What dependencies might cause issues?
- What unknowns exist?
- How can we mitigate each risk?

**Deliverable:** Risk assessment with:
- Risk identification
- Probability and impact ratings
- Mitigation strategies
- Risk matrix

---

### Step 4: Implementation Recommendation (15-20 min)

**Objective:** Provide clear technical recommendation

**Activation:**
```
"Based on the feasibility assessment, effort estimate, and risk analysis,
provide your final technical recommendation for [FEATURE].

Should we:
a) Build as described
b) Build with modifications (specify)
c) Defer to future phase
d) Not build (too risky/complex)

Provide:
- Clear recommendation
- Rationale
- Any conditions/caveats
- Alternative approaches if applicable

Format as executive summary.
Append to: technical-specs/feasibility-[feature-name].md"
```

**Recommendation Structure:**

```markdown
# Technical Recommendation: [FEATURE]

## Summary

**Recommendation:** [Build / Build with modifications / Defer / Do not build]  
**Complexity:** [Low / Medium / High / Very High]  
**Effort:** [T-shirt size] - [X weeks]  
**Risk Level:** [Low / Medium / High]  
**Confidence:** [High / Medium / Low]  

## Rationale

[Why this recommendation, based on feasibility, effort, and risks]

## If We Proceed

**Recommended Approach:**
[Specific implementation strategy]

**Timeline:**
- Development: [X weeks]
- Testing: [X weeks]
- Total: [X weeks]

**Team Needed:**
- [X] developers
- [X] QA engineers
- [If any specialists needed]

**Dependencies:**
- [External dependencies]
- [Internal dependencies]

**Critical Success Factors:**
- [What must go right]
- [What must be in place]

## Alternatives Considered

**Option A: [Alternative approach]**
- Pros: [Benefits]
- Cons: [Drawbacks]
- Effort: [Comparison]

## Open Questions

Technical unknowns requiring investigation:
1. [Question needing research]
2. [Question needing stakeholder input]

## Next Steps

Technical actions:
1. [Immediate next step]
2. [Follow-up investigation]
3. [Proof of concept if needed]
```

**Deliverable:** Clear recommendation with rationale

---

## Workflow Output Summary

After completing all steps, you will have one comprehensive document:

**Technical Assessment** (`technical-specs/feasibility-[feature].md`) containing:

1. **Feasibility Assessment**
   - Can we build this?
   - Implementation approach
   - Technical challenges

2. **Effort Estimate**
   - Task breakdown
   - Time estimates
   - T-shirt size
   - Confidence level

3. **Risk Analysis**
   - Identified risks
   - Probability and impact
   - Mitigation strategies

4. **Recommendation**
   - Build/defer/don't build
   - Rationale
   - Next steps

---

## Tips for Success

### Before Starting:
- ✅ Have feature requirements clearly defined
- ✅ Know platform constraints
- ✅ Understand timeline context
- ✅ Have technical specs handy

### During Execution:
- ✅ Be specific about requirements
- ✅ Include actual constraints (not hypothetical)
- ✅ Ask for clarification on assumptions
- ✅ Challenge estimates if they seem off

### After Completion:
- ✅ Review recommendation with team
- ✅ Validate assumptions with stakeholders
- ✅ Get second opinion on complex features
- ✅ Update as new information emerges

---

## Variations

### Quick Review (30 min)
Skip detailed risk analysis, focus on feasibility + rough estimate.  
**Use for:** Small features, quick decisions

### Deep Dive (3-4 hours)
Add architecture design, proof of concept planning, alternative analyses.  
**Use for:** Complex features, major technical decisions

### Comparative Review
Run workflow on 2-3 implementation approaches, compare in Step 4.  
**Use for:** Choosing between technical approaches

---

## Common Scenarios

### Scenario 1: "Is this feature possible?"

Run Steps 1 + 4 (Feasibility + Recommendation)  
**Time:** 45-60 min  
**Output:** Clear yes/no with brief rationale

### Scenario 2: "How long will this take?"

Run Steps 1 + 2 (Feasibility + Effort)  
**Time:** 60-75 min  
**Output:** Implementation approach + time estimate

### Scenario 3: "What are the risks?"

Run Steps 1 + 3 (Feasibility + Risk Analysis)  
**Time:** 60-75 min  
**Output:** Risk assessment with mitigation

### Scenario 4: "Should we build this?" (Full)

Run all 4 steps  
**Time:** 90-120 min  
**Output:** Complete technical assessment + recommendation

---

## Example Activation (Complete Workflow)

```
"I need a technical review of the 'Save and Resume' feature using the technical-review workflow.

Feature: Allow users to save progress and resume later via email link
Platform: WordPress
Timeline: Phase 1 (12 weeks)
Constraints: Performance <2s, mobile-first

Step 1: Assess technical feasibility
[Wait for response]

Step 2: Estimate development effort
[Wait for response]

Step 3: Identify and assess risks
[Wait for response]

Step 4: Provide technical recommendation
[Wait for response]

Please execute each step, appending to a single technical assessment document."
```

---

## Integration with Other Workflows

### After Concept Critique
If concept is approved, run Technical Review on specific features.

### Before Sprint Planning
Run Technical Review on features being considered for sprint.

### During Grooming
Use for effort estimation and risk identification.

### For Architecture Decisions
Deep Dive variation for major technical choices.

---

## Success Criteria

Review is successful when:
- [ ] Clear feasibility answer (yes/no/with caveats)
- [ ] Realistic effort estimate with confidence level
- [ ] Risks identified with mitigation plans
- [ ] Clear recommendation made
- [ ] Next steps defined
- [ ] Team can make informed decision

---

## Decision Matrix

Use this to interpret results:

| Feasibility | Effort | Risk | Recommendation |
|-------------|--------|------|----------------|
| Yes | Low (S) | Low | **Build now** |
| Yes | Medium (M) | Low | **Build now** |
| Yes | High (L) | Low | Build in dedicated sprint |
| Yes | Any | High | Investigate risks first |
| With caveats | Any | Any | Clarify caveats, re-assess |
| No | - | - | **Don't build** (or major redesign) |

---

## Follow-Up Actions

### If Recommendation is "Build"
1. Create technical spec (detailed)
2. Break down into tasks
3. Add to backlog/roadmap
4. Assign to sprint

### If Recommendation is "Build with Modifications"
1. Document required changes
2. Get stakeholder approval on changes
3. Re-run quick review if major changes
4. Proceed with modified approach

### If Recommendation is "Defer"
1. Document why (effort, risk, or priority)
2. Define what would need to change
3. Set review date
4. Consider MVP alternative

### If Recommendation is "Don't Build"
1. Document rationale
2. Explore alternatives
3. Communicate to stakeholders
4. Archive technical assessment

---

**Version:** 1.0  
**Last Updated:** 2026-01-08  
**Maintained By:** AI Team Kit
