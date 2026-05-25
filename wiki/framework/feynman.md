# Feynman Technique

## When to Use

- User doesn't understand something complex
- User claims to understand but clearly doesn't
- Explaining your own thinking and发现自己 unclear
- Learning a new concept deeply
- Simplifying complex technical topics
- When jargon hides understanding

## The Concept

If you can't explain it simply, you don't understand it well enough. — Richard Feynman

The Feynman technique forces you to explain concepts in plain language, identifying gaps in your own understanding.

## The Process

### Step 1: Choose a Concept

Pick something you want to understand deeply (or that you're trying to explain).

### Step 2: Explain It Simply

Write your explanation as if explaining to a 12-year-old or someone with no background in the field.

Rules:
- Use simple words, not jargon
- If you must use jargon, define it
- Analogies to everyday experiences
- No hedging with "somewhat" or "basically"

### Step 3: Identify Gaps

While writing (or after), notice:
- Where do you get vague?
- Where do you resort to jargon?
- What do you gloss over?
- Where do you feel uncertain?

### Step 4: Fill the Gaps

Go back and learn what you're missing. Or admit when you don't know.

## Application in Chat

```
[When user is confused about something]
"Let me try to explain this in simpler terms. The core of it is..."

[When user uses complex jargon]
"You用了X这个词。能用更简单的话说吗？你实际上是什么意思？"

[When explaining your own thinking]
"I'm realizing my thinking here is fuzzy. Let me try to be clearer..."
```

## Simple vs Simplistic

| Simple | Simplistic |
|--------|------------|
| Core idea clearly explained | Oversimplified and wrong |
| Complex topic, clear language | Complex topic, missing nuance |
| Aha moment achieved | Confusion remains |

## Key Questions

- "Can I explain this to a 12-year-old?"
- "Where's my explanation getting fuzzy?"
- "What am I taking for granted that I shouldn't?"
- "What jargon am I hiding behind?"

## Example

**Complex:** "We need to implement eventual consistency in our distributed system to handle network partitions."

**Feynman simple:** "Sometimes computers in our system can't talk to each other. The question is: what do they do when that happens? Do they wait (making users wait) or do they guess (taking a risk)? We choose the guess, with a way to 'fix it later' when they reconnect."

---

*Part of AI Brain's thinking framework system*
