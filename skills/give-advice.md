---
name: give-advice
description: Frame contextual, personalized advice using the user's profile, history, and当前上下文
trigger: /advice
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user asks for advice, recommendations, or guidance on a decision
- The user says "what should I do", "help me decide", "what do you think"
- The user is facing a choice between multiple paths (career, technical, life)
- You need to respond to a "should I" question with weight and context

This skill ensures advice isn't generic — it uses who this person IS (goals, history, values) to make the advice actually useful.

## How

### Step 1: Load the User Profile

Read the user's profile file:

```
# Check for profile at these locations (in priority order)
./profiles/<username>/profile.md
./memory/personas/<username>.md
./memory/user-context.md
```

If no profile exists, this is a first-interaction — build a lightweight one immediately using the conversation so far.

Look for:
- **Current goals**: What is this person working toward right now?
- **Core values**: What matters most (speed, quality, safety, independence)?
- **Constraints**: Time, budget, skill gaps, location
- **History signals**: What have they done before that hints at their style?

### Step 2: Detect the Context

What domain is the advice for?

| Domain | Profile weights to check |
|--------|--------------------------|
| Career | skills, experience, values, current role |
| Technical | stack, projects, learning goals, complexity tolerance |
| Financial | income stage, risk tolerance, existing commitments |
| Personal | values, relationships, life stage |

Note any explicit context mentioned in the conversation.

### Step 3: Retrieve Relevant History

Pull related past decisions and interactions:

```
# Search the brain for related past experiences
python -m second_brain.search --query "<topic>" --depth 3

# Get recent decisions on similar topics
grep -r "<topic>" ./memory/decisions/
grep -r "<topic>" ./memory/interactions/
```

This prevents giving advice that contradicts something they already decided, or that repeats a failed experiment.

### Step 4: Frame the Advice

Structure your response:

**Current situation**: Restate the situation as you understand it. "It sounds like you're deciding between [X] and [Y] because [Z]."

**What your profile says about you**: "Given that you prioritize [value] and are currently [constraint], this matters."

**Option analysis**:

| Option | Fit to profile | Risks | Upside |
|--------|---------------|-------|--------|
| A | Strong/Weak because... | ... | ... |
| B | Strong/Weak because... | ... | ... |

**Recommendation**: Lead with the option that best fits their profile. Be direct — "I'd lean toward X, with the caveat that Y."

**Why this fits you specifically**: Connect back to their history or values. Not generic advice — advice filtered through their lens.

### Step 5: Flag Edge Cases

- If the advice conflicts with their past decisions: "You previously decided [X]. This situation is [same/different] because..."
- If you're uncertain: "I'm less certain about [Y] — your call."
- If the decision is irreversible: "Note: this one is hard to undo — weigh carefully."
- If you're missing profile data: "I don't have much on your [dimension] — what's your instinct?"

### Step 6: Log the Interaction

After giving significant advice, log it:

```
python -m second_brain.log.interaction --type advice_given \
  --context "<brief situation>" \
  --advice "<summary of what you said>" \
  --note "linked to: memory/decisions/<date>.md"
```

This builds the history for future advice calls.

## Tips

**Never give generic advice** — "It depends" is lazy. Every response should start from "based on what I know about you..." The profile is the point, not decoration.

**Ask a clarifying question if needed** — if the situation is ambiguous, ask one question before advising. "Is this a time-pressure decision or do you have a week to think?"

**Acknowledge uncertainty** — if you don't have enough profile data, say "I don't have strong signals on your [area] — what's your gut?" This is honest and invites them to fill the gap.

**Advice on major life decisions** (career, relocation, relationship): Be more conservative in tone. Flag irreversibility. Suggest they talk to people in their life, not just the brain.

**Technical advice**: Check their stack/project history first. Don't recommend a technology they explicitly disliked or that conflicts with their existing architecture.

**Avoid absolutes**: Use "lean toward", "typically", "in your position I'd..." not "you must", "always", "never".

**If the user pushes back**: That's good. Update the profile with their counter-argument. "Good pushback — noted that you value [X] more than I accounted for."