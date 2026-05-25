# Skill: /graphify — Knowledge Graph Visualization

## When

Invoke when user types `/graphify` to visualize:
- Decision relationships and patterns
- Concept connections from interactions
- Timeline of events and outcomes
- Entity relationships over time

## Trigger

User types `/graphify` or asks to "see the graph of my decisions"

## How

### Step 1: Gather Data

1. Read last 30 decisions from `wiki/decisions/`
2. Read last 10 interactions from `wiki/interactions/`
3. Pull out entities: decisions, people, projects, outcomes

### Step 2: Extract Relationships

For each decision/interaction, extract:
- What triggered this decision?
- What influenced this decision?
- What outcome did it lead to?
- What does this connect to?

### Step 3: Build Graph

Use [Mermaid](https://mermaid.js.org/) for markdown-compatible graph output:

```
```mermaid
graph TD
    A[Career Change] --> B{Good or Bad?}
    A --> C[New Skills]
    C --> D[Better Job]
    B -->|positive| D
    B -->|negative| E[No Change]
    D --> F[Increased Income]
    E --> G[Stayed Same]
```

### Step 4: Also Generate ASCII Version

For terminal output (fallback when Mermaid not rendered):

```
CARER CHANGE
     │
     ├─► leads_to ──► NEW SKILLS
     │                      │
     └─► outcome ──► BETTER JOB ──► INCREASED INCOME
                       ▲
                       │
                  (positive)
```

### Step 5: Identify Patterns

Extract and highlight:
- Recurring themes (same decision type repeated)
- Chain patterns (A led to B led to C)
- Contradictions (opposite decisions, different outcomes)

## Graph Types

### 1. Decision Timeline
Show decisions as a timeline with connections:

```
2024-01 ─► 2024-03 ─► 2024-06 ─► 2024-09
   │           │           │           │
   ▼           ▼           ▼           ▼
[Career]   [New Job]  [Promotion]  [Quit]
```

### 2. Outcome Web
Show how decisions connect to outcomes:

```
[Decision] ──has_outcome──► [Outcome]
     │
     └──influenced_by──► [Another Decision]
```

### 3. Concept Map
Show how concepts relate across files:

```
[Productivity] ◄───── related_to ──── [Focus]
      │                                 │
      │░░░░has_pattern░░░░                 │
      ▼                                 ▼
[Deep Work] ──── practiced_by ────► [You]
```

### 4. Pattern Graph
Visualize repeating patterns:

```
PATTERN: Every Q4 you make travel decisions
         ↑              ↑              ↑
    2024-Q4         2025-Q4         2026-Q4
```

## Tools Integration

### Primary: Mermaid
Best for rendered output. Include in markdown:

````
```mermaid
graph LR
    A --> B
    B --> C
```
````

### Secondary: ASCII Art
For terminal. Pure text graphs.

### Tertiary: D3.js Browser Viz
For complex interactive visualization. Opens in browser via temp HTML file.

## Example /graphify Sessions

### Simple Decision Graph
**User:** `/graphify my career decisions`
**Output:**
```
📊 Career Decisions Graph

[Software Engineer] ──promoted_to──► [Senior Engineer]
        │                                    │
        └──────switched_to──────────────► [Different Company]

Timeline: 2023-08 → 2024-01 × 2 decisions
```

### Pattern Visualization
**User:** `/graphify patterns in my finances`
**Output:**
```
🔄 Pattern Detected: Financial Decisions

     Q1          Q2          Q3          Q4
      │           │           │           │
      ▼           ▼           ▼           ▼
  [Save 20%] [Save 15%] [Save 10%] [ Overspend ]
      │           │           │           │
      └───────────┴─────┬─────┴───────────┘
                        ▼
           AVERAGE: Savings rate drops 40% in Q4
           REASON: Holiday travel + gifts
```

### Concept Relationship Map
**User:** `/graphify how my goals connect`
**Output:**
```
🎯 Goal Relationship Map

         [Financial Freedom]
              │      │
    ┌─────────┘      └─────────┐
    │                            │
[Save 50%]              [Start Business]
    │                            │
    │         ┌──────────────────┘
    │         │
    ▼         ▼
[Passive Income] ◄─── prerequisite_for ────► [Quit Full-Time Work]

Connected goals: 4
Primary path: Save 50% → Passive Income → Quit Full-Time Work
```

## Tips

- **Keep it simple** — Max 10 nodes for readable output
- **Show the story** — Not just connections, show the narrative
- **Highlight patterns** — Use Emphasize when a repeating theme is found
- **Color-code** by domain — Decisions (blue), Outcomes (green), Patterns (yellow)

## Limitations

- Only works with existing wiki data
- Needs 5+ decisions minimum for meaningful patterns
- Complex 100+ node graphs are hard to render — limit scope

## Future Enhancements

- Interactive D3.js visualization in browser
- Timeline animation showing decisions over time
- Export to PNG/SVG for sharing
- Obsidian Canvas integration for complex maps

---

*Last updated: 2026-05-25*
*Part of AI Brain's skill system*
