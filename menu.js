/* Eclipse Chess V12 · main menu, online lobby, rankings, settings (window.ECUI) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const G = () => window.ECGAME, kt = () => G().kt, FX = () => window.ECFX, ON = () => window.ECON;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const face = i => `<i class="portrait" style="background-position:${i % 4 * 100 / 3}% ${Math.floor(i / 4) * 50}%"></i>`;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem("eclipse." + k)) ?? d; } catch { return d; } };
  const put = (k, v) => { try { localStorage.setItem("eclipse." + k, JSON.stringify(v)); } catch {} };
  const AV = ["Lion", "Dragon", "Fox", "Owl", "Panther", "Wolf", "Rabbit", "Panda", "Bear", "Serpent", "Pirate cat", "Frog"];
  const LV = [["Beginner", "Random legal moves"], ["Easy", "Grabs captures, makes mistakes"], ["Medium", "Considers your reply"], ["Hard", "Plans combinations and trades"], ["Expert", "Searches deeper, follows exchanges"]];
  const MODE = { cpu: "vs CPU", local: "2 players", solve: "Solve It", rush: "Puzzle Rush", online: "Online" };
  const chips = (list, cur, attr, fmt = v => v) => list.map(v => `<button class="chip" data-${attr}="${v}" aria-pressed="${v === cur}">${fmt(v)}</button>`).join("");

  /* ---------- DOM ---------- */
  const home = document.createElement("section");
  home.id = "home";
  home.innerHTML = `<div class="homeCard">
    <div class="brand"><div class="sun" aria-hidden="true"><i></i><b></b></div><h1>ECLIPSE<span>CHESS</span></h1><p>Living 3D board · Ranked online</p></div>
    <button class="meCard" id="meCard" title="Edit profile"></button>
    <div id="homeBody"></div>
    <div class="homeFoot"><span id="netDot"></span><span id="netText">Offline</span><span>V12</span></div>
  </div>`;
  document.body.append(home);
  const body = $("#homeBody", home);
  const toasts = document.createElement("div");
  toasts.id = "toasts"; toasts.setAttribute("role", "status"); document.body.append(toasts);
  const hb = document.createElement("button");
  hb.id = "toHome"; hb.title = "Main menu"; hb.setAttribute("aria-label", "Main menu"); hb.textContent = "\u2630";
  $("header nav").prepend(hb);
  hb.onclick = () => showHome();
  $("#meCard").onclick = () => view("profile");

  let cur = null, lobbyMin = get("onlineMinutes", 5), cpuMin = get("minutes", 10), lvl = get("level", 2), rankTab = "global";
  if (![3, 5, 10, 15].includes(lobbyMin)) lobbyMin = 5;

  /* ---------- toasts ---------- */
  function toast(html, o = {}) {
    if (o.key) toasts.querySelector(`[data-key="${o.key}"]`)?.remove();
    if (html == null) return;
    const t = document.createElement("div");
    t.className = "toast";
    if (o.key) t.dataset.key = o.key;
    t.innerHTML = "<p>" + html + "</p>";
    if (o.buttons) {
      const row = document.createElement("div");
      row.className = "row";
      o.buttons.forEach(([label, fn], i) => { const b = document.createElement("button"); b.textContent = label; if (!i) b.className = "gold"; b.onclick = () => { t.remove(); fn?.(); }; row.append(b); });
      t.append(row);
    }
    toasts.append(t);
    if (o.time) setTimeout(() => t.remove(), o.time);
    while (toasts.children.length > 4) toasts.firstChild.remove();
  }

  /* ---------- navigation ---------- */
  function showHome(v = null) {
    document.body.classList.add("home");
    FX().attract(true);
    view(v);
  }
  function enterGame() {
    document.body.classList.remove("home");
    if (!get("tip", 0)) { put("tip", 1); setTimeout(() => toast("<b>How to play:</b> tap a piece, then tap a glowing dot to move. ☰ opens the menu.", { time: 6000, key: "tip" }), 900); }
    FX().attract(false);
    cur = null;
    G().refresh();
  }
  function view(v) {
    cur = v;
    home.dataset.view = v || "main";
    paintMe();
    const r = { cpu: vCpu, local: vLocal, puzzles: vPuzzles, online: vOnline, rankings: vRankings, settings: vSettings, profile: vProfile, help: vHelp }[v] || vMain;
    body.innerHTML = "";
    body.className = "in";
    r();
    void body.offsetWidth; body.className = "";
  }
  function panel(title, html) {
    body.innerHTML = `<div class="pHead"><button class="back" aria-label="Back">\u2039</button><h2>${title}</h2></div><div class="pBody">${html}</div>`;
    $(".back", body).onclick = () => view(null);
    return $(".pBody", body);
  }
  function play(mode, minutes, level) {
    if (ON().active()) return ON().leave(() => play(mode, minutes, level));
    FX().setFlip(false);
    if (level != null) kt().level(level);
    kt().setMode(mode);
    if (minutes) kt().match.restart(minutes);
    enterGame();
  }
  const inProgress = () => {
    try { const m = kt().mode(); if (m === "online") return ON().active(); const st = kt().match.state(); return G().board().history().length > 0 && !st?.result; } catch { return false; }
  };

  /* ---------- views ---------- */
  function vMain() {
    const s = ON().state(), n = s.players.length + (s.status === "online" ? 1 : 0), m = kt().mode();
    const res = inProgress();
    const big = [
      res ? ["resume", "\u25B6", "Continue game", MODE[m] + (m === "online" && s.match ? " · vs " + esc(s.match.opp.name) : "")] : null,
      ["online", "\u{1F310}", "Play Online", s.status === "online" ? n + (n === 1 ? " player" : " players") + " online" : "Ranked games vs real people"],
      ["cpu", "\u265A", "Play vs Computer", LV[kt().level()]?.[0] + " · " + cpuMin + " min"]
    ].filter(Boolean);
    const small = [["local", "\u265F", "2 Players"], ["puzzles", "\u25C6", "Puzzles"], ["rankings", "\u{1F3C6}", "Rankings"], ["settings", "\u2699", "Settings"]];
    body.innerHTML = `<div class="homeNav2">${big.map(([k, ic, tt, sub], i) => `<button class="hbtn big ${i === 0 ? "gold" : ""}" data-go="${k}" style="--i:${i}"><span class="ic">${ic}</span><span class="tx"><b>${tt}</b><small>${sub}</small></span><span class="ch">\u203A</span></button>`).join("")}
      <div class="tiles">${small.map(([k, ic, tt], i) => `<button class="tile" data-go="${k}" style="--i:${i + 3}"><span>${ic}</span>${tt}</button>`).join("")}</div>
      <div class="links"><button data-go="showcase">\u2726 Watch animations</button><button data-go="help">? How to play</button></div></div>`;
    body.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
      const k = b.dataset.go;
      if (k === "resume") return enterGame();
      if (k === "showcase") { enterGame(); return setTimeout(() => G().showcase("Attacks"), 50); }
      view(k);
    });
  }
  function vCpu() {
    const p = panel("Play vs CPU", `<h3>Difficulty</h3><div class="levels">${LV.map(([n, d], i) => `<button class="opt" data-lv="${i}" aria-pressed="${i === lvl}"><b>${n}</b><small>${d}</small></button>`).join("")}</div>
      <h3>Minutes per side</h3><div class="chips">${chips([1, 3, 5, 10, 15, 30], cpuMin, "min")}</div>
      <button class="gold wide" id="goCpu">\u25B6 Start new game</button>${kt().mode() === "cpu" && inProgress() ? `<button class="wide" id="contCpu">Continue current game</button>` : ""}`);
    p.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { lvl = +b.dataset.lv; p.querySelectorAll("[data-lv]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    p.querySelectorAll("[data-min]").forEach(b => b.onclick = () => { cpuMin = +b.dataset.min; p.querySelectorAll("[data-min]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    $("#goCpu", p).onclick = () => play("cpu", cpuMin, lvl);
    $("#contCpu", p) && ($("#contCpu", p).onclick = () => { kt().level(lvl); enterGame(); });
  }
  function vLocal() {
    const p = panel("2 Players", `<p class="note">Take turns on this device. Tap a portrait in game to set names and avatars.</p>
      <h3>Minutes per side</h3><div class="chips">${chips([1, 3, 5, 10, 15, 30], cpuMin, "min")}</div>
      <button class="gold wide" id="goLocal">\u25B6 Start game</button>${kt().mode() === "local" && inProgress() ? `<button class="wide" id="contLocal">Continue current game</button>` : ""}`);
    p.querySelectorAll("[data-min]").forEach(b => b.onclick = () => { cpuMin = +b.dataset.min; p.querySelectorAll("[data-min]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    $("#goLocal", p).onclick = () => play("local", cpuMin);
    $("#contLocal", p) && ($("#contLocal", p).onclick = () => play("local"));
  }
  function vPuzzles() {
    const solved = get("complete", []).length, best = get("record", 0);
    const p = panel("Puzzles", `<button class="hbtn big" id="pzSolve"><span class="ic">\u25C6</span><span class="tx"><b>Solve It</b><small>Mate in 1 or 2 · ${solved} solved</small></span><span class="ch">\u203A</span></button>
      <button class="hbtn big" id="pzRush"><span class="ic">\u03DF</span><span class="tx"><b>Puzzle Rush</b><small>90 seconds · 3 lives · best ${best}</small></span><span class="ch">\u203A</span></button>`);
    $("#pzSolve", p).onclick = () => { if (ON().active()) return ON().leave(() => $("#pzSolve", p)?.click()); FX().setFlip(false); kt().setMode("solve"); enterGame(); };
    $("#pzRush", p).onclick = () => { if (ON().active()) return ON().leave(() => $("#pzRush", p)?.click()); FX().setFlip(false); enterGame(); setTimeout(() => kt().rushMenu(), 60); };
  }
  function vOnline() {
    const s0 = ON().state();
    const p = panel("Play Online", `<div class="net" id="olNet"></div>
      <div id="olLive"></div>
      <h3>Time control</h3><div class="chips" id="olMin">${chips([3, 5, 10, 15], lobbyMin, "om", v => v + " min")}</div>
      <div id="olSeek"></div>
      <h3>Play a friend</h3>
      <div id="olRoom"></div>
      <h3 id="olPlTitle">Players online</h3><div class="plist" id="olPlayers"></div>`);
    p.querySelectorAll("[data-om]").forEach(b => b.onclick = () => { lobbyMin = +b.dataset.om; put("onlineMinutes", lobbyMin); p.querySelectorAll("[data-om]").forEach(x => x.setAttribute("aria-pressed", x === b)); paintOnline(); });
    if (s0.status !== "online") ON().connect();
    paintOnline();
  }
  function paintOnline() {
    if (cur !== "online") return;
    const s = ON().state(), net = $("#olNet");
    if (!net) return;
    net.className = "net " + s.status;
    net.innerHTML = s.status === "online" ? `<span class="dot"></span>Online · ${s.players.length + 1} here · your rating <b>\u2605 ${s.me.rating}</b>`
      : s.status === "connecting" ? `<span class="dot"></span>Connecting to the arena…`
      : `<span class="dot"></span>${esc(s.error || "Offline")} <button class="mini" id="olRetry">Retry</button>`;
    $("#olRetry") && ($("#olRetry").onclick = () => ON().connect());
    const live = $("#olLive");
    live.innerHTML = s.match?.live ? `<button class="gold wide" id="olBack">\u25B6 Back to your match vs ${esc(s.match.opp.name)}</button>` : "";
    $("#olBack") && ($("#olBack").onclick = enterGame);
    const seek = $("#olSeek");
    seek.innerHTML = s.seeking ? `<div class="seeking"><span class="spin"></span><span>Finding a ${s.seeking.minutes} min opponent…</span><button class="mini" id="olStop">Cancel</button></div>`
      : `<button class="gold wide" id="olQuick" ${s.status !== "online" || s.match?.live ? "disabled" : ""}>\u26A1 Quick match · ${lobbyMin} min</button>`;
    $("#olQuick") && ($("#olQuick").onclick = () => ON().quick(lobbyMin));
    $("#olStop") && ($("#olStop").onclick = () => ON().cancelSeek());
    const rm = $("#olRoom");
    if (s.room?.host) {
      rm.innerHTML = `<div class="roomBox"><small>Room code</small><strong>${s.room.code}</strong><p>Waiting for your friend… ${s.room.minutes} min game</p>
        <div class="row"><button id="olShare" class="gold">Share invite</button><button id="olCopy">Copy link</button><button id="olClose">Close</button></div></div>`;
      $("#olShare").onclick = () => { const url = ON().inviteLink(); navigator.share ? navigator.share({ title: "Eclipse Chess", text: "Play me in Eclipse Chess! Room " + s.room.code, url }).catch(() => {}) : copy(url); };
      $("#olCopy").onclick = () => copy(ON().inviteLink());
      $("#olClose").onclick = () => ON().leaveRoom();
    } else if (s.room) {
      rm.innerHTML = `<div class="seeking"><span class="spin"></span><span>Joining room ${s.room.code}…</span><button class="mini" id="olClose">Cancel</button></div>`;
      $("#olClose").onclick = () => ON().leaveRoom();
    } else if (!rm.querySelector("#olCode")) {
      rm.innerHTML = `<div class="row"><button id="olCreate" class="wide">\u2795 Create room</button></div>
        <form class="row join" id="olJoin"><input id="olCode" maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" aria-label="Room code"><button>Join</button></form>`;
      $("#olCreate").onclick = () => ON().createRoom(lobbyMin);
      $("#olJoin").onsubmit = e => { e.preventDefault(); ON().joinRoom($("#olCode").value); };
    }
    $("#olCreate") && ($("#olCreate").disabled = s.status !== "online" || !!s.match?.live);
    const pl = $("#olPlayers"), stat = { idle: "Idle", seek: "Searching", play: "In a match", room: "In a room" };
    $("#olPlTitle").textContent = "Players online" + (s.players.length ? " · " + s.players.length : "");
    pl.innerHTML = s.status !== "online" ? `<p class="note">Connect to see who's here.</p>` : !s.players.length ? `<p class="note">Nobody else is here yet. Start a quick match and share the game link — whoever opens it next gets paired with you.</p>`
      : s.players.slice(0, 60).map(x => `<div class="pl">${face(x.avatar)}<span><b>${esc(x.name)}</b><small>\u2605 ${x.rating} · ${stat[x.status] || "Idle"}${x.status === "seek" ? " " + x.tc + " min" : ""}</small></span><button class="mini" data-ch="${esc(x.id)}" ${x.status === "play" || s.match?.live || s.outgoing ? "disabled" : ""}>${s.outgoing?.to === x.id ? "Sent…" : "Challenge"}</button></div>`).join("");
    pl.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => ON().challenge(b.dataset.ch, lobbyMin));
  }
  function copy(text) {
    (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => toast("Invite link copied", { time: 2200 }), () => { prompt("Copy this invite link:", text); });
  }
  async function vRankings() {
    const p = panel("Rankings", `<div class="tabs2"><button data-rt="global" aria-pressed="${rankTab === "global"}">Global</button><button data-rt="device" aria-pressed="${rankTab === "device"}">This device</button></div><div id="rkBody"></div>`);
    p.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { rankTab = b.dataset.rt; view("rankings"); });
    const rb = $("#rkBody", p);
    if (rankTab === "device") {
      const rec = k => get("record." + k, { w: 0, b: 0, d: 0 }), c = rec("cpu"), l = rec("local"), o = rec("online"), me = ON().profile();
      rb.innerHTML = `<div class="stats">
        <div><small>vs CPU</small><b>${c.w}</b><span>wins</span><b>${c.b}</b><span>losses</span><b>${c.d}</b><span>draws</span></div>
        <div><small>Online (rated)</small><b>${me.wins}</b><span>wins</span><b>${me.losses}</b><span>losses</span><b>${me.draws}</b><span>draws</span></div>
        <div><small>2 players</small><b>${l.w}</b><span>White</span><b>${l.b}</b><span>Black</span><b>${l.d}</b><span>draws</span></div>
        <div><small>Puzzles</small><b>${get("complete", []).length}</b><span>solved</span><b>${get("record", 0)}</b><span>rush best</span><b>${o.w + o.b + o.d}</b><span>online games</span></div></div>`;
      return;
    }
    rb.innerHTML = `<p class="note"><span class="spin"></span> Loading the leaderboard…</p>`;
    try {
      const r = await ON().leaderboard();
      if (cur !== "rankings" || rankTab !== "global") return;
      const mine = r.me;
      rb.innerHTML = `<div class="myRank">${face(mine.avatar)}<span><b>${esc(mine.name)}</b><small>${r.rank ? "Rank #" + r.rank : "Unranked · play a rated game"} · ${mine.wins}W ${mine.losses}L ${mine.draws}D</small></span><strong>\u2605 ${mine.rating}</strong></div>
        <ol class="board">${r.top.length ? r.top.map((x, i) => `<li class="${x.id === mine.id ? "me" : ""}${i < 3 ? " top" + (i + 1) : ""}"><em>${i + 1}</em>${face(x.avatar)}<span><b>${esc(x.name)}</b><small>${x.wins}W ${x.losses}L ${x.draws}D</small></span><strong>${x.rating}</strong></li>`).join("") : `<p class="note">No rated games yet — be the first on the board!</p>`}</ol>
        <p class="note">ELO rating · starts at 1200 · K-factor 40 for your first 20 games.</p>`;
    } catch (e) {
      rb.innerHTML = `<p class="note">Couldn't load rankings: ${esc(e.message)}</p><button class="wide" id="rkRetry">Retry</button>`;
      $("#rkRetry", rb).onclick = () => view("rankings");
    }
  }
  function vSettings() {
    const S = FX().settings, st = FX().stats(), P = FX().presets;
    const desc = { hd: "Sharp 2× picture · smoothest on phones", uhd: "2.5× picture + glow and light effects", "4k": "3× picture · every effect at maximum" };
    const p = panel("Settings", `<h3>Picture quality</h3><div class="levels">${Object.keys(P).map(k => `<button class="opt" data-q="${k}" aria-pressed="${S.quality === k}"><b>${P[k].label}</b><small>${desc[k]}</small></button>`).join("")}</div>
      <h3>Move speed</h3><div class="chips">${[[0.62, "Fast"], [1, "Normal"], [1.3, "Cinematic"]].map(([v, t]) => `<button class="chip" data-anim="${v}" aria-pressed="${(+S.anim || 0.62) === v}">${t}</button>`).join("")}</div>
      <h3>Smoothness <small class="hz">your screen ≈ ${st.hz} Hz</small></h3><div class="chips">${[[0, "Max"], [144, "144"], [120, "120"], [60, "60"]].map(([v, t]) => `<button class="chip" data-fps="${v}" aria-pressed="${S.fps === v}">${t}</button>`).join("")}</div>
      <p class="note">${/Android/i.test(navigator.userAgent) && !/EclipseChessApp/.test(navigator.userAgent) && st.hz <= 60 ? `Stuck at 60 Hz? Your phone limits the browser. <a href="app/eclipse-chess.apk" download style="color:#ffd794;font-weight:700">Get the Android app</a> for full 120–165 Hz.` : `Max uses your screen's full refresh rate. If a phone can't keep up, the picture adjusts slightly so play stays smooth.`}</p>
      <div class="toggles">
        <button class="tog" id="sMeter" aria-pressed="${S.meter}">FPS meter</button>
        <button class="tog" id="sMotion" aria-pressed="${S.motion === "reduced"}">Reduce motion</button>
        <button class="tog" id="sCam" aria-pressed="${!!G().camHigh()}">High camera</button>
        <button class="tog" id="sSound" aria-pressed="${!G().muted()}">Sound</button>
      </div>`);
    p.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { FX().set("quality", b.dataset.q); view("settings"); });
    p.querySelectorAll("[data-anim]").forEach(b => b.onclick = () => { FX().set("anim", +b.dataset.anim); view("settings"); });
    p.querySelectorAll("[data-fps]").forEach(b => b.onclick = () => { FX().set("fps", +b.dataset.fps); view("settings"); });
    $("#sMeter", p).onclick = () => { FX().set("meter", !FX().settings.meter); view("settings"); };
    $("#sMotion", p).onclick = () => { FX().set("motion", FX().settings.motion === "reduced" ? "full" : "reduced"); view("settings"); };
    $("#sCam", p).onclick = () => { G().toggleView(); view("settings"); };
    $("#sSound", p).onclick = () => { $("#sound").click(); view("settings"); };
  }
  function vProfile() {
    const me = ON().profile();
    let pick = me.avatar;
    const p = panel("Your profile", `<div class="heroBig">${face(pick)}</div>
      <label for="pfName">Display name</label><input id="pfName" maxlength="16" value="${esc(me.name)}" autocomplete="off" enterkeyhint="done">
      <div class="avGrid">${AV.map((n, i) => `<button data-av="${i}" title="${n}" aria-label="${n}" aria-pressed="${i === pick}">${face(i)}</button>`).join("")}</div>
      <button class="gold wide" id="pfSave">Save profile</button><p class="note">Shown to opponents online and on the leaderboard. Also used for your seat vs CPU.</p>`);
    p.querySelectorAll("[data-av]").forEach(b => b.onclick = () => { pick = +b.dataset.av; $(".heroBig", p).innerHTML = face(pick); p.querySelectorAll("[data-av]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    $("#pfSave", p).onclick = async () => {
      const name = $("#pfName", p).value.trim() || me.name;
      await ON().setProfile(name, pick);
      const pl = get("players", {}); pl.w = { name: ON().profile().name, icon: pick }; put("players", pl);
      toast("Profile saved", { time: 1800 });
      view(null); G().refresh();
    };
  }
  function vHelp() {
    const p = panel("How to play", `<div class="help">
      <p><b>Move</b> · Tap a piece, then a teal dot to move or a red ring to capture. Pieces walk, leap and fight in 3D.</p>
      <p><b>Online</b> · Quick match pairs you with someone on the same time control. Create a room to play a friend: share the link or the 4-letter code. Games are rated (ELO, start 1200).</p>
      <p><b>Chat & taunts</b> · Chat, quick phrases and thrown stickers reach your opponent live. Keep it fun.</p>
      <p><b>In a match</b> · ⚑ Resign, ½ Draw offers a draw, Leave resigns and exits. If your opponent disconnects for 60 s you win.</p>
      <p><b>Graphics</b> · Settings → Graphics and Frame rate. Native max renders at your screen's refresh rate (120/144/240 Hz+).</p>
      </div><button class="wide" id="hlFull">Full guide</button>`);
    $("#hlFull", p).onclick = () => { enterGame(); setTimeout(() => $("#help").click(), 50); };
  }
  function paintMe() {
    const s = ON().state(), me = s.me;
    $("#meCard").innerHTML = `${face(me.avatar)}<span><b>${esc(me.name)}</b><small>\u2605 ${me.rating} · ${me.wins + me.losses + me.draws} rated games</small></span><em>\u270E</em>`;
    const dot = $("#netDot"), tx = $("#netText");
    dot.className = s.status; tx.textContent = s.status === "online" ? (s.players.length + 1) + " online" : s.status === "connecting" ? "Connecting…" : s.status === "error" ? "Offline" : "Offline";
  }

  ON().on(() => {
    paintMe();
    if (cur === "online") paintOnline();
    else if (cur === null && document.body.classList.contains("home")) { const nav = $(".homeNav", body); if (nav) { const sub = nav.querySelector('[data-go="online"] small'), s = ON().state(); if (sub) sub.textContent = s.status === "online" ? (s.players.length + 1) + ((s.players.length + 1) === 1 ? " player" : " players") + " online · ranked" : s.status === "connecting" ? "Connecting…" : "Ranked matches · chat & taunts"; } }
  });

  window.ECUI = {
    toast, home: showHome, enterGame,
    online: () => showHome("online"),
    profile: () => showHome("profile"),
    refresh: () => cur && view(cur)
  };

  /* ---------- move strip (like chess.com / lichess) ---------- */
  const strip = document.createElement("div"); strip.id = "movestrip"; document.body.append(strip);
  let lastKey = "";
  setInterval(() => {
    if (G()?.busy?.()) return; // never rebuild the move list mid-animation
    let h; try { h = G().board().history(); } catch { return; }
    const key = h.join(" ");
    if (key === lastKey) return; lastKey = key;
    strip.innerHTML = h.map((m, i) => (i % 2 ? "" : `<span class="n">${i / 2 + 1}.</span>`) + `<span${i === h.length - 1 ? ' class="last"' : ""}>${esc(m)}</span>`).join("");
    strip.scrollLeft = strip.scrollWidth;
  }, 400);
  /* ---------- small chat box at the side ---------- */
  const mc = document.createElement("div"); mc.id = "minichat";
  mc.innerHTML = '<div class="msgs"></div><button type="button">\u{1F4AC} Chat</button>'; document.body.append(mc);
  mc.querySelector(".msgs").onclick = () => $("#talk").click();
  let mcKey = "";
  setInterval(() => {
    let st; try { st = kt().match.state(); } catch { return; }
    const ms = (st?.messages || []).slice(-3), key = ms.map(x => x.c + x.body).join("|");
    if (key === mcKey) return; mcKey = key;
    mc.querySelector(".msgs").innerHTML = ms.map(x => { let nm = ""; try { nm = ON().active() || kt().mode() === "online" ? (x.c === ON().me() ? "You" : ON().state().match?.opp?.name) : kt().mode() === "cpu" ? (x.c === "w" ? "You" : "CPU") : (x.c === "w" ? "White" : "Black"); } catch {} return `<div class="m"><b>${esc(nm || "")}:</b> ${esc(x.body)}</div>`; }).join("");
  }, 500);
  /* ---------- start ---------- */
  const room = new URLSearchParams(location.search).get("room");
  showHome(room ? "online" : null);
  if (room) {
    history.replaceState(null, "", location.pathname + (ON().mock ? location.search.replace(/[?&]room=[^&]*/, "") : ""));
    ON().connect().then(ok => ok && ON().joinRoom(room));
  } else setTimeout(() => ON().connect(), 1200);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("home") && cur && !document.querySelector("dialog[open]")) view(null); });
})();
