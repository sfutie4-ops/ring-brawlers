/* Eclipse Chess V12 · online play (window.ECON)
   Supabase Realtime lobby with presence, quick match, private rooms, challenges,
   synced moves and clocks, live chat + taunts, resign/draw/rematch, ELO ratings. */
(() => {
  "use strict";
  const CFG = window.ECLIPSE_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const MOCK = qs.has("mock");
  const KEY = "eclipse.online" + (MOCK && qs.get("pid") ? "." + qs.get("pid") : "");
  const G = () => window.ECGAME, kt = () => G().kt, UI = () => window.ECUI || { toast() {}, refresh() {} };
  const TAB = Math.random().toString(36).slice(2, 8);
  const clean = (s, n = 140) => String(s ?? "").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, n);
  const int = (v, lo, hi, d) => { v = Math.round(Number(v)); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
  const rid = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join(""); };
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
  const other = c => c === "w" ? "b" : "w";
  const colorName = c => c === "w" ? "White" : "Black";

  /* ---------- identity ---------- */
  function load() {
    let o = null;
    try { o = JSON.parse(localStorage.getItem(KEY)); } catch {}
    if (!o || !o.id || !o.secret) {
      let nm = "";
      try { nm = clean(JSON.parse(localStorage.getItem("eclipse.players"))?.w?.name, 16); } catch {}
      o = { id: uuid(), secret: rid(32), name: nm || "Player " + (100 + Math.floor(Math.random() * 900)), avatar: Math.floor(Math.random() * 12), rating: 1200, wins: 0, losses: 0, draws: 0 };
    }
    return o;
  }
  const me = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
  save();

  /* ---------- state ---------- */
  let sb = null, lobby = null, status = "offline", connecting = null, lastErr = "";
  const players = new Map();
  let seeking = null, engaged = null, outgoing = null, acceptedInvite = null, room = null, match = null, mch = null, timer = null;
  const listeners = new Set();
  const notify = () => { for (const f of listeners) try { f(); } catch (e) { console.error(e); } };
  const meta = () => ({ id: me.id, name: me.name, avatar: me.avatar, rating: me.rating, status: match?.live ? "play" : seeking ? "seek" : room ? "room" : "idle", tc: seeking?.minutes || 0 });

  /* ---------- transport ---------- */
  function loadLib() {
    if (window.supabase?.createClient) return Promise.resolve();
    return new Promise((ok, no) => { const s = document.createElement("script"); s.src = "supabase.js"; s.onload = ok; s.onerror = () => no(new Error("Could not load the online library")); document.head.append(s); });
  }
  async function connect() {
    if (sb && status === "online") return true;
    if (connecting) return connecting;
    connecting = (async () => {
      status = "connecting"; notify();
      try {
        if (MOCK) sb = mockClient();
        else {
          if (!CFG.supabaseUrl || !CFG.supabaseKey) throw new Error("Online play is not configured");
          await loadLib();
          sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, realtime: { params: { eventsPerSecond: 20 } } });
        }
        await register();
        await joinLobby();
        status = "online"; lastErr = "";
      } catch (e) { status = "error"; lastErr = e.message || String(e); console.warn("ECON", e); }
      connecting = null; notify();
      return status === "online";
    })();
    return connecting;
  }
  async function rpc(fn, args) {
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw new Error(error.message || "Server error");
    return data;
  }
  async function register() {
    const r = await rpc("chess_register", { p_id: me.id, p_secret: me.secret, p_name: me.name, p_avatar: me.avatar });
    if (r) Object.assign(me, { rating: r.rating, wins: r.wins, losses: r.losses, draws: r.draws, name: r.name, avatar: r.avatar });
    save();
  }
  function channel(name, onSub) {
    const ch = sb.channel(name, { config: { broadcast: { self: false }, presence: { key: me.id + ":" + TAB } } });
    ch._ok = false;
    ch._subscribe = () => ch.subscribe(st => { ch._ok = st === "SUBSCRIBED"; if (ch._ok) onSub?.(); else if (st === "CHANNEL_ERROR" || st === "TIMED_OUT") { lastErr = "Connection trouble"; notify(); } });
    return ch;
  }
  const send = (ch, event, payload) => ch?.send({ type: "broadcast", event, payload }).catch?.(() => {});
  const presence = ch => { const out = new Map(); for (const list of Object.values(ch.presenceState() || {})) for (const m of list) if (m && m.id) out.set(m.id, m); return out; };

  /* ---------- lobby ---------- */
  function joinLobby() {
    return new Promise(res => {
      lobby = channel("eclipse-lobby-v1", () => { lobby.track(meta()); res(); });
      lobby.on("presence", { event: "sync" }, () => {
        players.clear();
        for (const [id, m] of presence(lobby)) if (id !== me.id) players.set(id, { id, name: clean(m.name, 16) || "Player", avatar: int(m.avatar, 0, 11, 0), rating: int(m.rating, 100, 4000, 1200), status: m.status, tc: int(m.tc, 0, 60, 0) });
        evaluate(); notify();
      });
      for (const ev of ["propose", "accept", "cancel", "invite", "invite_reply", "start"]) lobby.on("broadcast", { event: ev }, ({ payload }) => payload && payload.to === me.id && onLobby(ev, payload));
      lobby._subscribe();
      setTimeout(res, 6000);
    });
  }
  const track = () => { if (lobby?._ok) lobby.track(meta()); notify(); };
  const card = () => ({ id: me.id, name: me.name, avatar: me.avatar, rating: me.rating });
  const opponentFrom = p => ({ id: p.id, name: clean(p.name, 16) || "Player", avatar: int(p.avatar, 0, 11, 0), rating: int(p.rating, 100, 4000, 1200) });

  function evaluate() {
    if (!seeking || engaged || match?.live) return;
    const ids = [me.id];
    for (const p of players.values()) if (p.status === "seek" && p.tc === seeking.minutes && !(seeking.skip[p.id] > Date.now())) ids.push(p.id);
    ids.sort();
    const i = ids.indexOf(me.id), partner = i % 2 ? ids[i - 1] : ids[i + 1];
    if (!partner || me.id > partner) return;
    const mid = rid(18), w = Math.random() < 0.5;
    engaged = { to: partner, mid, white: w ? me.id : partner, black: w ? partner : me.id, minutes: seeking.minutes, t: Date.now() };
    send(lobby, "propose", { to: partner, from: card(), mid, white: engaged.white, black: engaged.black, minutes: engaged.minutes });
    setTimeout(() => { if (engaged?.mid === mid && !match?.live) { seeking && (seeking.skip[partner] = Date.now() + 8000); engaged = null; evaluate(); } }, 5000);
  }
  function onLobby(ev, p) {
    const from = p.from ? opponentFrom(p.from) : null;
    if (!from) return;
    if (ev === "propose") {
      const fine = seeking && !engaged && !match?.live && int(p.minutes, 1, 60, 0) === seeking.minutes && (p.white === me.id || p.black === me.id);
      send(lobby, "accept", { to: from.id, from: card(), mid: p.mid, ok: !!fine });
      if (fine) { engaged = { to: from.id, mid: p.mid }; begin({ mid: p.mid, white: p.white, black: p.black, minutes: seeking.minutes, opp: from }); }
    } else if (ev === "accept") {
      if (engaged && engaged.mid === p.mid && !match?.live) {
        if (p.ok) begin({ mid: p.mid, white: engaged.white, black: engaged.black, minutes: engaged.minutes, opp: from });
        else { seeking && (seeking.skip[from.id] = Date.now() + 8000); engaged = null; evaluate(); }
      } else if (p.ok) send(lobby, "cancel", { to: from.id, mid: p.mid });
    } else if (ev === "cancel") {
      if (match && match.id === p.mid && match.live && !G().board().history().length) abort("Match cancelled · searching again", true);
    } else if (ev === "invite") {
      if (match?.live) return send(lobby, "invite_reply", { to: from.id, from: card(), iid: p.iid, ok: false, busy: true });
      const minutes = int(p.minutes, 1, 60, 10);
      UI().toast(`<b>${esc(from.name)}</b> (${from.rating}) challenges you · ${minutes} min`, {
        time: 30000, buttons: [["Accept", () => { acceptedInvite = { iid: p.iid, from: from.id, t: Date.now() }; send(lobby, "invite_reply", { to: from.id, from: card(), iid: p.iid, ok: true }); UI().toast("Accepted · starting…", { time: 4000 }); }],
          ["Decline", () => send(lobby, "invite_reply", { to: from.id, from: card(), iid: p.iid, ok: false })]], key: "inv" + p.iid
      });
      G().sound(620, 930, 0.22, 0.06);
    } else if (ev === "invite_reply") {
      if (!outgoing || outgoing.iid !== p.iid) return;
      const o = outgoing; outgoing = null; UI().toast(null, { key: "out" });
      if (!p.ok) { UI().toast(esc(from.name) + (p.busy ? " is in a match" : " declined"), { time: 3500 }); return notify(); }
      const mid = rid(18), w = Math.random() < 0.5, white = w ? me.id : from.id, black = w ? from.id : me.id;
      send(lobby, "start", { to: from.id, from: card(), iid: p.iid, mid, white, black, minutes: o.minutes });
      begin({ mid, white, black, minutes: o.minutes, opp: from });
    } else if (ev === "start") {
      if (acceptedInvite && acceptedInvite.iid === p.iid && Date.now() - acceptedInvite.t < 60000 && !match?.live) { acceptedInvite = null; begin({ mid: p.mid, white: p.white, black: p.black, minutes: int(p.minutes, 1, 60, 10), opp: from }); }
    }
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- rooms ---------- */
  const CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  async function openRoom(code, host, minutes) {
    if (!(await connect())) return;
    leaveRoom();
    room = { code, host, minutes, t: Date.now() };
    const ch = channel("eclipse-room-" + code, () => ch.track({ ...card(), host, minutes }));
    room.ch = ch;
    ch.on("presence", { event: "sync" }, () => {
      if (!room || room.ch !== ch) return;
      const ps = presence(ch);
      room.size = ps.size;
      if (host && !match?.live) {
        const guest = [...ps.values()].find(m => m.id !== me.id && !m.host);
        if (guest) {
          const mid = rid(18), w = Math.random() < 0.5, white = w ? me.id : guest.id, black = w ? guest.id : me.id;
          send(ch, "start", { to: guest.id, from: card(), mid, white, black, minutes });
          begin({ mid, white, black, minutes, opp: opponentFrom(guest) });
        }
      }
      if (!host && !match?.live) {
        const hostNow = [...ps.values()].some(m => m.host);
        if (room.hostHere && !hostNow) { UI().toast("Room " + code + " closed", { time: 3500 }); return leaveRoom(); }
        room.hostHere = hostNow;
      }
      notify();
    });
    ch.on("broadcast", { event: "start" }, ({ payload: p }) => { if (p?.to === me.id && !match?.live) begin({ mid: p.mid, white: p.white, black: p.black, minutes: int(p.minutes, 1, 60, 10), opp: opponentFrom(p.from || {}) }); });
    ch._subscribe();
    track();
    if (!host) setTimeout(() => { if (room?.ch === ch && !room.hostHere && !match?.live) { UI().toast("Room " + code + " is empty or closed", { time: 4500 }); leaveRoom(); } }, 9000);
  }
  function leaveRoom() { if (room?.ch) sb?.removeChannel(room.ch); room = null; track(); }

  /* ---------- match ---------- */
  function begin(p) {
    if (match?.live) return;
    const color = p.white === me.id ? "w" : "b";
    seeking = null; engaged = null; outgoing = null;
    if (room) leaveRoom();
    if (mch) { sb.removeChannel(mch); mch = null; }
    match = { id: p.mid, color, oc: other(color), opp: p.opp, minutes: p.minutes, white: p.white, black: p.black, live: true, over: false,
      out: new Map(), inq: new Map(), gone: 0, oppFlag: 0, flagSent: false, drawFrom: null, drawMine: false, rating: null, rematch: null, joined: false, t: Date.now(), lastSync: 0 };
    const m = match;
    mch = channel("eclipse-m-" + p.mid, () => { mch.track({ id: me.id }); send(mch, "hello", card()); });
    mch.on("presence", { event: "sync" }, () => {
      if (match !== m) return;
      const here = presence(mch).has(m.opp.id);
      if (!here && m.live && !m.gone) { m.gone = Date.now(); if (m.seen) { UI().toast("Opponent disconnected · waiting 60 s", { time: 5000, key: "gone" }); G().refresh(); } }
      if (here) { if (m.gone && m.seen) { UI().toast("Opponent is back", { time: 2500, key: "gone" }); m.gone = 0; G().refresh(); } m.gone = 0; m.seen = true; }
    });
    for (const ev of ["mv", "ack", "chat", "resign", "draw", "end", "sync_req", "sync", "rematch", "hello", "bye"]) mch.on("broadcast", { event: ev }, ({ payload }) => match === m && onMatch(ev, payload || {}));
    mch._subscribe();
    rpc("chess_join_match", { p_match: p.mid, p_player: me.id, p_secret: me.secret, p_white: p.white, p_black: p.black, p_minutes: p.minutes }).then(() => { m.joined = true; }).catch(e => console.warn("join", e));
    window.ECFX?.setFlip(color === "b");
    UI().enterGame?.();
    kt().online(p.minutes);
    kt().match.bank()?.start();
    G().render();
    track();
    clearInterval(timer); timer = setInterval(pulse, 250);
    UI().toast(`You play <b>${colorName(color)}</b> vs <b>${esc(m.opp.name)}</b> (${m.opp.rating}) · ${p.minutes} min`, { time: 4200, key: "start" });
    G().sound(392, 784, 0.35, 0.07);
  }
  function abort(msg, reseek) {
    if (!match) return;
    const m = match; m.live = false; m.over = true;
    if (mch) { send(mch, "bye", {}); sb.removeChannel(mch); mch = null; }
    clearInterval(timer);
    match = null; window.ECFX?.setFlip(false);
    UI().toast(msg, { time: 4000 });
    kt().setMode("cpu");
    if (reseek && m.minutes) { seeking = { minutes: m.minutes, skip: { [m.opp.id]: Date.now() + 15000 } }; UI().home?.("online"); }
    track(); evaluate();
  }
  const hist = () => G().board().history().length;
  function onMatch(ev, p) {
    const m = match;
    if (ev === "hello") { if (p.id === m.opp.id) { Object.assign(m.opp, opponentFrom(p)); if (kt().mode() === "online") G().refresh(); } return; }
    if (ev === "mv") {
      const n = int(p.n, 0, 5000, -1);
      send(mch, "ack", { n });
      if (n >= hist() && typeof p.lan === "string" && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(p.lan)) m.inq.set(n, { lan: p.lan, left: int(p.left, 0, 36e5, 0) });
      return pump();
    }
    if (ev === "ack") { m.out.delete(int(p.n, 0, 5000, -1)); return; }
    if (ev === "chat") {
      if (kt().mode() !== "online") return;
      const text = clean(p.text), quip = int(p.quip, -1, 7, -1), taunt = int(p.taunt, -1, 15, -1);
      if (!text) return;
      kt().match.incoming(m.oc, text, quip >= 0 || taunt >= 0, taunt);
      return;
    }
    if (ev === "resign") return m.live && kt().match.finish(m.color, "Opponent resigned");
    if (ev === "end") {
      const w = ["w", "b", "d"].includes(p.winner) ? p.winner : null;
      if (m.live && w) { m.pendingEnd = { w, reason: clean(p.reason, 40) || "Game over", t: Date.now() }; settle(); }
      return;
    }
    if (ev === "draw") {
      if (!m.live) return;
      if (p.type === "offer") {
        if (m.drawMine) return finishDraw();
        m.drawFrom = Date.now();
        UI().toast(`<b>${esc(m.opp.name)}</b> offers a draw`, { time: 15000, key: "draw", buttons: [["Accept", () => { if (match === m && m.live) { send(mch, "draw", { type: "accept" }); finishDraw(); } }], ["Decline", () => { m.drawFrom = null; send(mch, "draw", { type: "decline" }); }]] });
      } else if (p.type === "accept" && m.drawMine) finishDraw();
      else if (p.type === "decline") { m.drawMine = false; UI().toast("Draw declined", { time: 2500, key: "draw" }); G().refresh(); }
      return;
    }
    if (ev === "sync_req") return send(mch, "sync", { moves: G().board().history({ verbose: true }).map(x => x.lan), left: kt().match.bank()?.left });
    if (ev === "sync") {
      const theirs = Array.isArray(p.moves) ? p.moves.slice(0, 5000) : [], mine = G().board().history({ verbose: true }).map(x => x.lan);
      if (theirs.length <= mine.length || mine.some((x, i) => theirs[i] !== x)) return;
      for (let i = mine.length; i < theirs.length; i++) if (i % 2 === (m.color === "w" ? 1 : 0)) m.inq.set(i, { lan: String(theirs[i]), left: int(p.left?.[m.oc], 0, 36e5, 0) });
      return pump();
    }
    if (ev === "rematch") {
      if (m.live) return;
      if (p.type === "offer") {
        if (m.rematch === "mine") { if (me.id < m.opp.id) acceptRematch(); return; }
        m.rematch = "theirs";
        UI().toast(`<b>${esc(m.opp.name)}</b> wants a rematch`, { time: 20000, key: "re", buttons: [["Play", () => acceptRematch()], ["No thanks", () => { send(mch, "rematch", { type: "decline" }); m.rematch = null; }]] });
      } else if (p.type === "go" && m.rematch === "mine") startRematch(p);
      else if (p.type === "decline") { m.rematch = null; UI().toast("Rematch declined", { time: 3000, key: "re" }); }
      return;
    }
    if (ev === "bye") { if (!m.live) UI().toast(esc(m.opp.name) + " left the table", { time: 3000, key: "bye" }); }
  }
  function finishDraw() { if (match?.live) kt().match.finish("d", "Draw agreed"); }
  function acceptRematch() {
    const m = match;
    if (!m || m.live) return;
    const mid = rid(18), white = m.black, black = m.white;
    send(mch, "rematch", { type: "go", mid, white, black, minutes: m.minutes });
    const opp = m.opp; match = null; begin({ mid, white, black, minutes: m.minutes, opp });
  }
  function startRematch(p) {
    const m = match;
    if (!m || m.live) return;
    const opp = m.opp; match = null;
    begin({ mid: String(p.mid), white: p.white, black: p.black, minutes: int(p.minutes, 1, 60, m.minutes), opp });
  }
  function pump() {
    const m = match;
    if (!m || !m.live || kt().mode() !== "online") return;
    if (G().busy()) return;
    const n = hist(), q = m.inq.get(n);
    for (const k of m.inq.keys()) if (k < n) m.inq.delete(k);
    if (q) {
      m.inq.delete(n);
      const bank = kt().match.bank();
      if (bank) { if (bank.flag === m.oc) { bank.flag = null; bank.ended = false; } bank.left[m.oc] = q.left; }
      m.oppFlag = 0; m.drawMine = false;
      kt().remote(q.lan);
      if (document.hidden) setTimeout(() => G().busy() && G().skip(), 0);
    } else if (m.inq.size && Date.now() - m.lastSync > 3000) { m.lastSync = Date.now(); send(mch, "sync_req", { n }); }
  }
  function pulse() {
    const m = match;
    if (!m) return clearInterval(timer);
    pump(); settle();
    const t = Date.now();
    for (const [n, o] of m.out) if (t - o.t > 2500) { if (++o.tries > 14) m.out.delete(n); else { o.t = t; send(mch, "mv", o.msg); } }
    if (m.live && m.gone && t - m.gone > 60000 && m.seen) kt().match.finish(m.color, "Opponent left");
    if (m.live && m.gone && !m.seen && t - m.t > 45000) abort("Opponent never connected");
  }
  function settle() {
    const m = match, e = m?.pendingEnd;
    if (!e || !m.live) return;
    if ((m.inq.size || G().busy()) && Date.now() - e.t < 6000) return;
    m.pendingEnd = null; kt().match.finish(e.w, e.reason);
  }
  async function report(w, reason) {
    const m = match;
    m.plies = hist();
    try {
      for (let i = 0; i < 20 && !m.joined; i++) await new Promise(r => setTimeout(r, 300));
      const r = await rpc("chess_finish_match", { p_match: m.id, p_player: me.id, p_secret: me.secret, p_result: w, p_reason: reason, p_moves: hist() });
      const wh = m.color === "w";
      m.rating = { delta: wh ? r.white_delta : r.black_delta, now: wh ? r.white_rating : r.black_rating, opp: wh ? r.black_rating : r.white_rating };
      me.rating = m.rating.now; m.opp.rating = m.rating.opp;
      await register().catch(() => {});
    } catch (e) { m.rating = { error: true }; console.warn("report", e); }
    save(); paintRating(m); track();
  }
  let ratingEl = null;
  function paintRating(m = match) {
    if (!ratingEl || !m || ratingEl._m !== m) return;
    const r = m.rating;
    ratingEl.className = "ratingLine" + (r && !r.error ? r.delta > 0 ? " up" : r.delta < 0 ? " down" : "" : "");
    const tot = ratingEl.parentElement?.querySelector(".scoregrid.totals");
    if (tot) tot.innerHTML = `<b>${me.wins}</b><b>${me.draws}</b><b>${me.losses}</b><span>Wins</span><span>Draws</span><span>Losses</span>`;
    ratingEl.textContent = !r ? "Updating rating…" : r.error ? "Rating could not be saved" : m.plies < 2 ? "Unrated · game too short" : r.delta === 0 ? "Rating " + r.now + " (no change)" : `Rating ${r.now - r.delta} → ${r.now}  (${r.delta > 0 ? "+" : ""}${r.delta})`;
  }
  function kingSq(c) { for (const row of G().board().board()) for (const p of row) if (p && p.type === "k" && p.color === c) return p.square; return null; }

  /* ---------- API used by the game ---------- */
  window.ECON = {
    me: () => match?.color || "w",
    opp: () => match?.live ? match.oc : "x",
    active: () => !!match?.live,
    keepChat: () => { try { return kt().mode() === "online"; } catch { return false; } },
    played(i) {
      const m = match;
      if (!m || !m.live || kt().mode() !== "online" || i.color !== m.color) return;
      const n = hist(), bank = kt().match.bank();
      const msg = { n, lan: i.lan, left: bank ? Math.round(bank.left[m.color]) : 0 };
      m.out.set(n, { msg, t: Date.now(), tries: 0 });
      m.drawFrom = null; UI().toast(null, { key: "draw" });
      send(mch, "mv", msg);
    },
    chat(text, quip, taunt) { if (match && mch) send(mch, "chat", { text: clean(text), quip, taunt }); },
    desync() { if (match?.live) { match.lastSync = Date.now(); send(mch, "sync_req", { n: hist() }); } },
    flagOk(c) {
      const m = match;
      if (!m || !m.live) return true;
      if (c === m.color) return true;
      m.oppFlag ||= Date.now();
      return Date.now() - m.oppFlag > 2500;
    },
    ended(w, reason) {
      const m = match;
      if (!m || m.over) return;
      m.over = true; m.live = false; m.result = { w, reason };
      send(mch, "end", { winner: w, reason });
      UI().toast(null, { key: "draw" }); UI().toast(null, { key: "gone" });
      report(w, reason);
      if (w === m.color && !/Checkmate/.test(reason)) setTimeout(() => window.ECFX?.celebrate(kingSq(m.color)), 200);
      track();
    },
    tag(c) {
      const m = match;
      if (!m) return colorName(c);
      return (c === m.color ? "You" : "\u2605 " + int(m.opp.rating, 100, 4000, 1200)) + " \xB7 " + colorName(c) + (c === m.oc && m.gone ? " \xB7 offline" : "");
    },
    seat(c) {
      const m = match;
      if (m && c === m.oc) return { name: m.opp.name, icon: m.opp.avatar };
      return { name: me.name, icon: me.avatar };
    },
    badge(c) {
      const m = match;
      if (!m || c === m.color) return UI().profile?.();
      UI().toast(`<b>${esc(m.opp.name)}</b> · rating ${m.opp.rating}`, { time: 2500 });
    },
    buttons() {
      const live = !!match?.live, $ = s => document.querySelector(s);
      if (match) setTimeout(() => window.ECFX?.setFlip(match?.color === "b"), 0);
      $("#undo").textContent = "\u2691 Resign"; $("#undo").disabled = !live;
      $("#demo").textContent = match?.drawMine ? "\xBD Offered" : "\xBD Draw"; $("#demo").disabled = !live || !!match?.drawMine;
      $("#reset").textContent = live ? "Leave" : "Next \u203A";
      setTimeout(pump, 0);
    },
    resign() {
      if (!match?.live) return;
      G().menu("Resign this game?", [["\u2691  Resign", () => { const m = match; if (m?.live) { send(mch, "resign", {}); kt().match.finish(m.oc, "Resignation"); } }], ["Keep playing"]]);
    },
    draw() {
      const m = match;
      if (!m?.live) return;
      if (m.drawFrom) { send(mch, "draw", { type: "accept" }); return finishDraw(); }
      m.drawMine = true; send(mch, "draw", { type: "offer" });
      UI().toast("Draw offered", { time: 2500, key: "draw" });
      window.ECON.buttons();
    },
    menu() {
      const m = match;
      if (m?.live) return window.ECON.leave(() => UI().home?.("online"));
      G().menu("What next?", [["\u21BB  Rematch", () => window.ECON.rematch()], ["\u{1F310}  Find a new opponent", () => { UI().home?.("online"); }], ["\u2302  Main menu", () => UI().home?.()], ["Close"]]);
    },
    leave(cb) {
      G().menu("Leave this match?", [["Leave & resign", () => { const m = match; if (m?.live) { send(mch, "resign", {}); kt().match.finish(m.oc, "Resignation"); } cb?.(); }], ["Stay"]]);
    },
    endButtons() {
      if (match?.live) return [["Back to game"], ["Close"]];
      return [["\u21BB  Rematch", () => window.ECON.rematch()], ["\u{1F310}  New opponent", () => UI().home?.("online")], ["\u2302  Main menu", () => UI().home?.()], ["Review board"]];
    },
    decorate(section) {
      if (!match) return;
      ratingEl = document.createElement("p"); ratingEl._m = match; section.prepend(ratingEl);
      const vs = document.createElement("p"); vs.className = "vsLine"; vs.textContent = me.name + " vs " + match.opp.name; section.prepend(vs);
      paintRating();
    },
    rematch() {
      const m = match;
      if (!m || m.live) return UI().home?.("online");
      if (m.rematch === "theirs") return acceptRematch();
      m.rematch = "mine"; send(mch, "rematch", { type: "offer" });
      UI().toast("Rematch offered · waiting…", { time: 15000, key: "re" });
    },

    /* ---------- API used by the menu ---------- */
    connect,
    state: () => ({ status, error: lastErr, me: { ...me }, players: [...players.values()].sort((a, b) => b.rating - a.rating), seeking: seeking && { minutes: seeking.minutes }, room: room && { code: room.code, host: room.host, size: room.size || 0, minutes: room.minutes }, outgoing: outgoing && { ...outgoing }, match: match && { live: match.live, color: match.color, opp: { ...match.opp }, minutes: match.minutes, result: match.result || null } }),
    on(f) { listeners.add(f); return () => listeners.delete(f); },
    async quick(minutes) {
      if (!(await connect())) return;
      leaveRoom();
      seeking = { minutes: int(minutes, 1, 60, 5), skip: {}, t: Date.now() };
      track(); evaluate();
    },
    cancelSeek() { seeking = null; engaged = null; track(); },
    async challenge(id, minutes) {
      if (!(await connect())) return;
      const p = players.get(id);
      if (!p) return;
      outgoing = { iid: rid(10), to: id, minutes: int(minutes, 1, 60, 10), name: p.name };
      send(lobby, "invite", { to: id, from: card(), iid: outgoing.iid, minutes: outgoing.minutes });
      const iid = outgoing.iid;
      UI().toast(`Challenge sent to <b>${esc(p.name)}</b>…`, { time: 30000, key: "out", buttons: [["Cancel", () => { if (outgoing?.iid === iid) { outgoing = null; notify(); } }]] });
      setTimeout(() => { if (outgoing?.iid === iid) { outgoing = null; UI().toast(esc(p.name) + " didn't answer", { time: 3000, key: "out" }); notify(); } }, 30000);
      notify();
    },
    createRoom(minutes) { let c = ""; const a = new Uint8Array(4); crypto.getRandomValues(a); for (const b of a) c += CODE[b % CODE.length]; return openRoom(c, true, int(minutes, 1, 60, 10)).then(() => c); },
    joinRoom(code) { code = String(code || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4); if (code.length === 4) return openRoom(code, false, 0); },
    leaveRoom,
    inviteLink: () => room ? location.origin + location.pathname + "?room=" + room.code : "",
    async setProfile(name, avatar) {
      me.name = clean(name, 16) || me.name; me.avatar = int(avatar, 0, 11, me.avatar); save();
      if (sb && status === "online") { try { await register(); } catch {} track(); }
      notify(); G()?.render?.();
    },
    profile: () => ({ ...me }),
    async leaderboard() {
      if (!(await connect())) throw new Error(lastErr || "Offline");
      const played = "wins.gt.0,losses.gt.0,draws.gt.0";
      const { data, error } = await sb.from("chess_players").select("id,name,avatar,rating,wins,losses,draws").or(played).order("rating", { ascending: false }).limit(50);
      if (error) throw new Error(error.message);
      let rank = null;
      if (me.wins + me.losses + me.draws > 0) {
        const r = await sb.from("chess_players").select("id", { count: "exact", head: true }).or(played).gt("rating", me.rating);
        if (!r.error) rank = (r.count || 0) + 1;
      }
      return { top: data || [], rank, me: { ...me } };
    },
    mock: MOCK
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden && match?.live && G().busy() && G().board().turn() === match.oc) G().skip(); });
  addEventListener("pagehide", () => { if (match?.live && mch) send(mch, "bye", {}); });

  /* ---------- local test transport (?mock=1&pid=A) ---------- */
  function mockClient() {
    const bc = new BroadcastChannel("eclipse-mock"), chans = new Map(), dbKey = "eclipse.mock.db";
    const db = () => { try { return JSON.parse(localStorage.getItem(dbKey)) || { p: {}, m: {} }; } catch { return { p: {}, m: {} }; } };
    const put = d => localStorage.setItem(dbKey, JSON.stringify(d));
    bc.onmessage = ({ data: d }) => {
      const ch = chans.get(d.ch);
      if (!ch) return;
      if (d.type === "bc") (ch.h["b:" + d.event] || []).forEach(f => f({ payload: d.payload }));
      else if (d.type === "pres") { d.meta ? ch.view.set(d.key, d.meta) : ch.view.delete(d.key); ch.sync(); }
      else if (d.type === "preq" && ch.mine) bc.postMessage({ type: "pres", ch: d.ch, key: ch.key, meta: ch.mine });
    };
    addEventListener("pagehide", () => { for (const ch of chans.values()) ch.mine && bc.postMessage({ type: "pres", ch: ch.name, key: ch.key, meta: null }); });
    const q = (rows) => { const b = { _r: rows, _head: false, select(_, o) { if (o?.head) b._head = true; return b; }, or() { b._r = b._r.filter(r => r.wins + r.losses + r.draws > 0); return b; }, gt(c, v) { b._r = b._r.filter(r => r[c] > v); return b; }, order(c) { b._r = b._r.slice().sort((x, y) => y[c] - x[c]); return b; }, limit(n) { b._r = b._r.slice(0, n); return b; }, then(ok) { return Promise.resolve(ok(b._head ? { count: b._r.length, error: null } : { data: b._r, error: null })); } }; return b; };
    return {
      channel(name, opts) {
        const ch = { name, key: opts.config.presence.key, view: new Map(), h: {}, mine: null,
          on(type, f, cb) { (ch.h[type === "presence" ? "p" : "b:" + f.event] ||= []).push(cb); return ch; },
          sync() { (ch.h.p || []).forEach(f => f()); },
          subscribe(cb) { chans.set(name, ch); setTimeout(() => { cb("SUBSCRIBED"); bc.postMessage({ type: "preq", ch: name }); }, 30); return ch; },
          track(m) { ch.mine = m; ch.view.set(ch.key, m); bc.postMessage({ type: "pres", ch: name, key: ch.key, meta: m }); ch.sync(); return Promise.resolve("ok"); },
          send(m) { bc.postMessage({ type: "bc", ch: name, event: m.event, payload: m.payload }); return Promise.resolve("ok"); },
          presenceState() { const o = {}; for (const [k, v] of ch.view) o[k] = [v]; return o; } };
        return ch;
      },
      removeChannel(ch) { if (ch.mine) bc.postMessage({ type: "pres", ch: ch.name, key: ch.key, meta: null }); chans.delete(ch.name); },
      async rpc(fn, a) {
        const d = db();
        if (fn === "chess_register") { const p = d.p[a.p_id] ||= { id: a.p_id, rating: 1200, wins: 0, losses: 0, draws: 0 }; p.name = a.p_name; p.avatar = a.p_avatar; put(d); return { data: p, error: null }; }
        if (fn === "chess_join_match") { d.m[a.p_match] ||= { w: a.p_white, b: a.p_black }; put(d); return { data: { ok: true }, error: null }; }
        if (fn === "chess_finish_match") {
          const m = d.m[a.p_match], W = d.p[m.w], B = d.p[m.b];
          if (!m.r) { const e = 1 / (1 + 10 ** ((B.rating - W.rating) / 400)), s = a.p_result === "w" ? 1 : a.p_result === "b" ? 0 : 0.5; m.dw = Math.round(40 * (s - e)); m.db = -m.dw; m.r = a.p_result; W.rating += m.dw; B.rating += m.db; W[s === 1 ? "wins" : s === 0 ? "losses" : "draws"]++; B[s === 0 ? "wins" : s === 1 ? "losses" : "draws"]++; put(d); }
          return { data: { result: m.r, white_delta: m.dw, black_delta: m.db, white_rating: W.rating, black_rating: B.rating }, error: null };
        }
        return { data: null, error: { message: "unknown" } };
      },
      from() { return q(Object.values(db().p)); }
    };
  }
})();
