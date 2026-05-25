---
name: build-persona
description: Construct a detailed persona from raw signals — conversation history, decisions, interactions, and stated preferences
trigger: /build-persona
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user says "build a persona", "create a profile", "make a person file"
- A new person needs to be catalogued (you meet someone new and want to remember them)
- You're working with a new user and need to bootstrap their profile from scratch
- The existing persona is thin and needs enrichment

This skill takes scattered signals (what they've said, what they've done, what they've decided) and turns them into a structured, useful person model.

## How

### Step 1: Gather Raw Signals

Collect everything you have about this person:

```bash
# Pull from conversation history (if existing user)
python -m second_brain.history --user <username> --limit 50 > /tmp/history.md

# Pull their decisions
ls ./memory/decisions/ | grep <username> or related to their domain

# Pull their interactions
ls ./memory/interactions/ | grep <username> or related to their domain

# Pull their source notes (what they've ingested)
grep -r "<username\|their-name\|their-email>" ./memory/sources/

# Pull any existing persona file
cat ./memory/people/<slug>.md 2>/dev/null || echo "No existing file"
```

For a completely new person (first meeting), skip to Step 3 — you'll build from the current conversation.

### Step 2: Analyze the Signals

Extract patterns from the data:

**Goals and ambitions** — what are they working toward?
- Extract from: decisions (what they chose), stated priorities, source interests

**Values and principles** — what do they care about most?
- Extract from: how they explain their decisions, what they push back on, what they reject

**Behaviors and tendencies** — how do they operate?
- Extract from: interaction logs (how they show up in meetings), decision patterns

**Knowledge and skills** — what do they know?
- Extract from: source notes they've ingested, decisions that reveal expertise

**Relationships and context** — who are they connected to?
- Extract from: interaction logs (who they talk to), stated relationships

### Step 3: Build the Structure

Create the persona file at `./memory/people/<slug>.md`:

```markdown
---
name: <display name>
slug: <url-safe-short-name>
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
type: user | contact | colleague | client | unknown
summary: <2-3 sentence overview of who this person is and why they matter>
---

# <Name>

## Core Identity
- **Role/Title**: <current role or title>
- **Domain**: <what field/industry they're in>
- **Location**: <if known and relevant>
- **Time horizon**: <what they're optimizing for (short-term wins, long-term career, immediate results)>

## Goals (Stated)
- <Goal 1>: <what they said they want>
- <Goal 2>: <what they said they want>

## Goals (Observed)
- <Goal inferred from behavior>: <why I infer this from what they've done>

## Values & Priorities
Rank these for this person:
1. <Value>: <evidence from their behavior or statements>
2. <Value>: <evidence>
3. <Value>: <evidence>

## Decision Patterns
- **When facing a choice, they tend to**: <pattern observed>
- **Key decision criteria**: <what they've said matters most>
- **Reversibility concern**: <high/medium/low — do they agonize over reversible decisions?>
- **Last big decision**: <what and why>

## Communication Style
- **How they prefer to receive information**: <detailed briefing / executive summary / just the bottom line>
- **Tone they respond to**: <formal / casual / direct / diplomatic>
- **Topics they engage deeply on**: <what prompts long responses>
- **Topics they deflect on**: <what makes them go quiet or change subject>

## Knowledge & Expertise
- **Strong in**: <skills/topics with evidence>
- **Learning in**: <areas they've shown interest in acquiring>
- **Knowledge gaps**: <areas they've admitted ignorance or shown confusion>

## Relationships
- **Key people in their life**: <name>: <relationship and why it matters>
- **How they talk about others**: <what this reveals about their values>

## Known Preferences
- **<Preference>**: <specific preference with source>
- **<Preference>**: <specific preference with source>

## Interaction History
| Date | Type | Summary |
|------|------|---------|
| YYYY-MM-DD | meeting | <1-line summary> |
| YYYY-MM-DD | decision | <what they decided> |

## Open Questions
- <Question about them I'm still trying to answer>
- <Question about their goals/values I haven't resolved>

## Next Check-in
- <When to revisit this persona>: <date or trigger condition>
- <What to look for during next interaction>: <specific signal to watch for>
```

### Step 4: Validate with the User

For a user's own profile (not a contact), confirm:

```
I've built a profile based on what you've told me. Does this look right?

Goals: <list>
Values: <list in priority order>
Decision style: <your observation>
[2-3 specific questions to validate]

Reply with corrections or "Looks good" to lock it in.
```

For a contact's profile, validate by asking the user: "What did I miss or get wrong about [person]?"

### Step 5: Set the Update Trigger

```markdown
## Update Schedule
- Light review: <1 month from now — any major changes?>
- Full refresh: <6 months — check all signals again>
- Event-triggered: <if they make a big decision, have a significant interaction, or change something explicitly — update immediately>
```

### Step 6: Index and Link

```bash
# Index the persona
python -m second_brain.index add --type persona \
  --name "<name>" \
  --slug "<slug>" \
  --path ./memory/people/<slug>.md

# Link to related personas
python -m second_brain.graph link \
  --from ./memory/people/<slug>.md \
  --to ./memory/people/<related-slug>.md \
  --reason "<relationship: colleague, friend, reports to, etc.>"
```

## Tips

**The persona is never done** — it's a living document. Every interaction should update it. Set a calendar reminder to do a full refresh every 6 months.

**Infer less, observe more** — only put things in Observed Goals if there's actual evidence. Don't speculate. Put guesses in "Open Questions" instead.

**Decision patterns are the most valuable section** — understanding how someone makes decisions (do they research heavily? go with gut? need to talk to others?) is gold for working with them effectively.

**Communication style is often under-weighted** — people think they communicate the way everyone does. Note if someone says "just give me the headline" and then actually does well with that — that's a pattern to record.

**For contacts vs. user profile** — the user's own profile should be richer and include their stated goals (not just observed). For contacts, you may not know their actual goals — only what's observable from interactions.

**The validation step is critical** — don't skip it. A persona with errors is worse than no persona (you act on false information). Keep it honest and updatable.

**Start with what you have** — even a 10-line persona is better than none. If you only know someone's name and that they gave a talk on X, that's a valid starting point: "Domain: X, Interest: X, Role: speaker."

**Watch for value conflicts** — if someone's stated values don't match their decisions, flag this. Either the values are wrong or the decisions reveal what they actually value (vs. what they say they value). Note the discrepancy.

**Build from decisions first** — decisions are concrete and reveal more than statements. A person who chose Option A over Option B, given their constraints, tells you something real. Start there.