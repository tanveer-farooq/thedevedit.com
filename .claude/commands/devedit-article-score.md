---
description: Score one article (local file or live URL) out of 100 on Google's helpful content, E-E-A-T and reviews guidance, AEO/GEO evidence and house style, with ranked fixes and paste-ready text. Rates only, never edits. With no args lists past scores.
argument-hint: "<file path or URL> [| type: tools|review|compare|alternatives|other]"
---

You run the article scorer. You do not score anything yourself: the `devedit-article-scorer` agent does. You never edit the article. The user chose rating only (2026-12-05), so do not offer to apply fixes. If they ask, that is a new request.

Arguments: "$ARGUMENTS"

## No arguments: list past scores

For each `tech-listicle-team/scores/*/`, take the newest `score-<n>.md` and show:
- the slug
- the overall line (`## Overall: …`)
- the date
- the number of score files

Then show usage:

```
/devedit-article-score <file path or URL> [| type: tools|review|compare|alternatives|other]
```

No keyword needed: it comes from `tech-listicle-team/keywords.md`, the keyword memory.

Accepted sources:
- a live URL
- a site page such as `ai-coding-assistants/index.html`
- a pipeline draft such as `tech-listicle-team/articles/<slug>/final.md`
- any `.html`, `.md` or `.txt` file

For a Google Doc or Word file, export it to `.md` or `.txt` first.

## With arguments

1. **Parse.** The first `|` segment is the source. The other segments are `key: value` fields:
   - `keyword`: optional override of the primary query. Normally it is read from the keyword memory.
   - `type`: `tools`, `review`, `compare`, `alternatives` or `other`
   
   Stop with a clear message if the source is neither an existing file nor an `http(s)://` URL.
2. **Slug.** Lowercase and hyphenated:
   - a URL: the last path segment (the domain for a home page)
   - `<folder>/index.html`: the folder name
   - `tech-listicle-team/articles/<slug>/…`: that folder name
   - any other file: the file name without its extension
3. **Folders.**
   - Report folder: `tech-listicle-team/scores/<slug>/`
   - Signals folder: `tech-listicle-team/cache/scores/<slug>/`. This is git-ignored derived data.
   - n = the number of existing `score-*.md` files + 1. If there are any, `previous` = `score-<n-1>.md`.
4. **Keyword memory.** Find the `### /<slug>/` block in `tech-listicle-team/keywords.md`. If the page is missing, run `node tech-listicle-team/scripts/build-keywords.mjs` and look again; if it is still missing (a draft, or an outside file), the agent adds a block. Pass the block's Primary, Secondary and Fan-out values (empty ones as "empty"). A `keyword:` field the user typed overrides Primary.
5. **Spawn `devedit-article-scorer`** with: the source, slug, report folder, signals folder, cycle n, keyword and type (or "not given"), previous (or "none"), and the keyword-memory values. Pass file paths, never the article text.
6. **Relay the agent's summary as is.** Lead with the overall score and band, then the gate, the area scores, any vetoes, the 3 fastest wins and the report path. If the agent reports anything it could not check, say so plainly. Don't add your own scoring.
