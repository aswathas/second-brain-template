# Inversion Thinking

## When to Use

- Planning a new project, feature, or initiative
- Evaluating a decision before committing
- Identifying risks that optimistic thinking obscures
- Stuck on how to achieve a positive outcome
- Need to challenge assumptions in a plan
- Writing requirements or acceptance criteria

## The Process

### Step 1: Define the Goal Clearly

State what success looks like:
```
Goal: "Ship a reliable system by Q2"
Goal: "Build a high-performing team"
Goal: "Launch product with strong user retention"
```

### Step 2: Invert — Ask "How Would I Fail?"

List all ways to guarantee failure, ruin, or the opposite of your goal:

```
Goal: Ship reliable system
Inversions (How to guarantee failure):
- Skip security review and pen testing
- No rate limiting or brute force protection
- Store passwords in plaintext
- No monitoring or alerting
- Skip edge cases in testing
- No documentation for on-call
- Single point of failure, no redundancy
- Ignore compliance requirements
- No rollback plan
- Deploy on Friday before vacation
```

### Step 3: Categorize the Failure Modes

Group by type and severity:

| Category | Failure Mode | Severity |
|----------|--------------|----------|
| Security | Plaintext passwords | Critical |
| Security | No rate limiting | High |
| Operations | No monitoring | High |

### Step 4: Convert to Avoidance Checklist

Transform each failure mode into a requirement:

```
Anti-goal: Store passwords in plaintext
→ Requirement: Use bcrypt/argon2 with appropriate work factor

Anti-goal: No rate limiting
→ Requirement: Implement rate limiting with exponential backoff
```

### Step 5: Prioritize by Impact

Focus on avoiding the failures that would be:
- Most damaging if they occurred
- Most likely to occur without explicit prevention
- Hardest to recover from

## Key Questions

- "What would guarantee failure here?"
- "What mistakes do others commonly make?"
- "What am I most likely to overlook?"
- "If this fails spectacularly, what will the postmortem say?"
- "What would I tell someone else to avoid?"

## Application Prompts

```
[When user presents a plan]
"Let me apply inversion. How would this fail spectacularly? What would the postmortem say?"

[When user is planning]
"What would guarantee we regret this decision? What's the worst version of this?"

[When facing a decision]
"The obvious path is X. But what if inverting that — doing the opposite — reveals something?"
```

## The Charlie Munger Quote

"All I want to know is where I'm going to die, so I'll never go there."

Inversion is about systematically avoiding the paths that lead to failure, rather than merely pursuing the paths that lead to success.

---

*Part of AI Brain's thinking framework system*
