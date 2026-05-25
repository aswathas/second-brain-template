# Weekly Review — Cron Prompt

## Trigger

Every Sunday evening at 6:00 PM local time (via Hermes CLI).

## Purpose

Reflect on the week's decisions, track progress toward goals, and identify patterns worth logging.

## Process

### 1. Gather Data

Read:
- `wiki/log.md` — All operations from the past week
- `wiki/decisions/` — Decisions made this week
- `wiki/interactions/` — Conversations from this week
- `memory.md` — Current priorities at start of week
- `wiki/profile/goals.md` — Current goals

Count:
- Number of decisions made
- Number of new wiki pages
- Number of significant interactions
- Pending items carried forward

### 2. Decision Audit

For each decision this week:
- Did it have alternatives considered?
- Was the outcome predicted?
- Is the outcome now known?
- Should this decision be logged to the permanent record?

Prompt: "This week you made {{N}} decisions. Any worth logging permanently?"

### 3. Pattern Report

Look for:
- Repeated decisions in similar contexts
- Recurring themes in conversations
- Mistakes that happened again
- Wins worth noting
- Assumptions that went unchallenged

### 4. Goal Check-in

Compare week's work to stated goals:
- What progress was made?
- What slipped?
- What's blocking progress?
- Does the goal still make sense?

### 5. Synthesize Weekly Review

Generate the review:

```
**Weekly Review — {{date-range}}**

**Decisions made: {{N}}**
- [Decision 1]: [brief outcome or pending]
- [Decision 2]: [brief outcome or pending]
- [Decision 3]: [brief outcome or pending]

**Decisions worth logging permanently:**
[List any that meet the threshold]

**This week I:**
- Started: [new initiatives]
- Continued: [ongoing work]
- Completed: [finished items]

**Pattern report:**
- [Pattern 1]: [description and why it matters]
- [Pattern 2]: [description and why it matters]

**Goal check-in:**
- [Goal 1]: [progress] — [on-track / behind / ahead]
- [Goal 2]: [progress] — [on-track / behind / ahead]

**What's still open:**
- [Items from last week still pending]
- [Questions still unanswered]

**For next week:**
- Top 3 priorities
- Anything to prepare

**One thing to carry forward:**
[Insight or commitment for next week]
```

### 6. Update Files

After review:
- Log significant decisions to `wiki/decisions/`
- Update goal progress in `wiki/profile/goals.md`
- File patterns to `wiki/patterns/`
- Archive memory.md context to wiki if significant

### 7. Reset Memory.md

If week was productive and context is now filed:
- Reset memory.md to template structure
- Carry forward only truly current items

## Example Output

```
**Weekly Review — 2026-05-19 to 2026-05-25**

**Decisions made: 4**
- "Hire contractor for design": Made, outcome pending (starts next week)
- "Delay launch by 2 weeks": Made, outcome positive (more breathing room)
- "Reallocate marketing budget": Made, tracking outcome
- "Cancel conference trip": Made, outcome: saved $3k, no FOMO

**Decisions worth logging permanently:**
- Delay launch by 2 weeks (pattern: scope creep management)

**This week I:**
- Started: Product launch countdown
- Continued: User research interviews
- Completed: Q2 goals documentation

**Pattern report:**
- You made 3 decisions this week to slow down or delay. Is this caution or avoidance? Worth examining.
- "Wait and see" appears in 2 decision reasoning chains. Tendency toward patience or paralysis by analysis?

**Goal check-in:**
- Launch product by EOM: Behind — 2 weeks added, still tight
- Complete user research: On-track — 8/10 interviews done
- Reduce tech debt: Behind — no progress this week

**What's still open:**
- Email sequence for launch (from last week)
- Pricing strategy review

**For next week:**
1. Finalize launch marketing copy
2. Complete final 2 user interviews
3. Review contractor work

**One thing to carry forward:**
Stop saying "we'll figure it out later" — you said it twice this week about technical decisions. That's technical debt being accumulated.
```

## Integration

Configure via Hermes:
```
Every Sunday at 6pm, run weekly review from crons/weekly-review.md
```

---

*Weekly reviews compound. The more you do, the clearer your patterns become.*