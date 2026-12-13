# Research spec: connections between dimensions

Context: a conceptual map of 40 "dimensions" that shape how people work together (full list with guiding questions is in `/Users/johncutler/Documents/construct.nosync/index.html`, in the `GROUPS` array; your own pairs' titles/questions are repeated in your prompt). The map is a conceptual synthesis, NOT an empirically validated taxonomy. We now want to know, for specific PAIRS of dimensions, whether research has tested or proposed a relationship between them.

Existing evidence files (`research/individual.json`, `values.json`, `philosophies.json`, `structure_experience.json`, `moral.json`) hold ~247 already-verified studies relating each dimension to work/collaboration outcomes. You may read them for leads and may reuse a study from them if it truly reports on the pair, but it must still be verified.

## What to produce for each assigned pair (a, b)
Find evidence about the relationship BETWEEN the two constructs. The relationship, not each one's link to outcomes.

Assign exactly one `status`:
- `"validated"`: at least one verified empirical study (primary study or meta-analysis) measured both constructs (or established operationalizations of them) and reported their association. Describe direction (positive / negative / curvilinear / moderated) and effect size ONLY if you read it.
- `"mixed"`: verified empirical studies exist but findings conflict, are null, or depend strongly on context/measure.
- `"hypothesized"`: a link is proposed in theory or reviews, or supported only by indirect/proxy evidence, and you found no direct empirical test after a serious search (>= 4 distinct searches). Give the theoretical source(s) if any. If there is no source at all and the link is only implied by how the two constructs are defined, say so explicitly in `basis`.

Be conservative. Do NOT upgrade `hypothesized` to `validated` because the constructs sound related. Different measures often tap different things (e.g. a "trust propensity" scale vs "social cynicism"): in `operationalizations` state exactly which measures/constructs the studies used for each side, so a reader can judge the match. If the match is loose, say so in `caveat`.

## Non-negotiable rules (same as the evidence spec)
1. No fabricated citations. Find every study via WebSearch, then verify with Crossref:
   `curl -s "https://api.crossref.org/works/<DOI>" | python3 -c "import sys,json; m=json.load(sys.stdin)['message']; print(m.get('title'), m.get('container-title'), m.get('issued'), [(a.get('family'),a.get('given')) for a in m.get('author',[])][:4])"`
   Title, year, and first author must match. Rate-limit or URL-encoding errors: retry. If unverifiable, drop it. Never guess a DOI from memory.
2. Findings must come from an abstract/page you actually read. No invented effect sizes.
3. Prefer meta-analyses, large or longitudinal samples, validated-scale papers, seminal theory. 1-4 studies per pair is fine; quality over quantity. A `hypothesized` pair may have 0-2 (theoretical) studies.
4. Calibrated language. A correlation is not causation: say "associated with" unless the design supports more.
5. Do not pad. If a pair has no meaningful research connection, still return it with status `"hypothesized"`, empty/few studies, and an honest `basis`/`caveat`.

## Output
ONE JSON file at the path assigned to you, UTF-8, valid JSON:
```json
{
  "batch": "A",
  "pairs": [
    {
      "a": 1, "b": 14,
      "status": "validated",
      "direction": "positive",            // positive | negative | mixed | moderated | unclear | null if hypothesized with no direction
      "summary": "1-2 sentences on what the research says about how these two relate.",
      "operationalizations": "What each side was measured as in the cited studies.",
      "basis": "For hypothesized: the theory or reasoning behind the proposed link; null otherwise.",
      "caveat": "Loose measure match / sample limits / only correlational etc., or null.",
      "studies": [
        {
          "authors": "Barrick, M. R., & Mount, M. K.",
          "year": 1991,
          "title": "…",
          "venue": "Journal, vol(issue), pages",
          "doi": "10.xxxx/…",
          "design": "meta-analysis | longitudinal | cross-sectional survey | experiment | theoretical | review …",
          "finding": "What the paper reports about the relationship between the two constructs (or the closest thing it reports)."
        }
      ]
    }
  ]
}
```
Validate with `python3 -c "import json;json.load(open('<path>'))"`.

## Final response
SHORT: file path; per pair: status + number of studies; pairs where the construct-to-measure match was loose; studies dropped for failed verification. Do not paste the JSON.
