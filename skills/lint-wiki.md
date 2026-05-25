---
name: lint-wiki
description: Health check the AI brain wiki for broken links, orphaned notes, outdated content, and structural issues
trigger: /lint
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user says "lint the wiki", "check my brain", "health check", "find broken links"
- You notice the brain has been accumulating content for a while and needs a cleanup
- Before major projects or reviews, to ensure the brain is trustworthy
- On a regular cadence (weekly/monthly) as part of maintenance

The lint should run after significant content additions or deletions — it's a good habit to `/lint` after adding 10+ notes.

## How

### Step 1: Run the Automated Checks

Run the linter in report mode:

```bash
# Run full lint
python -m second_brain.lint --mode full --output ./logs/lint-YYYY-MM-DD.md

# Run quick lint (faster, less thorough)
python -m second_brain.lint --mode quick --output ./logs/lint-YYYY-MM-DD.md
```

The linter will check:

| Check | What it looks for |
|-------|-------------------|
| Broken links | `[[dead-reference]]` links to files that don't exist |
| Orphaned notes | Notes with no incoming links from other notes |
| Circular references | Notes only linking to each other with no external connections |
| Outdated timestamps | Notes not touched in >6 months that should be fresh |
| Missing frontmatter | Notes without required YAML metadata |
| Tag orphans | Tags used only once (potentially misused or forgotten) |
| Duplicate titles | Multiple notes with the same title (disambiguation needed) |
| Empty notes | Notes with no or minimal content |
| Large notes | Notes over 10k tokens that should be chunked |

### Step 2: Review the Report

Read the output at `./logs/lint-YYYY-MM-DD.md`. Focus on:

**Critical issues** (fix immediately):
- Broken links — these mean data loss
- Notes that reference deleted content
- Security-sensitive notes left publicly accessible

**Warnings** (fix soon):
- Orphaned notes — needs connections
- Outdated notes — needs review or archive
- Duplicate titles — needs disambiguation

**Suggestions** (fix when convenient):
- Large notes — candidate for chunking
- Tag cleanup — consolidate or remove unused tags

### Step 3: Triage Issues

Build a fix queue from the report:

```markdown
## Lint Results — <YYYY-MM-DD>

### Critical (Fix Now)
- [ ] Broken link: [[note-that-doesnt-exist]] in `memory/sources/article.md`
  - Fix: Remove the link OR restore the missing note
- [ ] ...

### Warning (Fix This Week)
- [ ] Orphaned: `memory/notes/idea-123.md` has no incoming links
  - Fix: Find related notes and add [[link]] to it
- [ ] ...

### Suggestion (Fix When Convenient)
- [ ] Large note: `memory/notes/heavy-doc.md` is 12k tokens
  - Fix: Chunk into sections by ## heading
- [ ] ...
```

Work through the critical list first. Don't let warnings pile up — they become critical over time.

### Step 4: Fix Broken Links

For each broken link:

```bash
# Option A: The target was deleted — remove the reference
# Edit the source note, remove [[dead-reference]]

# Option B: The target exists but was renamed — update the link
# Edit the source note, change [[old-name]] to [[new-name]]

# Option C: The target exists but the link syntax is wrong
# Fix [[incorrect]] to [[correct]]
```

After fixing, re-run the link check on that specific file:

```bash
python -m second_brain.lint check-links --file ./memory/<path>.md
```

### Step 5: Fix Orphaned Notes

For each orphaned note, find its natural home:

```bash
# Find notes that link to related topics
python -m second_brain.search --query "<note topic>" --limit 5

# Add contextual links from related notes
# Edit related notes, add: "See also: [[orphaned note]]"
```

If a note is genuinely standalone (index pages, README equivalents), it's okay to be an orphan — add a note that it's intentionally disconnected.

### Step 6: Archive Outdated Notes

For notes that are old but still valuable:

```bash
# Move to archive
mv ./memory/notes/old-note.md ./memory/archive/notes/YYYY-MM-DD--old-note.md

# Update the index
python -m second_brain.index update --old-path ./memory/notes/old-note.md \
  --new-path ./memory/archive/notes/YYYY-MM-DD--old-note.md
```

For notes that are outdated AND wrong: don't archive — correct them. Outdated but accurate is fine to archive. Outdated and wrong needs to be fixed.

### Step 7: Update the Lint Log

```bash
# Log this lint run
python -m second_brain.log lint --date <YYYY-MM-DD> \
  --critical-count <N> \
  --warning-count <N> \
  --suggestion-count <N> \
  --fixed-count <N>
```

Record: issues found, issues fixed, issues deferred. This gives you a trend over time.

## Tips

**Run lint before you need the brain** — if you have an important interview in 2 days, run `/lint` now. You don't want to discover broken links while you're trying to retrieve information.

**Fix root causes, not symptoms** — if a note keeps showing up as orphaned, it may be in the wrong directory. Move it rather than force-linking it.

**Don't over-fix** — if an orphan is genuinely standalone (it's a seed idea, a scratch note, a glossary entry), leaving it orphaned is fine. Add a note explaining why.

**Watch for tag drift** — over time, tags like `misc`, `other`, `todo` accumulate. These are often signs of low-quality categorization. Audit and clean tags every few months.

**Large notes are often signs of poor chunking** — a 5000-token note with three `##` sections should probably be three separate notes. Break them. The retrieval will be much better.

**The lint log tells a story** — if you notice critical issues increasing over time, it means the ingestion process has problems. If warnings pile up, it means you're not doing maintenance. Use the trend to adjust your behavior.

**Automate the quick lint** — set up a weekly automated quick lint that posts results to a log. Only do full lint monthly. Full lint is thorough but slow.