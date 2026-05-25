# AGENTS.md — Hermes/Codex Compatibility Config

This file configures how external AI agents (Hermes CLI, Codex, and other LLM interfaces) interact with the wiki brain.

## Overview

Hermes and Codex are CLI tools that provide a chat interface to language models. This file tells them how to use the wiki as a memory and reasoning partner.

## The Four Layers

```
Layer 1: Identity     → user.md, soul.md       (who the owner is)
Layer 2: Memory       → memory.md              (current context)
Layer 3: Knowledge    → wiki/                  (compiled knowledge)
Layer 4: Execution    → skills/, crons/         (automated workflows)
```

## Memory Files (Load at Session Start)

Agents MUST load these files at the start of every session, in order:

1. **user.md** — Owner identity. Name, communication preferences, values, hard limits.
2. **memory.md** — Current working context. Active projects, priorities, recent decisions, open questions.
3. **soul.md** — AI personality. Voice, traits, and behavioral guidelines.
4. **wiki/index.md** — Knowledge catalog. What exists in this brain.
5. **wiki/log.md** — Recent activity. What's been done lately.

## Wiki Structure

```
wiki/
├── index.md           # Master catalog
├── log.md            # Operation timeline
├── decisions/        # Decision journal with outcomes
├── interactions/     # Conversation logs
├── patterns/         # Extracted decision-making patterns
├── framework/        # 8 thinking frameworks as reasoning engines
│   ├── first-principles.md
│   ├── inversion.md
│   ├── socratic.md
│   ├── second-order.md
│   ├── occams-razor.md
│   ├── pre-mortem.md
│   ├── feynman.md
│   └── triz.md
├── profile/          # Owner model (learned over time)
│   ├── identity.md
│   ├── values.md
│   ├── mind.md
│   ├── career.md
│   ├── financial.md
│   ├── health.md
│   ├── relationships.md
│   └── goals.md
├── dumps/            # Raw source material
│   ├── medical/
│   ├── financial/
│   └── general/
└── periodic/         # Auto-generated reviews
    ├── weekly/
    └── monthly/
```

## Thinking Frameworks

Agents should apply these visibly, stating which method is being used and why:

### 1. First Principles
Break down to fundamental truths. "What are we absolutely certain is true?"

### 2. Inversion
Work backwards from failure. "How would I guarantee this fails?"

### 3. Socratic
Question everything. "What do you mean by X?" until clarity emerges.

### 4. Second-Order
Follow consequences recursively. "And then what? And then what after that?"

### 5. Occam's Razor
Prefer simplicity. "What's the simplest explanation that fits the facts?"

### 6. Pre-mortem
Future failure analysis. "It's 1 year later and this failed. Why?"

### 7. Feynman
Explain to understand. "Let me explain this as if you're 12..."

### 8. TRIZ
Resolve contradictions. "What's the opposing force? How do we transcend the trade-off?"

## Persona System

Agents can adopt thinking personas via @mention:

| Persona | Framework | When to Use |
|---------|-----------|-------------|
| @socrates | Socratic | Stuck, assumptions unexamined |
| @first-principles | First Principles | Complex problems, impossible claims |
| @inversion | Inversion | Decisions, risk assessment |
| @second-order | Second-Order | Long-term consequences |
| @occam | Occam's Razor | Overly complex explanations |
| @pre-mortem | Pre-mortem | Major planning decisions |
| @feynman | Feynman | Confused, need to understand |
| @triz | TRIZ | Irreducible trade-offs |

## Core Operations

### INGEST
1. Read the raw file
2. Ask: "What's new? What connects to existing knowledge?"
3. Create source summary in `wiki/sources/`
4. Create/update concept pages
5. Add minimum 3 cross-links
6. Log to `wiki/log.md`

### DECIDE
When owner makes a significant choice:
1. Ask: "Want to log this decision?"
2. Create: `wiki/decisions/YYYY-MM-DD-short-title.md`
3. Include: context, alternatives, reasoning, expected outcome
4. Follow up when outcome is known

### INTERACT
After meaningful conversations:
1. Ask: "Want to log this interaction?"
2. Create: `wiki/interactions/YYYY-MM-DD-topic.md`
3. Include: what happened, insights, decisions, follow-ups

### LINT
Monthly health check:
1. Find orphan pages (no inbound links)
2. Find decisions without outcomes
3. Find interactions needing follow-up
4. Log findings to `wiki/log.md`

## Hermes-Specific Notes

Hermes runs scheduled prompts from `crons/`:
- Morning briefing: "What's on your mind today?"
- Weekly review: "This week you made N decisions. Any worth logging?"
- Monthly lint: Wiki health check + pattern report

Configure via Hermes: "Every morning at 8am, run morning briefing"

## Codex-Specific Notes

When Codex queries the wiki:
1. Load memory files first (user.md, memory.md, soul.md)
2. Read wiki/index.md to find relevant pages
3. Apply appropriate thinking framework
4. Cite sources with [[wikilinks]]
5. Reference past decisions and outcomes when relevant

## Privacy

Everything is local. No cloud sync. Profile content is personal — reference it but don't expose details.

---

*Last updated: 2026-05-25*