---
name: ingest-source
description: Ingest any source document into the AI brain with proper metadata, chunking, and linking
trigger: /ingest
created: 2026-05-25
author: Aswath
---

## When

Use this skill when:
- The user drops a URL, PDF, article, or document and wants it absorbed into the brain
- The user says things like "add this to my brain", "ingest this", "remember this source"
- New research material, documentation, or reference content needs to be permanently stored
- The user wants to chat with the contents of a specific source later

## How

### Step 1: Identify the Source Type

Check what you're working with:

| Type | Action |
|------|--------|
| URL / Web page | Fetch and parse content |
| PDF file | Extract text (use OCR if scanned) |
| Local file (.md, .txt, .docx) | Read directly |
| GitHub repo | Clone or pull and index README + key files |
| Video/Audio | Transcribe first, then process |

If the source requires authentication (paywalled article, private repo):
- Report to the user: "This source requires login. Would you like me to ask you to paste the content directly?"

### Step 2: Extract and Clean Content

Run the extraction:

```
# For URLs
python -m second_brain.ingest fetch --url <url> --output ./cache/<slug>.json

# For PDFs
python -m second_brain.ingest pdf --path <file> --output ./cache/<slug>.json
```

Clean the content:
- Strip ads, navigation, footers
- Preserve code blocks, tables, and headings
- Remove duplicate paragraphs
- If longer than 8000 tokens, chunk into sections

### Step 3: Generate Metadata

Create the frontmatter for the note:

```yaml
source:
  type: web | pdf | document | github
  url: <original url if applicable>
  title: <extracted or user-provided title>
  ingested_at: <ISO timestamp>
  summary: <2-3 sentence summary of what this source covers>
  tags: [<relevant tags based on content domain>]
  chunk_count: <number of chunks created>
```

### Step 4: Create the Memory Note

Write the note to `./memory/sources/<slug>.md`:

```
---
source:
  type: web
  url: https://example.com/article
  title: Article Title
  ingested_at: 2026-05-25T10:30:00Z
  summary: This article explains X concept covering A, B, and C.
  tags: [machine-learning, nlp, transformers]
  chunk_count: 4
---

# Article Title

<Full extracted content broken into sections>

## Key Concepts
- <Concept A>: <brief explanation>
- <Concept B>: <brief explanation>

## Cross-links
- [[related-existing-note]] - why this connects
- [[another-note]] - shared theme
```

### Step 5: Update the Knowledge Graph

Run the link builder:

```
python -m second_brain.graph connect --note ./memory/sources/<slug>.md
```

This will:
- Find existing notes with shared concepts/tags
- Create bidirectional links
- Update the graph index
- Log the connection in `graph-log.md`

### Step 6: Confirm to User

Report back with a summary:

```
✓ Ingested: "<title>"
  - Summary: <2 sentence summary>
  - Key concepts: <list of 3-5 concepts extracted>
  - Linked to: <existing notes that share concepts>
  - Stored in: memory/sources/<slug>.md
  - Chunks: <N> sections indexed for retrieval
```

## Tips

**Chunking strategy**: For long documents, break at natural headings (# ## ###). Each chunk should be 500-1500 tokens. Label chunks as `chunk_01`, `chunk_02` etc. in the note for referencing.

**Version tracking**: If the user re-ingests the same URL, compare with existing note. If content changed significantly, create a new version entry and update summary. Don't overwrite — archive.

**Quality signal**: If the source is very low quality (大量广告, paywalled, gibberish), warn the user before storing and ask "Should I still keep it?" Some noise is better than losing a reference.

**Domain tagging**: Always tag with subject domain (e.g., `economics`, `neuroscience`, `rust-lang`) not just topic. This helps the brain retrieve across related ideas later.

**Batch ingestion**: If the user provides multiple URLs, process sequentially with a progress indicator. After each, briefly confirm. At the end, give a summary table of all ingested sources.

**Privacy-sensitive sources**: If the source contains personal data (emails, journal entries, medical info), tag it as `personal` and ensure it's excluded from any shared/export features. Flag this clearly to the user.