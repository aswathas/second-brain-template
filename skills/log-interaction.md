---
name: log-interaction
description: Log a conversation or interaction with key learnings, decisions, and follow-up items
trigger: /log-interaction
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user has a meaningful conversation (meeting, call, interview, debate, negotiation)
- The user says "log this conversation", "capture this", "remember what was said"
- You want to track follow-up items, decisions made, or insights gained
- The interaction will be referenced again and needs to be searchable

Not every conversation needs logging. Use judgment: job interviews, important negotiations, critical meetings, emotional conversations, brainstorming sessions worth tracking — yes. Casual chats, status updates — probably not.

## How

### Step 1: Identify the Interaction Type

```markdown
## Interaction: <Type>
- Date: <YYYY-MM-DD>
- Duration: <if known>
- Participants:
  - <Name>: <role or relationship>
  - <Name>: <role or relationship>
```

Interaction types:
- `meeting` — structured discussion with agenda
- `call` — synchronous conversation, may be informal
- `interview` — candidate or journalist questions
- `negotiation` — bargaining over terms
- `presentation` — you presented to others
- `brainstorm` — collaborative ideation session
- `debrief` — post-event discussion
- `conflict` — disagreement or confrontation

### Step 2: Summarize the Flow

```markdown
## Summary
<3-5 sentences: what was the purpose, what happened, what was the outcome>

## Key Topics Discussed
1. <topic A> — <1 line on what was said>
2. <topic B> — <1 line>
3. <topic C> — <1 line>
```

### Step 3: Document Decisions Made

```markdown
## Decisions
- Decision 1: <what was decided> (owner: <person>, deadline: <date or null>)
- Decision 2: <what was decided> (owner: <person>, deadline: <date or null>)
- Decision 3: <what was decided> (owner: <person>, deadline: <date or null>)
```

If no decisions were made, write "No formal decisions made — this was an exploratory conversation."

### Step 4: Capture Learnings

```markdown
## Learnings
### For me
- <Insight about myself>: <what I learned or noticed about my own behavior/reactions>
- <Insight about my preferences>: <what I realized I prefer or value>

### Factual
- <New information I learned>: <1-2 sentences on what this means>
- <Clarification of something>: <context that changes my understanding>

### Surprising
- <Something unexpected>: <why it was surprising and what it suggests>
```

Use this section for non-obvious insights, not just "we discussed X". Good learning entries are specific and actionable.

### Step 5: Record Follow-Up Items

```markdown
## Follow-Ups
| Action | Owner | Deadline | Status |
|--------|-------|----------|--------|
| <specific action> | <me/them> | <date> | pending |
| <specific action> | <me/them> | <date> | pending |

## Questions to Answer
- <question 1>: <why this matters>
- <question 2>: <why this matters>
```

If there are no follow-ups, note "No immediate follow-ups — watching for [signal]."

### Step 6: Sentiment and Tone

```markdown
## Tone
<Honest assessment of how the interaction felt>
- My emotional state: <open, guarded, energized, drained, etc.>
- Relationship state: <strengthened/weakened/neutral with participant>
- Power dynamic: <I felt more/less powerful than usual in this setting>
```

Be honest here. A "went well" meeting might have left you feeling manipulated. Log it. Future you will appreciate the honesty.

### Step 7: Save and Index

```bash
# Save the interaction log
./memory/interactions/YYYY-MM-DD--<slug>.md

# Index it
python -m second_brain.index add --type interaction \
  --date <YYYY-MM-DD> \
  --title "<brief description>" \
  --participants "<name1>, <name2>" \
  --path ./memory/interactions/YYYY-MM-DD--<slug>.md

# Link to related entries
python -m second_brain.graph link \
  --from ./memory/interactions/YYYY-MM-DD--<slug>.md \
  --to ./memory/people/<participant>.md \
  --reason "logged interaction with"
```

If the interaction was with a specific person, also update their persona file with this interaction in the interaction history.

## Tips

**Write it soon after the interaction** — details fade fast. Even a 5-minute log right after is better than a perfect log 3 days later.

**Your emotional state is data** — don't skip the Tone section. "Felt nervous" is useful data. "Felt like I was being mansplained to" is very useful data. These patterns matter.

**Link to the person's persona** — if you interact with someone regularly, update their `./memory/people/<name>.md` with this interaction. Over time this builds a picture of the relationship.

**Conflict interactions deserve extra attention** — log these with extra care. Note exact phrases if they were significant. Note your反击. Note what worked and what didn't.

**For interviews you conduct** — also log your impression of the candidate in their persona file. Include: "Would hire again: yes/no/maybe, strongest signal: X, concern: Y."

**Searchable tags** — use consistent tags: `#meeting`, `#negotiation`, `#difficult-conversation`. This makes it easy to find all interactions of a type later.

**The follow-up table is the most valuable part** — if nothing else, capture who needs to do what by when. This turns the log into a working document, not just an archive.