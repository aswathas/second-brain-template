# Monthly Lint — Cron Prompt

## Trigger

First Sunday of every month at 9:00 AM local time (via Hermes CLI).

## Purpose

Monthly wiki health check. Find orphaned pages, stale decisions, missing outcomes, and hidden contradictions.

## Process

### 1. Orphan Detection

Find pages with no inbound links:
- Pages in `wiki/` that nothing links to
- Decisions that were never connected to other wiki content
- Stale notes that no longer fit anywhere

### 2. Decision Health Check

Scan `wiki/decisions/` for:
- Decisions with no outcome recorded (older than 30 days)
- Decisions marked "pending" that might have known outcomes now
- Patterns in decision types without outcomes (are some categories being avoided?)

### 3. Interaction Audit

Scan `wiki/interactions/` for:
- Interactions with open follow-ups never completed
- Conversations that were never filed
- Insights that were noted but never connected to actions

### 4. Wiki Consistency Check

Look for:
- Pages that contradict each other (search for same concept with opposing claims)
- Pages that reference deleted or moved pages
- Dated assertions that might be stale now
- Missing cross-links where connections should exist

### 5. Pattern Analysis

Look for:
- Types of decisions that keep getting made without outcomes
- Topics that keep appearing but never get resolved
- Areas where wiki is thin (no pages despite relevant activity)
- Overlap where multiple pages cover the same ground

### 6. Synthesize Lint Report

Generate the monthly lint:

```
**Monthly Lint Report — {{month, year}}**

**Orphan Pages: {{N}}**
These pages exist but nothing links to them:
- [page1.md] — suggested action: [delete / merge / link]
- [page2.md] — suggested action: [delete / merge / link]

**Stale Decisions: {{N}}**
Decisions older than 30 days with no outcome:
- [decision1.md] — created [date], context: [brief]
- [decision2.md] — created [date], context: [brief]

**Missing Follow-ups: {{N}}**
Interactions with unfulfilled follow-ups:
- [interaction1.md] — follow-up: [what was needed]
- [interaction2.md] — follow-up: [what was needed]

**Contradictions Found: {{N}}**
Pages with opposing claims:
- [pageA.md] says X, but [pageB.md] says Y
- Resolution: [suggestion]

**Stale Content: {{N}}**
Pages that may need updating:
- [page.md] — last updated [date], may have: [issue]

**Pattern Analysis:**
- [Pattern 1]: [observation]
- [Pattern 2]: [observation]

**Wiki Gaps:**
Areas with relevant activity but thin coverage:
- [area1]: [what's missing]
- [area2]: [what's missing]

**Recommended Actions:**
1. [Action 1] — by [date]
2. [Action 2] — by [date]
3. [Action 3] — by [date]

**This month's health score: {{score}}/10**
[Based on: orphan %, stale decision %, follow-up completion]
```

### 7. Take Action

For each issue found, either:
- **Fix immediately** if simple (add links, update dates)
- **Create tickets** for larger fixes
- **Archive** if truly stale and no longer relevant
- **Log as decisions** if the right action is unclear

### 8. Log the Lint

After completing:
```
## [YYYY-MM-DD] lint | N issues found, N fixed, N deferred
```

## Example Output

```
**Monthly Lint Report — May 2026**

**Orphan Pages: 3**
- old-ideas.md — suggested action: delete (outdated, superseded)
- meeting-notes-2024.md — suggested action: merge into wiki/projects/x
- temp-notes.md — suggested action: review and file properly

**Stale Decisions: 2**
- 2026-03-15-vendor-choice.md — created 70 days ago, outcome unknown
- 2026-04-01-hiring-plan.md — created 55 days ago, should track outcome

**Missing Follow-ups: 1**
- 2026-04-20-research-session.md — follow-up: "schedule demo with vendor X" — not done

**Contradictions Found: 1**
- goals.md says "launch by Q2" but roadmap.md says "launch by Q3"
- Resolution: align on actual target date

**Pattern Analysis:**
- 60% of decisions with no outcome are in the "financial" category — are these being avoided?
- You start a lot of "notes" pages that never get linked — tendency to capture without connecting?

**Recommended Actions:**
1. Update goals.md and roadmap.md to agree on launch date — by May 7
2. Check in on vendor-choice decision outcome — by May 7
3. Review temp-notes.md and file properly — by May 10

**This month's health score: 7/10**
[Orphan pages at 8%, stale decisions at 12%, follow-up completion at 60%]
```

## Integration

Configure via Hermes:
```
First Sunday of every month at 9am, run monthly lint from crons/monthly-lint.md
```

---

*Monthly lint keeps the wiki honest. The patterns it reveals are often more valuable than the fixes.*