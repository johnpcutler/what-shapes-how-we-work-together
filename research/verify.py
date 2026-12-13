import json, glob, re, time, urllib.request, urllib.parse, difflib, sys
files = ["individual","values","philosophies","structure_experience","moral","level_relationships","level_collective","level_situation","level_environment"]
dims = {}
for f in files:
    for d in json.load(open(f"{f}.json"))["dimensions"]:
        dims[d["n"]] = d
print("dimensions:", len(dims), "missing:", sorted(set(range(1,63))-set(dims)))
print("total study entries:", sum(len(d["studies"]) for d in dims.values()))
short = [n for n,d in dims.items() if len(d["studies"])<5]
print("dims <5:", short)
cache = {}
def norm(s): return re.sub(r"[^a-z0-9 ]","",re.sub(r"<[^>]+>","",s or "").lower())
def crossref(doi):
    if doi in cache: return cache[doi]
    url="https://api.crossref.org/works/"+urllib.parse.quote(doi,safe="/():;")
    for a in range(4):
        try:
            m=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"mailto:verify@example.com"}),timeout=25))["message"]
            cache[doi]=m; return m
        except urllib.error.HTTPError as e:
            if e.code==404: cache[doi]=None; return None
            time.sleep(2*(a+1))
        except Exception: time.sleep(2*(a+1))
    cache[doi]="ERR"; return "ERR"
problems=[]; nodoi=[]
dois=sorted({s["doi"] for d in dims.values() for s in d["studies"] if s.get("doi")})
print("unique DOIs:", len(dois))
for i,doi in enumerate(dois):
    crossref(doi); time.sleep(0.15)
for n,d in sorted(dims.items()):
    for s in d["studies"]:
        doi=s.get("doi")
        if not doi: nodoi.append((n,s["authors"],s["year"],s["title"],s.get("url"))); continue
        m=cache[doi]
        if m in (None,"ERR"): problems.append((n,doi,"unresolved" if m is None else "error")); continue
        ct=norm((m.get("title") or [""])[0]); st=norm(s["title"])
        ratio=difflib.SequenceMatcher(None,ct,st).ratio()
        yrs=set()
        for k in ("issued","published-print","published-online"):
            dp=(m.get(k) or {}).get("date-parts")
            if dp and dp[0] and dp[0][0]: yrs.add(dp[0][0])
        fam=[norm(a.get("family","")) for a in m.get("author",[])]
        first=norm(re.split(r"[,&]",s["authors"])[0])
        issues=[]
        if ratio<0.8: issues.append(f"title {ratio:.2f}: crossref='{(m.get('title') or [''])[0][:70]}'")
        if yrs and s["year"] not in yrs and not any(abs(s["year"]-y)<=1 for y in yrs): issues.append(f"year {s['year']} vs {sorted(yrs)}")
        if fam and first and first.split()[0] not in " ".join(fam) and first not in " ".join(fam): issues.append(f"author '{first}' vs {fam[:3]}")
        if issues: problems.append((n,doi," | ".join(issues)))
print("\nPROBLEMS:",len(problems))
for p in problems: print(p)
print("\nNO-DOI entries:",len(nodoi))
for x in nodoi: print(x)
