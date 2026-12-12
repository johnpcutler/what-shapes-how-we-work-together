# Research spec: evidence for the "40 Dimensions of Collaboration"

Context: a conceptual map of 40 factors ("dimensions") that shape how people work together. Each is a *lens for inquiry*, not a label for people. For each assigned dimension we want **at least 5 real, verifiable empirical or theoretical studies** showing how that construct relates to **work beliefs, collaboration beliefs, teamwork behavior, or related outcomes** (e.g. beliefs about leadership, structure, agency, fairness, teams, autonomy; preference for collaboration; team performance; psychological safety; conflict; job design).

## Non-negotiable rules
1. **No fabricated citations.** Never cite from memory alone. Every study must be found via WebSearch and then verified (see 2).
2. **Verify every DOI** before including it:
   `curl -s "https://api.crossref.org/works/<DOI>" | python3 -c "import sys,json; m=json.load(sys.stdin)['message']; print(m.get('title'), m.get('container-title'), m.get('issued'), [a.get('family') for a in m.get('author',[])][:4])"`
   The title, year, and first author must match what you cite. If there's no DOI (books, working papers), verify via a publisher / Google Scholar / PubMed / SSRN / OpenAlex (`https://api.openalex.org/works?search=<title>`) page and give the URL. Mark `"doi": null`.
   If verification fails, drop the study and find another.
3. Prefer: meta-analyses, large-sample or longitudinal studies, validated-scale papers, and seminal theory papers. Peer-reviewed first; reputable books/working papers OK if labeled.
4. Each study must clearly connect the construct to work beliefs / collaboration beliefs / teamwork behaviours or outcomes. Say how in `relevance`.
5. Summaries (`finding`) must be what the paper actually reports (from abstract/page you read), 1-2 sentences, no embellishment. Do not state effect sizes unless you saw them.
6. Mark `"directness"`: `"direct"` (the study measures this exact construct in a work/collaboration context), `"adjacent"` (closely related construct or non-work context that informs it), or `"theoretical"` (conceptual/seminal).
7. Minimum 5 per dimension, ideally 5-6. If you truly cannot find 5 credible ones after a serious effort (>= 6 distinct searches), include what you have and set `"evidence_note"` explaining the gap honestly. Do NOT pad with weak or invented ones.
8. Also write a 1-2 sentence `"synthesis"` per dimension: what the evidence collectively suggests about how this dimension relates to work/collaboration beliefs. Be calibrated (note mixed or thin evidence).
9. Vary sources; avoid 5 studies from one lab. Include a mix of years (classic + recent, up to 2026).

## Output
Write ONE JSON file at the path you're assigned (under `/Users/johncutler/Documents/construct.nosync/research/`). Valid JSON, UTF-8, this shape:

```json
{
  "group": "individual",
  "dimensions": [
    {
      "n": 1,
      "title": "Dispositional traits",
      "synthesis": "…",
      "evidence_note": null,
      "studies": [
        {
          "authors": "Barrick, M. R., & Mount, M. K.",
          "year": 1991,
          "title": "The Big Five personality dimensions and job performance: A meta-analysis",
          "venue": "Personnel Psychology, 44(1), 1-26",
          "doi": "10.1111/j.1744-6570.1991.tb00688.x",
          "url": "https://doi.org/10.1111/j.1744-6570.1991.tb00688.x",
          "design": "meta-analysis",
          "directness": "adjacent",
          "relevance": "How it relates to work/collaboration beliefs or behaviour",
          "finding": "What the paper reports."
        }
      ]
    }
  ]
}
```
After writing, validate with `python3 -c "import json;json.load(open('<path>'))"` and confirm each dimension has the studies count you report.

## Final response
Return a SHORT report: file path, per-dimension study counts, any dimensions with thin evidence, and how many studies you dropped due to failed verification. Do not paste the JSON.
