<div align="center">

# 🧠 Second Brain Template

**A self-evolving personal knowledge wiki with an AI companion that learns your patterns, logs your decisions, and grows smarter over time.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Made with Markdown](https://img.shields.io/badge/Made%20with-Markdown-blue.svg)](https://www.markdownguide.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

[Getting Started](#-getting-started) · [How It Works](#-how-it-works) · [Structure](#-project-structure) · [Documentation](#-documentation) · [Contributing](./CONTRIBUTING.md)

</div>

---

## ✨ What Is This?

A **Second Brain** is a persistent, externalized thinking partner that lives in plain Markdown files on your machine. Unlike a standard note-taking app, this template includes:

- 🧩 **8 Thinking Frameworks** — First Principles, Inversion, Socratic, Second-Order, Occam's Razor, Pre-mortem, Feynman, and TRIZ
- 📝 **Decision Journaling** — Log decisions with context, alternatives, reasoning, and track outcomes over time
- 🔄 **Self-Evolution Loop** — The AI learns from corrections, tracks patterns, and improves its advice
- 🎭 **Persona System** — Invoke different thinking styles via `@mentions` (e.g., `@socrates`, `@feynman`)
- ⏰ **Scheduled Maintenance** — Morning briefings, weekly reviews, monthly wiki health checks
- 🔌 **Domain Adapters** — Extensible parsers for medical, financial, or any domain
- 🔒 **100% Local & Private** — No cloud, no sync. Your data never leaves your machine

## 🧠 The Four Layers

```
┌─────────────────────────────────────────────┐
│  Layer 4: EXECUTION    → skills/, crons/     │  ← Automated workflows
├─────────────────────────────────────────────┤
│  Layer 3: KNOWLEDGE     → wiki/              │  ← Compiled knowledge
├─────────────────────────────────────────────┤
│  Layer 2: MEMORY       → memory.md           │  ← Current context
├─────────────────────────────────────────────┤
│  Layer 1: IDENTITY     → user.md, soul.md    │  ← Who you are
└─────────────────────────────────────────────┘
```

- **Identity** — Your name, values, communication style, hard limits
- **Memory** — Active projects, priorities, recent decisions, open questions
- **Knowledge** — Your compiled wiki: decisions, interactions, patterns, frameworks
- **Execution** — Automated prompts and skills that keep the brain running

## 🚀 Getting Started

### Prerequisites

- An AI assistant that supports `CLAUDE.md` or `AGENTS.md` (Claude Code, Hermes CLI, Codex, or any LLM with file access)
- (Optional) [Node.js](https://nodejs.org/) 18+ for the onboarding CLI tool

### 1. Clone the Template

```bash
# Clone this repo
git clone https://github.com/aswathas/second-brain-template.git ~/my-second-brain

# Remove the git history to start fresh
cd ~/my-second-brain
rm -rf .git
git init
```

Or use it as a GitHub template — click **"Use this template"** at the top of this page.

### 2. Fill in Your Identity

Edit `user.md` with your information:

```markdown
- Name: Your Name
- Role: What you do
- Communication style: How you prefer to interact
- Hard limits: What the AI should never do
```

### 3. Customize the AI Soul

Edit `soul.md` to set how the AI should behave — its voice, tone, probing behavior, and personality traits.

### 4. (Optional) Run the Onboarding CLI

The `starter/` directory includes an interactive CLI that walks you through setup via an LLM-powered conversation:

```bash
cd starter
npm install
node index.js
```

Supports: Anthropic, OpenAI, Google, Ollama, LM Studio

### 5. Start Using It

With **Hermes CLI**:
```bash
hermes "What's on my mind today?"
```

With **Claude Code**:
```bash
claude "Help me think through this decision"
```

Or simply open the folder in any AI coding assistant and start chatting.

## 🔮 How It Works

### The Thinking Loop

```
You Ask → AI Loads Context → Searches Past Decisions → Applies Framework
    ↑                                                        │
    │                                                        ▼
Pattern Updated ←── Outcome Logged ←── Decision Made ←── Response
```

Every interaction teaches the AI more about you. Every decision logged makes future decisions smarter. Every correction improves the model.

### The 8 Thinking Frameworks

| Framework | Question It Answers | When to Use |
|---|---|---|
| **First Principles** | "What are we absolutely certain is true?" | Breaking complex problems to fundamentals |
| **Inversion** | "How would I guarantee this fails?" | Risk assessment, decision-making |
| **Socratic** | "What do you mean by X?" | Revealing hidden assumptions |
| **Second-Order** | "And then what after that?" | Long-term consequence chains |
| **Occam's Razor** | "What's the simplest explanation?" | Cutting through complexity |
| **Pre-mortem** | "It's 1 year later and this failed. Why?" | Planning, preventing failure |
| **Feynman** | "Explain it like I'm 12" | Deep understanding, learning |
| **TRIZ** | "What's the opposing force?" | Resolving impossible trade-offs |

### Core Operations

- **INGEST** — Read sources → extract knowledge → cross-link → log
- **DECIDE** — Capture decisions with context, alternatives, reasoning, and outcomes
- **INTERACT** — Log meaningful conversations with insights and follow-ups
- **LINT** — Monthly health check: find orphans, contradictions, stale data
- **EVOLVE** — Self-improve from corrections, outcomes, and repeated patterns

## 📁 Project Structure

```
second-brain-template/
├── user.md                 # 🆔 Your identity (fill this first!)
├── soul.md                 # 🎭 AI personality config
├── memory.md               # 💭 Working context (current state)
├── CLAUDE.md               # 🤖 Main AI brain configuration
├── AGENTS.md               # 🔌 Hermes/Codex/Claude compatibility
├── LICENSE                 # ⚖️ MIT license
├── package.json            # 📦 Package metadata
│
├── wiki/                   # 📚 Your compiled knowledge
│   ├── index.md            # Master catalog
│   ├── log.md              # Operation timeline
│   ├── decisions/          # Decision journal entries
│   ├── interactions/       # Conversation logs
│   ├── patterns/           # Extracted decision patterns
│   ├── framework/          # 8 thinking frameworks
│   ├── profile/            # Your learned profile (9 dimensions)
│   ├── dumps/              # Raw source material
│   └── periodic/           # Auto-generated reviews
│
├── skills/                 # ⚡ How to do things
│   ├── ingest-source.md    # Ingest URLs, PDFs, documents
│   ├── give-advice.md      # Contextual personalized advice
│   ├── log-decision.md     # Structured decision journal
│   ├── log-interaction.md  # Conversation logging
│   ├── lint-wiki.md        # Wiki health check
│   ├── build-persona.md    # Create custom personas
│   └── graphify.md         # Knowledge graph visualization
│
├── crons/                  # ⏰ Scheduled prompts
│   ├── morning-briefing.md # Daily context surfacing
│   ├── weekly-review.md    # Reflection & decision audit
│   └── monthly-lint.md     # Wiki health check
│
├── personas/               # 🎭 Thinking persona definitions
│   ├── socrates.md
│   ├── first-principles.md
│   ├── inversion.md
│   ├── second-order.md
│   ├── occam.md
│   ├── pre-mortem.md
│   ├── feynman.md
│   └── triz.md
│
├── adapters/               # 🔌 Domain-specific parsers
│   └── README.md           # How to build adapters
│
├── starter/                # 🏁 Initialization tools
│   ├── index.js            # LLM-powered onboarding CLI
│   └── prompts/            # System prompts for onboarding
│
└── .github/                # GitHub config
```

## 📖 Documentation

| Document | Description |
|---|---|
| [CLAUDE.md](./CLAUDE.md) | Main AI configuration — thinking frameworks, operations, decision format |
| [AGENTS.md](./AGENTS.md) | Hermes CLI, Codex, and multi-agent compatibility guide |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute, add personas, build adapters |
| [adapters/README.md](./adapters/README.md) | Domain adapter guide with medical & finance examples |
| [skills/](./skills/) | Individual skill documentation (7 skills) |
| [crons/](./crons/) | Scheduled prompt definitions |
| [starter/](./starter/) | Onboarding CLI and system prompts |

## 🔧 Integration Guides

### Hermes CLI

Set up scheduled prompts to keep your brain active:

```bash
# Morning briefing — every day at 8am
hermes cron add "0 8 * * *" "Run morning briefing from crons/morning-briefing.md"

# Weekly review — every Sunday at 6pm
hermes cron add "0 18 * * 0" "Run weekly review from crons/weekly-review.md"

# Monthly lint — first of every month
hermes cron add "0 9 1 * *" "Run monthly lint from crons/monthly-lint.md"
```

### Claude Code

Open the project folder and start chatting. Claude Code automatically reads `CLAUDE.md`.

Use `@mentions` to invoke personas:
- `@socrates` — When you're stuck or assumptions need examining
- `@first-principles` — For complex problems and "impossible" claims
- `@inversion` — For decisions and risk assessment
- `@pre-mortem` — For major planning decisions
- `@feynman` — When you need something explained clearly

### Codex / Other Agents

Any agent that reads `AGENTS.md` will automatically understand the wiki structure, operations, and persona system.

## 🧩 Extending the Template

### Add a Custom Persona

Create `personas/your-persona.md`:

```markdown
---
framework: [primary framework]
triggers: [when to use]
voice: [tone and style]
---

# @your-persona

## Approach
[How this persona thinks]

## When to Invoke
[What situations call for this persona]
```

### Build a Domain Adapter

See [adapters/README.md](./adapters/README.md) for complete examples of medical and financial domain adapters.

### Create a Custom Skill

Add a new `.md` file in `skills/` with YAML frontmatter describing the trigger, workflow, and expected output.

## 🛡️ Privacy

Everything is **100% local**. No cloud. No sync. No telemetry.

- Profile content is personal — the AI references it but doesn't expose details
- Decision logs live on your filesystem
- No data is ever sent anywhere you don't explicitly send it

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

Ideas for contributions:
- New thinking personas
- Domain adapters (legal, academic, engineering, etc.)
- New skills or cron prompts
- Starter templates for different use cases
- Bug fixes and documentation improvements

## 📜 License

MIT — use it, modify it, make it your own. See [LICENSE](./LICENSE).

---

<div align="center">

*Your second brain is only as good as what you put into it. The more you engage, the smarter it becomes.* 🧠✨

**[⬆ Back to Top](#-second-brain-template)**

</div>
