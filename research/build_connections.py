import json, re, time, difflib, urllib.request, urllib.parse, collections, sys
pairs_expected = {tuple(p) for v in json.load(open("pairs.json")).values() for p in v}
allp = []
for b in "ABCDEF":
    allp += json.load(open(f"connections_{b}.json"))["pairs"]
got = {(p["a"], p["b"]) for p in allp}
print("pairs:", len(allp), "| missing:", sorted(pairs_expected - got), "| unexpected:", sorted(got - pairs_expected))
print("status:", collections.Counter(p["status"] for p in allp))
bad = [p for p in allp if p["status"] not in ("validated", "mixed", "hypothesized") or not (1 <= p["a"] <= 40 and 1 <= p["b"] <= 40)]
print("bad schema:", [(p["a"], p["b"], p["status"]) for p in bad])
# validated/mixed with zero studies?
print("validated/mixed with 0 studies:", [(p["a"], p["b"]) for p in allp if p["status"] != "hypothesized" and not p["studies"]])

dois = sorted({s["doi"] for p in allp for s in p["studies"] if s.get("doi")})
nodoi = [(p["a"], p["b"], s["title"]) for p in allp for s in p["studies"] if not s.get("doi")]
print("studies:", sum(len(p["studies"]) for p in allp), "| unique DOIs:", len(dois), "| no-DOI studies:", nodoi)
cache = {}
def cr(doi):
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="/():;<>")
    for a in range(5):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "mailto:verify@example.com"}), timeout=25))["message"]
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            time.sleep(2 * (a + 1))
        except Exception: time.sleep(2 * (a + 1))
    return "ERR"
norm = lambda s: re.sub(r"[^a-z0-9 ]", "", re.sub(r"<[^>]+>", "", s or "").lower())
for d in dois:
    cache[d] = cr(d); time.sleep(0.12)
problems = []
for p in allp:
    for s in p["studies"]:
        m = cache.get(s.get("doi"))
        if m in (None, "ERR"): problems.append((p["a"], p["b"], s["doi"], "unresolved" if m is None else "error")); continue
        ratio = difflib.SequenceMatcher(None, norm((m.get("title") or [""])[0]), norm(s["title"])).ratio()
        yrs = {dp[0][0] for k in ("issued", "published-print", "published-online") if (dp := (m.get(k) or {}).get("date-parts")) and dp[0] and dp[0][0]}
        fam = " ".join(norm(a.get("family", "")) for a in m.get("author", []))
        first = norm(re.split(r"[,&]", s["authors"])[0]).split()
        iss = []
        if ratio < 0.8: iss.append(f"title {ratio:.2f} crossref='{(m.get('title') or [''])[0][:70]}' vs '{s['title'][:70]}'")
        if yrs and not any(abs(s["year"] - y) <= 1 for y in yrs): iss.append(f"year {s['year']} vs {sorted(yrs)}")
        if fam and first and first[0] not in fam: iss.append(f"author {first} vs {fam[:60]}")
        if iss: problems.append((p["a"], p["b"], s["doi"], " | ".join(iss)))
print("\nPROBLEMS:", len(problems))
for x in problems: print(x)
json.dump(allp, open("connections_all.json", "w"), ensure_ascii=False, indent=1)
