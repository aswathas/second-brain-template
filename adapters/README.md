# Adapters — Domain-Specific Knowledge Integrations

Adapters allow the wiki to deeply understand specific domains. They provide parsing logic, timeline building, and trigger detection for specialized content types.

## What Adapters Do

An adapter is a set of rules that tells the AI how to:
1. **Parse** raw domain content into structured data
2. **Build timelines** from events or entries in that domain
3. **Detect triggers** that indicate something worth logging
4. **Connect** domain knowledge to existing wiki concepts

## Adapter Structure

Every adapter lives in `adapters/` and contains:

```
adapters/
├── README.md           # This file — how to build adapters
├── medical.md          # Example: healthcare data adapter
├── finance.md          # Example: financial data adapter
└── [domain].md         # Your custom adapter
```

### Adapter Anatomy

An adapter file contains these sections:

```yaml
---
name: [domain-name]
domain: [what it handles]
triggers: [file patterns, keywords, data types]
dependencies: [any required parsing libraries]
---

# [Domain] Adapter

## What It Parses

[Description of what raw inputs look like]

## How It Parses

[Step-by-step parsing logic]

## Timeline Builder

[How to extract temporal events and build a timeline]

## Triggers

- [Trigger 1]: [What it detects]
- [Trigger 2]: [What it detects]

## Connections to Wiki

[How this domain connects to existing wiki concepts]

## Example

[Full worked example]

## Edge Cases

[How to handle malformed input, unusual formats, etc.]
```

## Example: Medical Adapter

```yaml
---
name: medical
domain: health records, lab results, symptoms, medications
triggers: [*.pdf, lab-results-*, symptoms-*, medication-*]
dependencies: []
---

# Medical Adapter

## What It Parses

- Lab results (blood work, imaging, panels)
- Symptom logs
- Medication changes
- Doctor visit notes
- Health metrics (weight, blood pressure, sleep)

## How It Parses

### Lab Results

1. Extract date, test name, value, unit, reference range
2. Flag values outside reference range
3. Note trend if previous result exists (up/down/stable)
4. Create connection to "health" profile page

Example parsing:
```
Input: "CBC Panel — 2026-03-15
  WBC: 7.2 (4.5-11.0) — Normal
  RBC: 4.8 (4.5-5.5) — Normal
  Hemoglobin: 14.2 (13.5-17.5) — Normal
  Platelets: 250 (150-400) — Normal"

Output:
- Page: wiki/dumps/medical/lab-results-2026-03-15.md
- Timeline event: "Lab results — all normal"
- Flag: None
- Connection: [[health]] [[lab-results]]
```

### Symptom Logs

1. Extract date, symptom, severity (1-10), duration, context
2. Note patterns if same symptom recurs
3. Create entry in health timeline

## Timeline Builder

Build a health timeline from parsed events:

```
## Health Timeline

### 2026
- **March 15**: Lab results — all normal
- **February 20**: Started new medication (lisinopril)
- **February 1**: Annual physical — good results
- **January 10**: Flu — resolved in 5 days

### 2025
...
```

## Triggers

| Trigger | Detection | Action |
|---------|-----------|--------|
| Out-of-range value | Parsed value outside reference | Flag for review, notify if severe |
| Medication change | "started", "stopped", "changed" keywords | Log to timeline, update profile |
| New symptom | Severity > 7 or duration > 3 days | Create note, suggest doctor visit |
| Pattern | Same symptom 3+ times in 30 days | Suggest creating symptom tracker |

## Connections

- Lab results → [[health]] profile
- Medications → [[health]] medications section
- Symptoms → [[health]] symptoms log
- Patterns → [[health]] patterns

---

## Example: Finance Adapter

```yaml
---
name: finance
domain: bank statements, investments, budgets, taxes
triggers: [statements-*.csv, budget-*, investment-*, tax-*]
dependencies: []
---

# Finance Adapter

## What It Parses

- Bank transactions (date, amount, category, description)
- Investment trades (date, symbol, action, shares, price)
- Budget categories and actuals
- Tax documents (W-2, 1099, deductions)

## How It Parses

### Bank Transactions

1. Extract: date, amount, merchant/payee, category (if stated)
2. Categorize: needs rule mapping (groceries → essentials, restaurants → discretionary)
3. Flag: large transactions (>2 std dev from mean), unusual merchants
4. Update running totals by category

### Investment Trades

1. Extract: date, action (buy/sell/dividend), symbol, shares, price
2. Calculate: cost basis, gain/loss, portfolio impact
3. Update: [[investments]] timeline

## Timeline Builder

Build a financial timeline:

```
## Financial Timeline

### 2026
- **May 15**: Sold AAPL 50 shares @ $182 — gain: $1,200
- **April 1**: Monthly budget — essentials $2,400, discretionary $800
- **March 20**: Dividend received — VTI $340
- **February 15**: Tax documents received (W-2, 1099)

### 2025
...
```

## Triggers

| Trigger | Detection | Action |
|---------|-----------|--------|
| Overspend | Category actual > budget + 20% | Flag, note in memory |
| Large transaction | Amount > 2x monthly average | Flag for review |
| New investment | First occurrence of symbol | Create company profile link |
| Tax event | Dividend, sale, distribution | Log tax implications |

## Connections

- Transactions → [[finances]] [[budget]]
- Trades → [[investments]] [[portfolio]]
- Taxes → [[finances]] [[taxes]]

---

## Building Your Own Adapter

### Step 1: Identify the Domain

What specialized content will this adapter handle? Medical? Legal? Technical? Creative?

### Step 2: Study the Input Format

Get 5-10 examples of the raw content. Note:
- What data fields exist?
- What are the common patterns?
- What are the edge cases?
- What is the structure (JSON, CSV, free text, PDF)?

### Step 3: Define Triggers

What indicates this is domain content?
- File name patterns: `budget-*.csv`, `lab-*.pdf`
- Keywords: "diagnosis", "prescription", "trade", "dividend"
- Data patterns: structured tables, specific date formats

### Step 4: Write the Parser

For each data type in the domain:
```
Input: [raw content]
Output: [structured data]
Processing: [step by step]
```

Handle errors gracefully — bad input shouldn't crash the system.

### Step 5: Define Triggers and Actions

| If you detect... | Then... |
|------------------|---------|
| [specific pattern] | [what to do] |

### Step 6: Define Connections

How does this domain connect to the existing wiki?
- [[health]] for medical
- [[finances]] for financial
- [[work]] for professional
- Create new top-level areas if needed

### Step 7: Document and Test

Write a full example showing input → parsed output → wiki page created.

## Adapter Registry

When you create an adapter, register it here:

| Domain | Adapter | Status | Notes |
|--------|---------|--------|-------|
| Medical | medical.md | Template | Health records, labs, medications |
| Finance | finance.md | Template | Transactions, investments, taxes |
| [domain] | [file].md | [status] | [notes] |

## Tips

- Start simple. Parse the most common case first.
- Build incrementally. Add edge case handling as you encounter them.
- Keep the parser stateless. Each run should be independent.
- Log what you couldn't parse. Over time, you'll cover more cases.
- Connect early and often. Domain knowledge is only useful if linked to existing wiki.

---

*Adapters let the wiki understand your whole life, not just the parts you manually enter.*