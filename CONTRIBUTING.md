# Contributing to Second Brain Template

First off, thank you for considering contributing! 🎉

This project is a **personal knowledge management template** — a self-evolving wiki with AI companion features. Every contribution helps make it more useful for everyone.

## Table of Contents

- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Adding a New Persona](#adding-a-new-persona)
- [Building a Domain Adapter](#building-a-domain-adapter)
- [Creating a New Skill](#creating-a-new-skill)
- [Adding a Scheduled Prompt (Cron)](#adding-a-scheduled-prompt-cron)
- [Improving Documentation](#improving-documentation)
- [Style Guidelines](#style-guidelines)
- [Pull Request Process](#pull-request-process)

## How Can I Contribute?

### Good First Issues

- 🎭 Add a new thinking persona (e.g., Naval Ravikant, Charlie Munger)
- 🔌 Build a domain adapter (legal, academic, engineering, fitness)
- ⚡ Create a new skill (habit tracker, goal review, journaling prompt)
- ⏰ Add a scheduled prompt (evening reflection, quarterly review)
- 📝 Fix typos or improve documentation
- 🧪 Test the onboarding CLI with different LLM providers

### Bug Reports

When filing a bug report, please include:

1. **What you expected to happen**
2. **What actually happened**
3. **Steps to reproduce**
4. **Your setup** (OS, AI assistant used, any customizations)

### Feature Requests

Open an issue with the label `enhancement`. Describe:
1. **The problem** you're trying to solve
2. **Your proposed solution**
3. **Alternative approaches** you've considered

## Development Setup

```bash
# 1. Fork and clone
git clone https://github.com/YOUR_USERNAME/second-brain-template.git
cd second-brain-template

# 2. Create a branch
git checkout -b feature/your-feature-name

# 3. Make your changes

# 4. Test with your AI assistant
# Point your AI assistant at the cloned directory and verify behavior

# 5. Commit and push
git add .
git commit -m "Add: description of your change"
git push origin feature/your-feature-name

# 6. Open a Pull Request
```

## Adding a New Persona

Create a file in `personas/` following this template:

```markdown
---
framework: [Primary thinking framework from the 8]
triggers: [When this persona should be activated]
voice: [Tone and communication style]
---

# @[persona-name]

## Core Question
[The one question this persona always asks]

## Approach

1. [First step in their thinking process]
2. [Second step]
3. [Third step]

## Example Application

**Situation:** [A scenario where this persona shines]
**Response:** [How the persona would respond]

## When to Invoke
- [Situation 1]
- [Situation 2]

## Cross-Links
- [[related-framework]]
- [[related-persona]]
```

### Persona Guidelines

- Each persona should map to **at least one** of the 8 thinking frameworks
- Include concrete example responses, not just abstract descriptions
- Cross-link to related personas and frameworks
- Keep the voice distinct from existing personas
- Add to the persona table in `AGENTS.md` and `CLAUDE.md`

## Building a Domain Adapter

Create a guide in `adapters/` following the pattern in `adapters/README.md`:

```markdown
# [Domain] Adapter

## Overview
[What domain this covers and why it's useful]

## Source Types
- [Type 1]: [Description]
- [Type 2]: [Description]

## Ingest Rules
1. [How to parse sources in this domain]
2. [What to extract]
3. [How to organize]

## Wiki Structure
[Where ingested data goes in the wiki]

## Example
[Walk through ingesting a real source]

## Cross-Domain Links
[How this domain connects to others]
```

### Adapter Ideas

- 🏥 Medical adapter (lab reports, prescriptions, symptoms)
- 💰 Financial adapter (bank statements, investment reports, tax documents)
- 📚 Academic adapter (papers, notes, citations)
- 💻 Engineering adapter (code reviews, architecture decisions, incident reports)
- 🏋️ Fitness adapter (workout logs, nutrition, recovery)
- ⚖️ Legal adapter (contracts, terms, compliance)

## Creating a New Skill

Add a `.md` file in `skills/` with this structure:

```markdown
---
name: [skill-name]
description: [What this skill does]
trigger: [When to activate]
---

# [Skill Name]

## When to Use
[Conditions that trigger this skill]

## Steps
1. [First step]
2. [Second step]
3. [Third step]
...

## Output Format
[What the result looks like]

## Example
[Walk through using the skill]

## Pitfalls
- [Common mistake 1]
- [Common mistake 2]

## Cross-Links
- [[related-skill]]
- [[related-framework]]
```

### Skill Guidelines

- Skills should be **atomic** — one clear purpose
- Include numbered steps that are unambiguous
- Add pitfalls/edge cases section
- Include at least one concrete example
- Cross-link to related skills and frameworks

## Adding a Scheduled Prompt (Cron)

Add a `.md` file in `crons/`:

```markdown
---
schedule: [cron expression or natural language]
purpose: [What this cron accomplishes]
---

# [Cron Name]

## When It Runs
[Frequency and timing]

## What It Does
1. [Step 1]
2. [Step 2]

## Prompt
\`\`\`
[The actual prompt text that runs]
\`\`\`

## Output
[What the user sees]

## Follow-Up
[What happens after this runs]
```

## Improving Documentation

Documentation improvements are always welcome:

- Fix typos and unclear language
- Add examples to existing docs
- Create diagrams for complex flows
- Improve the onboarding experience
- Add translations

## Style Guidelines

### Markdown

- Use ATX-style headers (`#`, `##`, `###`)
- Include YAML frontmatter where applicable
- Cross-link with `[[wikilinks]]` within the wiki
- Keep paragraphs concise (3-4 sentences max)
- Use code blocks for examples and commands

### File Naming

- **Lowercase with hyphens**: `my-new-persona.md`, not `MyNewPersona.md`
- **Descriptive names**: `second-order.md`, not `framework2.md`
- **Date prefixes for entries**: `2026-05-25-decision-title.md`

### Content Style

- Be **concrete** — show examples, not just explanations
- Be **concise** — remove unnecessary words
- Be **connected** — cross-link to related content
- Be **practical** — someone should be able to use it immediately

## Pull Request Process

1. **One concept per PR** — Don't bundle unrelated changes
2. **Test with an AI assistant** — Verify your changes work in practice
3. **Update documentation** — If you add a feature, update the relevant docs
4. **Follow existing patterns** — Match the style of existing files
5. **Write a clear PR description** — What, why, and how

### PR Template

```markdown
## What
[Brief description of the change]

## Why
[Motivation / problem being solved]

## How
[Key implementation details]

## Testing
[How you verified this works]

## Screenshots (if applicable)
[Before/after for visual changes]
```

### Review Criteria

- [ ] Follows existing patterns and style
- [ ] Includes examples and cross-links
- [ ] Documentation is updated
- [ ] No placeholder or TODO content
- [ ] Tested with an AI assistant

## Code of Conduct

Be respectful, constructive, and helpful. We're all building a better second brain together.

## Questions?

- Open an issue with the `question` label
- Start a discussion in the Discussions tab

Thank you for contributing! 🧠✨
