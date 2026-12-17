/* Eclipse Chess · game review (window.ECAN): accuracy, best moves, inaccuracies, mistakes, blunders.
   Quick built-in engine: material + piece-square evaluation with a short search on every position. */
(() => {
  "use strict";
  const V = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const PST = {
    p: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    n: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    b: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    r: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    q: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    k: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]
  };
  const MATE = 100000;
  function evaluate(c) { // from the side to move
    let s = 0, r = 0;
    for (const row of c.board()) { let f = 0; for (const p of row) { if (p) { const i = p.color === "w" ? r * 8 + f : (7 - r) * 8 + f; s += (p.color === "w" ? 1 : -1) * (V[p.type] + PST[p.type][i]); } f++; } r++; }
    return c.turn() === "w" ? s : -s;
  }
  function quiesce(c, a, b, d) {
    const st = evaluate(c);
    if (st >= b) return b;
    if (st > a) a = st;
    if (d <= 0) return a;
    for (const m of c.moves({ verbose: true }).filter(x => x.captured).sort((x, y) => V[y.captured] - V[x.captured])) {
      c.move(m); const sc = -quiesce(c, -b, -a, d - 1); c.undo();
      if (sc >= b) return b; if (sc > a) a = sc;
    }
    return a;
  }
  function search(c, depth, a, b) {
    if (depth === 0) return quiesce(c, a, b, 2);
    const ms = c.moves({ verbose: true }); if (!ms.length) return c.inCheck() ? -MATE : 0;
    ms.sort((x, y) => (y.captured ? V[y.captured] : 0) - (x.captured ? V[x.captured] : 0));
    let best = -Infinity;
    for (const m of ms) {
      c.move(m); const sc = -search(c, depth - 1, -b, -a); c.undo();
      if (sc > best) best = sc; if (sc > a) a = sc; if (a >= b) break;
    }
    return best;
  }
  function root(c) { // best score + best move for the side to move
    let best = -Infinity, bm = null, a = -Infinity;
    const all = c.moves({ verbose: true });
    if (!all.length) return { cp: c.inCheck() ? -MATE : 0, best: null };
    for (const m of all) {
      c.move(m); const sc = c.isCheckmate() ? MATE : -search(c, 0, -Infinity, -a); c.undo();
      if (sc > best) { best = sc; bm = m.san; } if (sc > a) a = sc;
    }
    return { cp: best, best: bm };
  }
  const win = cp => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
  const CLS = [["best", "Best", "\u2605", 2], ["good", "Good", "\u2713", 5], ["inacc", "Inaccuracy", "?!", 10], ["mistake", "Mistake", "?", 20], ["blunder", "Blunder", "??", 101]];

  const memo = { key: "", out: [], prev: null };
  async function analyse(onProgress) {
    const game = window.ECGAME.board(), Chess = game.constructor, hist = game.history({ verbose: true });
    const key = (hist[0]?.before || "") + hist.map(h => h.san).join(" ");
    if (!memo.key || !key.startsWith(memo.key)) { memo.key = ""; memo.out = []; memo.prev = null; }
    const c = new Chess(hist.length ? hist[0].before : game.fen()), out = memo.out.slice();
    for (let i = 0; i < out.length; i++) c.move(hist[i].san);
    let prev = memo.prev || root(c), lastYield = performance.now();
    for (let i = out.length; i < hist.length; i++) {
      const mv = hist[i], before = prev;
      c.move(mv.san);
      prev = root(c);
      const after = -prev.cp, wb = win(before.cp), wa = win(after), drop = Math.max(0, wb - wa);
      const acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * drop) - 3.1669));
      let cls = mv.san === before.best ? CLS[0] : CLS.find(k => drop <= k[3]); if (i < 10 && cls[0] === "inacc") cls = CLS[1]; // opening moves: don't nitpick book-style choices
      out.push({ ply: i, san: mv.san, color: mv.color, acc, cls: cls[0], label: cls[1], icon: cls[2], best: before.best, drop });
      if (performance.now() - lastYield > 40) { onProgress((i + 1) / hist.length); await new Promise(r => setTimeout(r, 0)); lastYield = performance.now(); }
    }
    memo.key = key; memo.out = out.slice(); memo.prev = prev;
    return out;
  }

  let el = null, busy = false;
  function names() {
    try { const st = window.ECON?.state?.(), m = window.ECGAME.kt.mode();
      if (m === "online" && st?.match) return st.match.color === "w" ? ["You", st.match.opp.name] : [st.match.opp.name, "You"];
      if (m === "cpu") return ["You", "CPU"]; } catch {}
    return ["White", "Black"];
  }
  function close() { el?.classList.remove("on"); }
  async function review() {
    if (busy) return;
    const n = window.ECGAME.board().history().length;
    if (!el) { el = document.createElement("div"); el.id = "review"; document.body.append(el); el.onclick = e => { if (e.target === el || e.target.closest(".rvClose")) close(); }; }
    el.classList.add("on");
    if (n < 2) { el.innerHTML = `<div class="rvCard"><button class="rvClose" aria-label="Close">\u2715</button><h2>Game review</h2><p class="note">Play a few moves first, then review your game.</p></div>`; return; }
    el.innerHTML = `<div class="rvCard"><button class="rvClose" aria-label="Close">\u2715</button><h2>Game review</h2><p class="note">Analysing ${n} moves…</p><div class="rvBar"><i></i></div></div>`;
    busy = true;
    let res;
    try { res = await analyse(p => { const i = el.querySelector(".rvBar i"); if (i) i.style.width = Math.round(p * 100) + "%"; }); } finally { busy = false; }
    const [wn, bn] = names(), side = c => res.filter(x => x.color === c), accOf = c => { const s = side(c); return s.length ? Math.round(s.reduce((a, x) => a + x.acc, 0) / s.length) : 0; };
    const cnt = (c, k) => side(c).filter(x => x.cls === k).length;
    const ring = (v, name) => `<div class="rvAcc"><div class="rvRing" style="--v:${v}"><b>${v}</b><small>%</small></div><span>${esc(name)}</span></div>`;
    const key = res.filter(x => x.cls === "blunder" || x.cls === "mistake" || x.cls === "inacc").sort((a, b) => b.drop - a.drop).slice(0, 6).sort((a, b) => a.ply - b.ply);
    el.innerHTML = `<div class="rvCard"><button class="rvClose" aria-label="Close">\u2715</button><h2>Game review</h2>
      <div class="rvTop">${ring(accOf("w"), wn)}<div class="rvVs">Accuracy</div>${ring(accOf("b"), bn)}</div>
      <div class="rvTable">${CLS.map(k => `<div class="rvRow ${k[0]}"><b>${cnt("w", k[0])}</b><span><i>${k[2]}</i>${k[1]}</span><b>${cnt("b", k[0])}</b></div>`).join("")}</div>
      <h3>Key moments</h3><div class="rvList">${key.length ? key.map(x => `<div class="rvMv ${x.cls}"><i>${x.icon}</i><span><b>${Math.floor(x.ply / 2) + 1}${x.color === "w" ? "." : "…"} ${esc(x.san)}</b> ${x.label}${x.best ? ` · best was <b>${esc(x.best)}</b>` : ""}</span></div>`).join("") : `<p class="note">Clean game — no mistakes found.</p>`}</div>
      <p class="note">Quick analysis by the built-in engine.</p></div>`;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.ECAN = { review, close };
  const b = document.createElement("button"); b.id = "reviewBtn"; b.type = "button"; b.textContent = "\u{1F4CA} Review"; b.onclick = review;
  document.querySelector("#tools")?.append(b);
})();
