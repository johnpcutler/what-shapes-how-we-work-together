# What Shapes How We Work Together

A conceptual map of the factors that shape how people work together. Use these as lenses for inquiry, not labels for people.

**Live page:** https://johnpcutler.github.io/what-shapes-how-we-work-together/

A single, dependency-free `index.html`: responsive, light-themed, searchable, and filterable by category.

## Source

John Cutler (2026). Developed through an extended, iterative dialogue with ChatGPT, drawing on research across personality psychology, organizational psychology, moral psychology, neurodiversity, and work design. This is a conceptual synthesis for reflection and discussion, not an empirically validated taxonomy or assessment instrument.

## Evidence (AI-assisted layer)

The framework above is separate from this layer. Each dimension links to 5+ studies (247 in total) relating it to work beliefs, collaboration beliefs and behavior, or team outcomes. Source data lives in `research/*.json`; `research/build_evidence.py` generates `evidence.js`, and `research/verify.py` re-checks every DOI against Crossref. Summaries are drawn from abstracts: this is a curated starting point, not a systematic review.

### Connections between dimensions

`connections.js` holds 72 candidate pairs of dimensions (chosen from theory, so not exhaustive), each labeled validated, mixed, or hypothesized, with the supporting studies. Built from `research/connections_*.json`; `research/build_connections.py` merges them and re-verifies every DOI. Many "validated" links rely on loose proxies or on subscales of one questionnaire; the caveats say so.
