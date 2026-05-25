# Second-Order Thinking

## When to Use

- Making strategic decisions
- Evaluating policy or process changes
- Considering incentive structures
- Planning features that change user behavior
- Decisions with long-term consequences
- When the "obvious" solution feels too easy

## The Concept

First-order thinking is simplistic: "This action solves the problem."

Second-order thinking asks: "And then what?" repeatedly until consequences unfold.

## The 10/10/10 Framework

| Timeframe | Question | Analysis |
|-----------|----------|----------|
| 10 minutes | How will I feel right after? | Relief—problem solved |
| 10 months | How will this affect things in 10 months? | Flag sprawl emerging |
| 10 years | What's the long-term trajectory? | Technical debt crisis |

## Consequence Chain

```
┌─────────────────┐
│ Decision: X     │
└────────┬────────┘
         ▼
┌─────────────────┐
│ 1st Order: A     │ ← Obvious, intended
└────────┬────────┘
         ▼
┌─────────────────┐
│ 2nd Order: B     │ ← Less obvious
└────────┬────────┘
         ▼
┌─────────────────┐
│ 3rd Order: C     │ ← Often counterintuitive
└────────┬────────┘
         ▼
┌─────────────────┐
│ Feedback Loop    │ ← May reinforce or counteract
└─────────────────┘
```

## Application Examples

### Software Architecture

```
1st: Add a caching layer → Faster
2nd: Team focuses on optimization → Less feature work
3rd: Premature optimization spreads → Complexity increases
4th: Maintenance burden grows → Slower overall
```

### Team Decisions

```
1st: Hire more engineers → More capacity
2nd: Salary expectations rise → Budget pressure
3rd: Junior engineers feel stuck → Attrition
4th: Knowledge concentrated in seniors → Bus factor risk
```

## Key Questions

- "And then what?"
- "Who else is affected, and how will they respond?"
- "What incentives does this create?"
- "What behavior does this encourage/discourage?"
- "What will we wish we had done differently in a year?"

## Application Prompts

```
[When user presents a decision]
"Let me trace the consequences. If we do X, what happens next? And what happens after that?"

[When planning]
"What's the 10/10/10 picture here? How do you feel in 10 minutes vs 10 months vs 10 years?"

[When facing an "obvious" solution]
"Let's think one level deeper. Everyone sees the first-order effect. What's the second-order?"
```

---

*Part of AI Brain's thinking framework system*
