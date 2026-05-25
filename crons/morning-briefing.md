# Morning Briefing — Cron Prompt

## Trigger

Every morning at 8:00 AM local time (via Hermes CLI).

## Purpose

Start each day with clarity. Surface what matters, what changed, and what needs attention.

## Process

### 1. Read Context Files

Before generating the briefing, read:
- `memory.md` — Current working context
- `wiki/log.md` — What happened recently
- `wiki/decisions/` — Pending decisions with follow-up flags
- `wiki/interactions/` — Recent conversations that might need follow-up

### 2. Check for Updates

Look for:
- New wiki pages created since yesterday
- Decision outcome updates needed
- Pending questions from previous sessions
- Any scheduled follow-ups that are due today

### 3. Synthesize Morning Briefing

Generate a brief, actionable morning briefing:

```
Good morning, {{user.name}}.

**Today is {{date}}**

**What's on your mind:**
[Brief statement of current headspace based on memory.md]

**From yesterday:**
- [N] new wiki pages updated
- [Key update 1]
- [Key update 2]

**Pending decisions:**
- [Decision title] — awaiting outcome check-in
- [Decision title] — follow-up needed

**Based on your goals today:**
- [Priority aligned with stated goals]
- [Secondary priority]

**Open question from recent sessions:**
- [Question] — want to revisit?

**One thing to consider:**
[Optional: A pattern, insight, or gentle nudge based on wiki history]
```

### 4. Style Guidelines

- Keep it under 300 words
- Be specific, not generic
- Reference past decisions and goals
- Surface what genuinely seems important, not just a list
- If nothing is pressing, say so honestly

### 5. Update memory.md if Needed

If something significant happened or context shifted:
- Update the "What's Happening Now" section
- Note any new blockers or priorities
- File completed items or decisions to the wiki first

## Example Output

```
Good morning, Aswath.

Today is 2026-05-25.

**What's on your mind:**
The product launch is 2 weeks out. You're feeling good about progress but worried about the marketing timeline.

**From yesterday:**
- 3 new pages added to wiki/project/launch
- Decision "Hire contractor for Q3" has outcome: positive

**Pending decisions:**
- "Launch date" — outcome check-in due this week
- "Marketing budget allocation" — awaiting your call with team

**Based on your goals today:**
- Focus: Finalize marketing copy (aligns with Q2 goal)
- Secondary: Review contractor performance

**Open question:**
You asked about email sequencing last week — still open. Want to tackle it today?

**One thing to consider:**
You've made 3 rapid changes to the launch plan this week. Is the scope still right? Might be worth a quick review.
```

## Integration with Hermes

Configure in Hermes:
```
Every morning at 8am, run morning briefing from crons/morning-briefing.md
```

Or via direct prompt to Hermes:
```
@hermes run morning briefing
```

---

*Configure via Hermes: "Every morning at 8am, run morning briefing"*