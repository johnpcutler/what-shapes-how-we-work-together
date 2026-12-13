// Interplay diagram: the five areas as a ring where every area feeds every other (not a stack of levels).
// Reads GROUPS (groups.js) to get each area's color and factor count.
const Interplay = (() => {
  const SHORT = {
    "The individuals": "Individuals",
    "The relationships": "Relationships",
    "The collective": "Collective",
    "The situation": "Situation",
    "The wider environment": "Environment"
  };

  function areas(groups) {
    const out = [];
    groups.forEach(g => {
      let a = out.find(x => x.level === g.level);
      if (!a) { a = { level: g.level, label: SHORT[g.level] || g.level, color: g.color, count: 0 }; out.push(a); }
      a.count += g.items.length;
    });
    return out;
  }

  function svg(groups) {
    const A = areas(groups);
    const W = 530, H = 300, cx = 262, cy = 160, rx = 125, ry = 100, r = 30, pad = 4;
    const pts = A.map((_, k) => {
      const th = (2 * Math.PI * k) / A.length;
      return { x: cx + rx * Math.sin(th), y: cy - ry * Math.cos(th) };
    });
    let defs = '<marker id="ip-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5 z" fill="#64748b"/></marker>';
    let edges = "";
    for (let i = 0; i < A.length; i++) {
      for (let j = i + 1; j < A.length; j++) {
        const dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
        const x1 = pts[i].x + ux * (r + pad), y1 = pts[i].y + uy * (r + pad);
        const x2 = pts[j].x - ux * (r + pad), y2 = pts[j].y - uy * (r + pad);
        const id = "ip-g" + i + "-" + j;
        defs += '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"><stop offset="0" stop-color="' + A[i].color + '"/><stop offset="1" stop-color="' + A[j].color + '"/></linearGradient>';
        edges += '<line class="ip-edge" data-a="' + i + '" data-b="' + j + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="url(#' + id + ')" marker-start="url(#ip-arrow)" marker-end="url(#ip-arrow)"/>';
      }
    }
    let nodes = "";
    A.forEach((a, k) => {
      const p = pts[k];
      let lx = p.x, ly = p.y + r + 16, anchor = "middle";
      if (k === 0) { ly = p.y - r - 9; }
      else if (p.x > cx + 40) { lx = p.x + r + 9; ly = p.y + 4; anchor = "start"; }
      else if (p.x < cx - 40) { lx = p.x - r - 9; ly = p.y + 4; anchor = "end"; }
      nodes += '<g class="ip-node" data-i="' + k + '" tabindex="0">' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + r + '" fill="' + a.color + '"/>' +
        '<text class="ip-count" x="' + p.x.toFixed(1) + '" y="' + (p.y + 5).toFixed(1) + '" text-anchor="middle">' + a.count + '</text>' +
        '<text class="ip-label" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">' + a.label + '</text></g>';
    });
    const style = '<style>' +
      '.ip-edge{stroke-width:2.4;fill:none;opacity:.7;transition:opacity .15s,stroke-width .15s}' +
      '.ip-count{font:700 14px Inter,system-ui,sans-serif;fill:#fff;pointer-events:none}' +
      '.ip-label{font:700 15px Inter,system-ui,sans-serif;fill:#0f172a;pointer-events:none}' +
      '.ip-node{cursor:default;outline:none}.ip-node circle{transition:transform .15s;transform-box:fill-box;transform-origin:center}' +
      '.ip-node:hover circle,.ip-node:focus circle{transform:scale(1.12)}' +
      'svg.ip-dim .ip-edge{opacity:.12}svg.ip-dim .ip-edge.on{opacity:.95;stroke-width:3}' +
      '</style>';
    const label = "Diagram: the five areas (" + A.map(a => a.label).join(", ") + ") each connected to every other by two-way arrows, showing they influence one another rather than stacking as levels.";
    return '<svg class="ip-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + style + '<defs>' + defs + '</defs>' + edges + nodes + '</svg>';
  }

  // Hover or focus an area to light up its connections.
  function wire(root) {
    const s = root.querySelector("svg.ip-svg");
    if (!s || s.dataset.wired) return;
    s.dataset.wired = "1";
    const on = i => {
      s.classList.add("ip-dim");
      s.querySelectorAll(".ip-edge").forEach(e => e.classList.toggle("on", e.dataset.a === i || e.dataset.b === i));
    };
    const off = () => { s.classList.remove("ip-dim"); s.querySelectorAll(".ip-edge.on").forEach(e => e.classList.remove("on")); };
    s.querySelectorAll(".ip-node").forEach(n => {
      n.addEventListener("mouseenter", () => on(n.dataset.i));
      n.addEventListener("mouseleave", off);
      n.addEventListener("focus", () => on(n.dataset.i));
      n.addEventListener("blur", off);
    });
  }

  return { svg, wire };
})();
