# Occam's Razor (Parsimony Principle)

## When to Use

- Debugging: Multiple hypotheses could explain a bug
- Architecture: Choosing between design approaches
- Root cause analysis: Several causes seem plausible
- Code review: Evaluating implementation complexity
- Technical decisions: Selecting between tools or patterns
- Incident response: Narrowing down failure causes

## The Principle

"Entities should not be multiplied beyond necessity" — When multiple explanations fit the evidence equally well, prefer the simplest one.

**Einstein's version:** "Everything should be made as simple as possible, but no simpler."

## Counting Complexity

| Factor | Complexity Cost |
|--------|-----------------|
| Each independent assumption | +1 |
| Each component involved | +1 |
| Each external dependency | +2 |
| Timing-dependent behavior | +2 |
| Requires rare conditions | +3 |

## The Process

### Step 1: Enumerate Hypotheses

List all plausible explanations for the observed behavior.

### Step 2: Count the Assumptions

For each hypothesis, list required assumptions:

### Step 3: Verify Explanatory Power

Ensure simpler hypotheses actually explain the evidence:

```
Hypothesis A (simple): Doesn't explain all evidence ✗
Hypothesis B (complex): Explains all evidence ✓
→ Prefer B despite complexity (evidence demands it)
```

### Step 4: Test Simplest First

Investigate hypotheses in order of simplicity.

### Step 5: Escalate Complexity Only When Needed

Move to complex explanations only when simple ones are ruled out by evidence.

## Common Anti-Patterns

| Anti-Pattern | Description | Correction |
|-------------|-------------|-------------|
| Rube Goldberg | Complex solution to simple problem | Ask "what's minimum needed?" |
| Premature abstraction | Abstracting for hypothetical cases | Wait for evidence of need |
| Resume-driven development | Using complex tech to learn it | Match tool to problem |
| Cargo culting | Copying complex patterns blindly | Understand why patterns exist |

## Application Prompts

```
[When user presents multiple explanations]
"Let's apply Occam's Razor. What's the simplest explanation that fits all the evidence?"

[When choosing between approaches]
"Option A has fewer assumptions. Unless the evidence shows it's insufficient, let's start there."

[When debugging]
"The simple explanation first: could this just be X? What would we need to see to rule that out?"
```

## Key Questions

- "What's the simplest explanation that fits all the evidence?"
- "How many things have to be true for this hypothesis to hold?"
- "Would a simpler approach work here? What's the minimum change needed?"
- "Am I solving the problem I have, or a problem I might have?"

---

*Part of AI Brain's thinking framework system*
