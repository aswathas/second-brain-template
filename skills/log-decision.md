---
name: log-decision
description: Create a structured decision journal entry with context, reasoning, alternatives, and post-decision review
trigger: /log-decision
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user has made (or is about to make) a significant decision
- The user says "I decided to", "I'm going with", "choosing between", "need to decide"
- A decision has consequences and should be tracked for future review
- You want to support post-mortems when outcomes differ from expectations

Good decisions to log: career moves, technical choices, purchases over $X, commitments of time/money, relationship decisions, strategy pivots.

Casual decisions ("what to eat for lunch") don't need logging. Use judgment.

## How

### Step 1: Capture the Decision Statement

Get the decision in one clear sentence:

```
Decision: <Verb> <object> <context>
Examples:
  Decision: Accept the job offer from Company X as Senior Engineer
  Decision: Migrate the backend from Flask to FastAPI
  Decision: Buy a used Honda Civic instead of leasing
```

If the user hasn't decided yet, label it as "Pending decision" and capture the deadline.

### Step 2: Capture the Context

What led to this decision? What's the current situation?

```markdown
## Situation
<2-4 sentences describing the context>

## Stakeholders involved
- <person>: <interest or concern>
- <person>: <interest or concern>
```

### Step 3: List the Options Considered

For each option, note:
- **What it is**: The actual choice
- **Why it was considered**: The appeal
- **Why it was rejected (or chosen)**: The reasoning

```markdown
## Options Considered

### Option A: <name>
- **What**: <description>
- **Why considered**: <the hook that made this a contender>
- **Why rejected/chosen**: <the deciding factor>

### Option B: <name>
- **What**: <description>
- **Why considered**: <the hook>
- **Why rejected/chosen**: <the deciding factor>

### Option C: <name>
- **What**: <description>
- **Why considered**: ...
- **Why rejected/chosen**: ...
```

Minimum 2 options (including the chosen one). If the user only considered one option, flag this: "You only considered one option — was there a realistic alternative?"

### Step 4: Document the Decision Criteria

What factors mattered most? Rank them:

```markdown
## Decision Criteria (ranked)
1. <Criterion> — weight: <high/medium/low>
2. <Criterion> — weight: <high/medium/low>
3. <Criterion> — weight: <high/medium/low>
```

Common criteria: cost, time-to-value, risk, alignment with goals, reversibility, execution complexity, personal happiness, impact on others.

### Step 5: Record the Reasoning

```markdown
## Reasoning
<Paragraph or bullet points explaining the thought process>

Key conviction: <the one thing that tipped the balance>
Key uncertainty: <the thing you wish you knew more about>
```

### Step 6: Set the Review Trigger

```markdown
## Post-Decision Review
- Review date: <2 weeks / 3 months / 1 year — proportional to decision size>
- Success signals: <what "going well" looks like>
- Failure signals: <what "this was wrong" looks like>
- Questions to answer at review: <2-3 specific questions>
```

Decision size guide:
- Small (reversible, low stakes): Review in 2 weeks
- Medium (significant time/money): Review in 3 months
- Large (career-defining, life-changing): Review in 6-12 months, check in at 1 month

### Step 7: Save the Entry

```bash
# Create the decision file
touch ./memory/decisions/YYYY-MM-DD--<slug>.md

# Log it in the decision index
python -m second_brain.index add --type decision \
  --date <YYYY-MM-DD> \
  --title "<decision summary>" \
  --path ./memory/decisions/YYYY-MM-DD--<slug>.md
```

### Step 8: Link to Related Entries

```bash
# Connect to related past decisions
python -m second_brain.graph link \
  --from ./memory/decisions/YYYY-MM-DD--<slug>.md \
  --to ./memory/decisions/<related-previous-decision>.md \
  --reason "<why these are related>"
```

Also link to relevant source notes (e.g., if you decided based on an article, link to that source).

## Tips

**Log BEFORE the decision when possible** — capture the reasoning while it's fresh, even if the decision isn't made yet. Mark as "Pending" and update when decided.

**The review date is critical** — set it before saving. A decision without a review trigger is a missed learning opportunity. When the review date comes, you should be prompted (or you can ask the brain "any decisions to review?").

**Be honest about uncertainty** — "I don't know if this will work" is a valid key conviction. Don't pretend more certainty than you have.

**Decision quality vs. outcome quality** — a good decision can have a bad outcome due to luck. Log both: the reasoning AND what actually happened. This is the only way to improve decision-making over time.

**Revisit and update** — if circumstances change significantly before the review date, update the entry with a "Status update" section.

**Decision patterns** — after logging 5+ decisions, ask the brain "what patterns do you see in my decisions?" This surfaces values you might not be consciously aware of.

**Avoid decision fatigue documentation** — don't over-engineer. A 10-line decision log is better than a 100-line one you never fill out. Keep it honest and scannable.