---
description: Create implementation plan with risk assessment
agent: manager
subagent: false
---

# Plan Command

Obtain a planner-authored plan for: $ARGUMENTS

Follow the shared Plan-first handoff contract.

## Your Task

1. Honor the user's requested scope and constraints (including plan-only and no-Git/no-tracking).
2. Ask only questions whose answers could materially change the plan; otherwise state assumptions.
3. Gather source evidence and invoke `planner` once for a new request. Reuse a valid planner-authored plan for the same task. If blocked, pause rather than drafting it yourself. Check the returned packets against the original request.
4. Return the plan and stop. Do not execute it unless the user separately asks.

## Output Format

### Requirements Restatement
[Plan ID and revision, goal, constraints, scope, and non-goals]

### Affected Files and Seams
[Files, interfaces, and test seams involved]

### Implementation Phases
[Preserve the planner's ordered role packets, including test-first steps, integration and independent review.]

### Acceptance Criteria
[A1, A2, ... with expected observable outcomes]

### Baseline and Verification
[Baseline checks and exact verification commands]

### Dependencies
[Ordered dependencies, APIs, services, or prerequisites]

### Risks and Assumptions
- HIGH: [Critical risks that could block implementation]
- MEDIUM: [Moderate risks to address]
- LOW: [Minor concerns]

### Repair Limit
[Default: at most two attempts per failure; include stop, escalation and rollback conditions.]

Assignments may receive sufficient scoped excerpts under the shared contract. Do not add an approval gate unless the user asked for one or the plan includes a materially risky decision that needs their choice.

---

Planning is non-executing by default. Do not use Git, GitHub, tickets, or trackers unless explicitly requested.
