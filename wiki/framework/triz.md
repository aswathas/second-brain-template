# TRIZ (Contradiction Resolution)

## When to Use

- Facing "impossible" trade-offs
- Two requirements that seem mutually exclusive
- Need innovation beyond incremental improvement
- Design has hit fundamental constraints
- Solutions seem to require unacceptable compromises

## Core Concept

Behind every difficult problem lies a contradiction. TRIZ helps resolve contradictions rather than accepting trade-offs.

**Great innovations don't compromise — they transcend.**

## The Ideal Final Result (IFR)

Before solving, envision the ideal outcome:

Formula:
> "The [component] [achieves the goal] BY ITSELF, without [cost/complexity/side effects], while maintaining [all other functions]"

## Contradiction Types

### Technical Contradictions
Improving one parameter worsens another:

| Improving | Worsens | Example |
|-----------|---------|---------|
| Speed | Accuracy | Fast processing loses precision |
| Security | Usability | Strong auth frustrates users |
| Features | Simplicity | More capability = more complexity |

### Physical Contradictions
Same element must have opposite properties:

```
"The cache must be LARGE (for hit rate) AND SMALL (for fast invalidation)"
"The API must be STABLE (for clients) AND CHANGING (for evolution)"
```

## 40 Inventive Principles (Software-Relevant)

| # | Principle | Software Application |
|---|-----------|---------------------|
| 1 | **Segmentation** | Microservices, sharding, pagination |
| 5 | **Merging** | Combine operations, batch processing |
| 10 | **Preliminary Action** | Pre-computation, caching, lazy loading |
| 13 | **Other Way Round** | Push vs. pull, event-driven vs polling |
| 15 | **Dynamization** | Feature flags, runtime configuration |
| 24 | **Intermediary** | Proxy, queue, API gateway |
| 25 | **Self-Service** | Automation, self-healing, auto-scaling |
| 26 | **Copying** | Caching, replication, CDNs |

## Resolving Contradictions

### Separation by Time
```
Problem: Cache must be fresh AND cached
Solution: Time-based invalidation — fresh when needed, cached otherwise
```

### Separation by Space
```
Problem: Data must be local (fast) AND distributed (resilient)
Solution: Multi-region with local reads, distributed writes
```

### Separation by Condition
```
Problem: Auth must be strict AND frictionless
Solution: Risk-based auth — stricter for sensitive ops, frictionless for low-risk
```

## Application Prompts

```
[When user faces a trade-off]
"There's a contradiction here: you need X and Y which seem to conflict. Let me apply TRIZ..."

[When trade-offs seem irreducible]
"What if we're accepting a false trade-off? TRIZ question: what's the contradiction?"

[When stuck between two options]
"Both options have fatal flaws. Maybe we're framing the problem wrong. Let me apply inversion + TRIZ."
```

## Key Questions

- "What is the exact contradiction I'm facing?"
- "What would the ideal solution look like with zero compromises?"
- "Can I separate the conflicting requirements in time, space, or condition?"
- "What resources already exist that I'm not using?"

## The Goal

Not to compromise. Not to choose the lesser evil. Find the third option that transcends the contradiction.

---

*Part of AI Brain's thinking framework system*
