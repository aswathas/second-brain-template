# Architecture Deep Dive

This document explains the internal architecture and design decisions behind the Second Brain Template.

## Design Philosophy

### 1. Markdown-First

Every file is plain Markdown. No databases, no proprietary formats, no lock-in. You can read, edit, and search your brain with any text editor, grep, or AI tool.

**Why?** Markdown is universal. It's human-readable, machine-parseable, and will outlast any specific tool. Your brain should survive the tool you build it with.

### 2. Four-Layer Architecture

```
Layer 1: Identity     → user.md, soul.md       (static — changes rarely)
Layer 2: Memory       → memory.md              (volatile — changes daily)
Layer 3: Knowledge     → wiki/                  (growing — changes weekly)
Layer 4: Execution    → skills/, crons/         (stable — changes monthly)
```

**Why layers?** Each layer has a different change frequency. Identity rarely changes. Memory changes daily. Knowledge grows over time. Execution is relatively stable. Separating them makes the system predictable and maintainable.

### 3. The Self-Evolution Loop

```
Interact → Log to wiki/interactions/
Decision → Log to wiki/decisions/
Outcome Known → Update decision + extract pattern
Pattern → Update wiki/profile/
Feedback → Evolve soul.md
```

The AI doesn't just store data — it learns from it. Every interaction can update the profile, evolve the personality, and improve future responses.

### 4. Thinking Frameworks as Engines

The 8 frameworks aren't just labels — they're **operational reasoning engines**. When the AI applies First Principles, it follows the actual steps:

1. Identify the current assumptions
2. Break down to fundamental truths
3. Rebuild from the ground up
4. Compare rebuilt solution to original

Each framework file in `wiki/framework/` contains the full operational definition.

## Data Flow

### Ingest Flow

```
Raw Source → Read → Extract Knowledge → Create Wiki Pages → Cross-Link → Log
                                    ↓
                              wiki/dumps/       (raw material)
                              wiki/sources/     (summaries)
                              wiki/concepts/    (derived pages)
```

### Decision Flow

```
Decision Made → Create Entry → Track Outcome → Extract Pattern → Update Profile
                    ↓
            wiki/decisions/YYYY-MM-DD-title.md
                    ↓
            wiki/patterns/ (when pattern emerges)
                    ↓
            wiki/profile/ (behavioral insights)
```

### Query Flow

```
User Question
    ↓
Load: user.md → memory.md → soul.md
    ↓
Search: wiki/index.md → relevant pages
    ↓
Apply: Select thinking framework
    ↓
Synthesize: Connect across domains
    ↓
Respond: With reasoning + citations
    ↓
Follow-up: Suggest logging, ask probing questions
```

## File Dependencies

### Session Start (Must Load)

```
user.md → soul.md → memory.md → wiki/index.md → wiki/log.md
```

These 5 files are loaded at the start of every AI session. They provide the minimum context needed for the AI to function as your companion.

### Per-Query (Load as Needed)

```
wiki/decisions/* → wiki/interactions/* → wiki/framework/* → wiki/profile/*
```

These are loaded on-demand based on the query. The `wiki/index.md` catalog tells the AI where to look.

### Write Targets

```
wiki/log.md              ← Every operation logs here
wiki/decisions/          ← DECIDE operation
wiki/interactions/       ← INTERACT operation
wiki/profile/            ← Continuous profiling
memory.md                ← Current context updates
soul.md                  ← Personality evolution
```

## The Persona System

### How Personas Work

Each persona in `personas/` is a complete instruction set:

```yaml
framework: [Primary framework]
triggers: [When to activate]
voice: [How it sounds]
```

Plus:
- Core question it always asks
- Step-by-step approach
- Concrete example application
- Cross-links to related personas

### Persona Composition

Personas can be combined. Example:

```
@inversion + @second-order
→ "Let's work backwards from failure, and then follow the consequences forward"
```

The AI will apply both frameworks in sequence, stating each explicitly.

## The Skill System

### Skill Anatomy

```yaml
---
name: skill-name
description: What it does
trigger: When to activate
---
```

Plus:
- Numbered steps (atomic, unambiguous)
- Output format
- Concrete example
- Pitfalls section
- Cross-links

### When Skills Activate

Skills are triggered by:
1. **Explicit request** — "Ingest this PDF"
2. **Contextual detection** — AI recognizes a decision was made and suggests logging
3. **Scheduled prompts** — Cron jobs invoke skills automatically

## The Starter CLI

The `starter/index.js` is an 847-line Node.js CLI that provides LLM-powered onboarding:

1. **Probing phase** — Asks questions to learn about the user
2. **Synthesis phase** — Generates CLAUDE.md, user.md, soul.md, memory.md
3. **Warm-up phase** — Populates initial wiki structure

Supports 5 LLM providers:
- Anthropic (Claude)
- OpenAI (GPT)
- Google (Gemini)
- Ollama (local models)
- LM Studio (local models)

## Privacy Architecture

```
Your Machine
├── Files never leave your filesystem
├── No telemetry, no analytics
├── No cloud sync
├── AI reads/writes locally only
└── Profile content is referenced, never exposed verbatim
```

The AI is instructed to reference profile content contextually ("You tend to prefer X") rather than quoting it verbatim ("Your health records say Y").

## Extensibility Points

1. **Personas** — Drop a `.md` file in `personas/`
2. **Skills** — Drop a `.md` file in `skills/`
3. **Adapters** — Drop a `.md` file in `adapters/`
4. **Crons** — Drop a `.md` file in `crons/`
5. **Framework files** — Drop a `.md` file in `wiki/framework/`
6. **Profile dimensions** — Drop a `.md` file in `wiki/profile/`

No code changes needed. No configuration files to update. The AI discovers new files via `wiki/index.md`.

---

*This architecture is designed to be simple enough to understand in 15 minutes, but powerful enough to grow with you for years.*
