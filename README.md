# What Shapes How We Work Together

A conceptual map of the factors that shape how people work together. Use these as lenses for inquiry, not labels for people.

**Live page:** https://johnpcutler.github.io/what-shapes-how-we-work-together/

A single, dependency-free `index.html`: responsive, light-themed, searchable, and filterable by category.

**Printable one-pager:** https://johnpcutler.github.io/what-shapes-how-we-work-together/one-pager.html (all 62 factors and guiding questions on one US Letter landscape page; use Print / Save as PDF). The factor list lives in `groups.js`, shared by both pages.

## Structure

Five interconnected areas (not a hierarchy; each shapes the others, as the diagram on the page shows): the individuals (dimensions 1–40, John Cutler), then relationships, the collective, the situation, and the wider environment (dimensions 41–62, extending the map from John Cutler's notes; guiding questions drafted by AI in the style of the originals).

## Source

John Cutler (2026). Developed through an extended, iterative dialogue with ChatGPT, drawing on research across personality psychology, organizational psychology, moral psychology, neurodiversity, and work design. This is a conceptual synthesis for reflection and discussion, not an empirically validated taxonomy or assessment instrument.

## Evidence (AI-assisted layer)

The framework above is separate from this layer. Each dimension links to 5+ studies (420 in total, across all 62 dimensions) relating it to work beliefs, collaboration beliefs and behavior, or team outcomes. Source data lives in `research/*.json`; `research/build_evidence.py` generates `evidence.js`, and `research/verify.py` re-checks every DOI against Crossref. Summaries are drawn from abstracts: this is a curated starting point, not a systematic review.

### Connections between dimensions

`connections.js` holds 72 candidate pairs of dimensions (chosen from theory, so not exhaustive), each labeled validated, mixed, or hypothesized, with the supporting studies. Built from `research/connections_*.json`; `research/build_connections.py` merges them and re-verifies every DOI. Many "validated" links rely on loose proxies or on subscales of one questionnaire; the caveats say so.
