// ==UserScript==
// @name         Shell Shockers Stats Mod
// @version      2.0.9
// @description  Match History for Shell Shockers: every match's kills, deaths and KDR, a live scoreboard, and pictures to share. Open it from the round button on the home screen or with a key you set in Settings.
// @namespace    https://github.com/Virojet/Shell-Shockers-Stats-Mod
// @author       Virojet
// @license      MIT
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48Y2lyY2xlIGN4PSIzMiIgY3k9IjMyIiByPSIyOSIgZmlsbD0iIzBiOTNiZCIgc3Ryb2tlPSIjMEM1NzZGIiBzdHJva2Utd2lkdGg9IjQiLz48ZyBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjIuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMy42IDMzLjYpIHNjYWxlKDEuOSkgdHJhbnNsYXRlKC0xMiAtMTIpIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1vcGFjaXR5PSIuMyIgZD0iTTMuNSAxMkE4LjUgOC41IDAgMSAxIDYgMThNMSA5LjZsMi41IDIuN0w2IDkuNk0xMiA3LjZWMTJsMyAyIi8+PHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIgMzIpIHNjYWxlKDEuOSkgdHJhbnNsYXRlKC0xMiAtMTIpIiBzdHJva2U9IiNmZmYiIGQ9Ik0zLjUgMTJBOC41IDguNSAwIDEgMSA2IDE4TTEgOS42bDIuNSAyLjdMNiA5LjZNMTIgNy42VjEybDMgMiIvPjwvZz48L3N2Zz4K
// @homepageURL  https://github.com/Virojet/Shell-Shockers-Stats-Mod
// @supportURL   https://github.com/Virojet/Shell-Shockers-Stats-Mod/issues
// @updateURL    https://raw.githubusercontent.com/Virojet/Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js
// @downloadURL  https://raw.githubusercontent.com/Virojet/Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js
// @match        *://*.shellshock.io/*
// @match        *://*.algebra.best/*
// @match        *://*.algebra.vip/*
// @match        *://*.biologyclass.club/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.deathegg.world/*
// @match        *://*.eggboy.club/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.eggcombat.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.geometry.best/*
// @match        *://*.geometry.monster/*
// @match        *://*.geometry.pw/*
// @match        *://*.geometry.report/*
// @match        *://*.hardboiled.life/*
// @match        *://*.hardshell.life/*
// @match        *://*.humanorganising.org/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.info/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.mathgames.world/*
// @match        *://*.math.international/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.overeasy.club/*
// @match        *://*.risenegg.com/*
// @match        *://*.scrambled.tech/*
// @match        *://*.scrambled.today/*
// @match        *://*.scrambled.us/*
// @match        *://*.scrambled.world/*
// @match        *://*.shellshockers.club/*
// @match        *://*.shellshockers.life/*
// @match        *://*.shellshockers.site/*
// @match        *://*.shellshockers.us/*
// @match        *://*.shellshockers.world/*
// @match        *://*.shellshockers.xyz/*
// @match        *://*.shellsocks.com/*
// @match        *://*.softboiled.club/*
// @match        *://*.urbanegger.com/*
// @match        *://*.violentegg.club/*
// @match        *://*.violentegg.fun/*
// @match        *://*.yolk.best/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.yolk.tech/*
// @match        *://*.yolk.quest/*
// @match        *://*.yolk.today/*
// @match        *://*.zygote.cafe/*
// @match        *://*.shellshockers.best/*
// @match        *://*.eggboy.me/*
// @match        *://*.algebra.monster/*
// @match        *://*.combateggs.com/*
// @match        *://*.deathegg.life/*
// @match        *://*.eggbattle.com/*
// @match        *://*.egggames.best/*
// @match        *://*.eggshock.com/*
// @match        *://*.eggshock.me/*
// @match        *://*.eggshock.net/*
// @match        *://*.eggshooter.best/*
// @match        *://*.eggshooter.com/*
// @match        *://*.eggwarfare.com/*
// @match        *://*.eggwars.io/*
// @match        *://*.scrambled.best/*
// @match        *://*.shellgame.me/*
// @match        *://*.shellplay.live/*
// @match        *://*.shellshock.guru/*
// @match        *://*.shellshockers.ca/*
// @match        *://*.shellshockers.today/*
// @match        *://*.shellshockers.website/*
// @match        *://*.shellshockers.wiki/*
// @match        *://*.yolk.monster/*
// @require      https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js#sha512-7tWCgq9tTYS/QkGVyKrtLpqAoMV9XIUxoou+sPUypsaZx56cYR/qio84fPK9EvJJtKvJEwt7vkn6je5UVzGevw==
// @grant        none
// @run-at       document-start
// ==/UserScript==

/* Shell Shockers Stats Mod: Better HUD's Match History on its own.

   It keeps your last 40 matches (map, mode, server, length, and everyone's kills, deaths and KDR) and shows the
   match you're in as a live scoreboard. Copy Image and Download turn a scoreboard into a picture to share.

   Opening it: the round button after Game Mode on the home screen, or a key (\ unless you pick another). The key is
   in Settings ▸ Keybindings ▸ Match History (Backspace there means no key), and Settings ▸ Misc ▸ More options can
   hide the button. As with the game's settings around them, a change is kept when you press Confirm.

   How it counts: as the page loads, small additions to the game's code give it the player list (window.players),
   your place in it (window.myPlayerIdx) and the kills the game leaves off its scoreboard. Once a second each
   player's kills and deaths are added up from those counters, so switching teams or a counter reset doesn't lose
   them. The game counts a kill only while the killer is alive, so a trade (two players killing each other at once)
   or a grenade that lands after its thrower died shows in the kill feed but not on the scoreboard; the Stats Mod
   counts those too. A player who leaves keeps what they did in their last second, and so does a match you leave;
   one who leaves in your first minute keeps their row if they killed or died while you were there. The match
   code and server come from the address of the match's connection.
   Shell Shockers 1.1 (December 2026) runs matches in its own engine, in a worker: there the same player list,
   your place and every kill are read from the messages the engine sends the page (see "Shell Shockers 1.1" below).

   The history is kept in this site's storage under the same name Better HUD uses, so the two share it. Better HUD
   has Match History built in, so with Better HUD running the Stats Mod stays off.

   window.ssStatsMod: version, openHistory(), openLive(), close(), settings() and status(). */
(() => {
  "use strict";
  if (window.ssStatsMod) return;   // already running: Tampermonkey and the Mod Menu both started it

  const VERSION = "2.0.9";
  const TAG = "[Stats Mod]";
  const betterHud = () => !!(window.SSB_VERSION || window.__ssbSettings || window.__ssbOpenHistory);
  if (betterHud()) {
    console.info(TAG + " Better HUD is running and already has Match History, so the Stats Mod is off.");
    return;
  }
  // Stats Mod 1.x used the same page ids: whichever copy starts first runs.
  if (window.__ssbStatsOnlyInstalled) {
    console.info(TAG + " An older copy of the Stats Mod is running, so this one is off. Remove the older one in Tampermonkey.");
    return;
  }
  window.__ssbStatsOnlyInstalled = true;

  /* ---- Saved data (the same keys as Better HUD) ---- */
  const HISTORY_KEY = "tp-statsHistory";       // shared match history (newest first)
  const LIMIT_KEY = "tp-statsHistoryLimit";    // shared with Better HUD: 0 = unlimited, or 40 / 100 / 250 / 500 / 1000
  const UNLIMITED_KEY = "tp-statsUnlimited";   // legacy Better HUD flag when tp-statsHistoryLimit is absent
  const SESSION_KEY = "tp-statsSession";       // the match being played, so a reload can pick it up again
  const SHOW_KEY = "tp-showMatchHistory";      // the home screen button (JSON true / false, on when missing)
  const HOTKEY_KEY = "tp-statsHotkey";         // the key, as KeyboardEvent.key ("" = none, missing = \)
  const CODE_KEY = "tp-statsHotkeyCode";       // { key, code }: the physical key it was set with
  const HIDE_NAMES_KEY = "tp-statsHideNames";  // shared with Better HUD: mask other players' names in scoreboards & copies
  const HISTORY_MAX = 40;
  const HISTORY_LIMITS = new Set([0, 40, 100, 250, 500, 1000]);
  const HISTORY_KEPT_MAX = 20;
  const DEFAULTS = Object.freeze({ show: true, key: "\\", code: "Backslash", hideNames: false });

  const REGIONS = { singapore: "Singapore", uswest: "US West", sydney: "Sydney", uscentral: "US Central", useast: "US East", germany: "Germany", santiago: "Chile" };
  const MODES = { ctf: "Capture the Spatula", king: "King of the Coop", team: "Teams", ffa: "Free for All" };
  const MAP_NAMES = ["Abduction", "Aqueduct", "Backstage", "Bastion", "Bedrock", "BioHazard", "Blender", "Blue", "Bridge",
    "Canyon", "Cash", "Castle", "Castle Arena", "Catacombs", "Chicken Itza", "Cluckgrounds", "Cobalt",
    "Courtyard", "Creak", "Crossed", "Crowsnest", "Death Pit", "Dirt", "Dirt Base", "Downfall", "Duel Pyramid",
    "Eggcrates", "Enchanted", "Exposure", "Facility", "Feedlot", "Field", "Flux", "Fort Flip", "Foundation",
    "Four Quarters", "Gravel Stomp", "Greenhouse", "Growler", "Haunted", "Helix", "Hydro", "Ice Box", "Indigo",
    "Inmates", "Jail Break", "Jinx", "Junction", "King's Court", "Lunar Module", "Mansion", "Maze Runner",
    "Metamorph", "Metro 1012", "Moonbase", "Mud Gulch", "Nextdoor", "Orbital", "Outer Reach", "Overcooked",
    "Palace Siege", "Quarry", "Queen's Court", "Raceway", "Rameses", "Rats", "Relic", "Rivals", "Road", "Ruins",
    "Sanctuary", "Scales", "Shady Glen", "Shellville", "Shipyard", "Sky Scratcher", "Space Factory",
    "Space Arena", "Sparta", "Spellbound", "Stage", "Starship", "Stax Arena", "Teggtris", "Temple", "Timetwist",
    "Trainyard", "Tree Fort", "Two Towers", "Uncovered", "Vert", "Wimble", "Wonderland", "Wreckage",
    "Yolkido Garrison", "Zoomies"];

  const warned = new Set();
  // Each kind of problem is reported once, so a game update can't flood the console.
  const warn = (what, err) => { if (!warned.has(what)) { warned.add(what); console.warn(TAG + " " + what + ":", err); } };
  // A sound the game hasn't loaded is skipped. After a tab switch or an audio-device change the browser suspends (or
  // "interrupts") the game's AudioContext and a clip started then is lost, so the context is woken first and the
  // sound plays once it runs: unless that took over 400 ms, or a newer sound was asked for meanwhile (no stacking).
  let soundGen = 0;
  const sound = name => {
    try {
      const b = window.BAWK;
      if (!b?.sounds?.[name] || typeof b.play !== "function") return;
      const gen = ++soundGen, ctx = b.audioCtx;
      if (ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
        const at = performance.now(), waits = [];
        try { if (typeof b.resume === "function") waits.push(b.resume()); } catch (e) { /* ctx.resume still runs */ }
        try { if (typeof ctx.resume === "function") waits.push(ctx.resume()); } catch (e) { /* nothing more to try */ }
        Promise.all(waits.map(w => Promise.resolve(w).catch(() => {}))).then(() => {
          if (gen !== soundGen || ctx.state !== "running" || performance.now() - at > 400) return;
          try { b.play(name); } catch (e) { /* not ready */ }
        });
        return;
      }
      b.play(name);
    } catch (e) { /* the game's sounds aren't ready yet */ }
  };
  const vue = () => { const a = window.vueApp; return (a && (a.$data || a)) || {}; };
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function addStyle(id, css) {
    if (document.getElementById(id)) return;
    const s = el("style", null, css);
    s.id = id;
    (document.head || document.documentElement).appendChild(s);
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  let running = false;   // started, and not stopped since
  let wanted = true;     // the Mod Menu's switch (on when there's no Mod Menu)
  let dead = false;      // Better HUD turned up: off for good on this page

  /* ---- Game patches ----
     The game's code is one big inline script (it starts with "(()=>{"). As the page adds it, three additions are
     made to it: window.players (the game's player list), window.myPlayerIdx (your slot in that list) and a count of
     the kills the game leaves off its scoreboard (trade-kills). The list is made anew for each match, and each time
     it's made it's put on window again. If another mod made the same additions they're left alone. Anything that
     reads that script's text still gets the original back. */
  const replaceAll = String.prototype.replaceAll;
  const PATCHES = [
    ["players", src => {
      if (src.includes("window.players=")) return true;
      const k = src.indexOf("[this.playerIdx]");
      let j = k;
      while (j > 0 && /[\w$]/.test(src[j - 1])) j--;
      if (k < 1 || j === k) return null;
      const name = src.slice(j, k);
      return replaceAll.call(src, name + "=[]", () => name + "=[],window.players=" + name);
    }],
    ["my-player-idx", src => {
      if (src.includes("window.myPlayerIdx=")) return true;
      const m = /gameJoined_ received"\),(\w+)=\w+\.unPackInt8U\(\)/.exec(src) || /([A-Z]{2})=[A-Za-z$_]+\.unPackInt8U\(\)/.exec(src);
      return m ? replaceAll.call(src, m[0], () => m[0] + ",window.myPlayerIdx=" + m[1]) : null;
    }],
    // The game adds a kill to the killer's count only while the killer is alive (K.isDead()||(K.scoreKill(),…)).
    // In a trade the killer's own death usually comes first, so the kill shows in the kill feed but isn't counted;
    // a grenade that lands after its thrower died is the same. Each of those adds 1 to the killer's
    // __ssbSkippedKills. A player who killed themselves (a fall, their own grenade) is left out, as the game does,
    // and the game's own check is left as it is.
    ["trade-kills", src => {
      if (src.includes("__ssbSkippedKills")) return true;
      const at = src.indexOf(".isDead()||(");
      if (at < 0 || src.indexOf(".isDead()||(", at + 1) >= 0) return null;
      let j = at;
      while (j > 0 && /[\w$]/.test(src[j - 1])) j--;
      const k = src.slice(j, at);
      if (!k || src[j - 1] === "." || !src.startsWith(k + ".scoreKill()", at + 12)) return null;
      // The victim: the other player in the kill feed call that follows (K&&V&&feed(K,V)), who died just before.
      const rx = n => n.replace(/\$/g, "\\$");
      const v = new RegExp("[^\\w$]" + rx(k) + "&&([\\w$]+)&&[\\w$]+\\(" + rx(k) + ",\\1\\)").exec(src.slice(at, at + 4000));
      if (!v || !new RegExp("[^\\w$]" + rx(v[1]) + "\\.die\\(\\)").test(src.slice(Math.max(0, j - 2000), j))) return null;
      return src.slice(0, j) + "(" + k + ".isDead()&&" + v[1] + "&&" + k + "!==" + v[1] + "&&(" + k +
        ".__ssbSkippedKills=(" + k + ".__ssbSkippedKills|0)+1)," + src.slice(j, at + 9) + ")" + src.slice(at + 9);
    }],
  ];
  let patchReport = null;
  (() => {
    const nodeText = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
    const originals = new WeakMap();
    const nativeAppend = HTMLElement.prototype.appendChild;
    HTMLElement.prototype.appendChild = function (node) {
      // Better HUD loaded after this script makes the same additions itself, and this script stands down.
      if (node && node.tagName === "SCRIPT" && !node.src && !originals.has(node) && !betterHud()) {
        try { patch(node); } catch (e) { warn("Patching the game failed", e); }
      }
      return nativeAppend.call(this, node);
    };
    function patch(node) {
      const src = nodeText.get.call(node);
      if (!src || src.length < 100000 || !src.startsWith("(()=>{")) return;
      const t0 = performance.now(), applied = [], there = [], missed = [];
      let out = src;
      for (const [name, fn] of PATCHES) {
        let r = null;
        try { r = fn(out); } catch (e) { warn("Patch " + name, e); }
        if (r === true) there.push(name);
        else if (typeof r === "string" && r !== out) { out = r; applied.push(name); }
        else missed.push(name);
      }
      originals.set(node, src);
      if (out !== src) nodeText.set.call(node, out);
      const ms = +(performance.now() - t0).toFixed(1);
      patchReport = { applied, there, missed, ms };
      const parts = [];
      if (applied.length) parts.push(applied.length + " applied (" + applied.join(", ") + ")");
      if (there.length) parts.push("already there: " + there.join(", "));
      if (missed.length) parts.push("NOT applied: " + missed.join(", ") + " (game updated?)");
      console.log(TAG + " Game patches: " + parts.join("; ") + " in " + ms + " ms");
    }
    const scriptText = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, "textContent") || nodeText;
    Object.defineProperty(HTMLScriptElement.prototype, "textContent", {
      get() { const o = originals.get(this); return o !== undefined ? o : scriptText.get.call(this); },
      set: scriptText.set,
      configurable: true,
      enumerable: true,
    });
  })();

  /* ---- Tracking ---- */
  const nullMap = () => Object.create(null);
  const st = {
    matchStartMs: 0, matchEndMs: 0, inMatch: false, hadLock: false,
    gameCode: "", server: "", map: "", mode: "",
    byName: nullMap(), _snapMap: nullMap(), snapshot: [], everSeenTeams: false, kotcScore: { 1: 0, 2: 0 },
  };

  // The match's connection (wss://…/game/<code>) gives its code, and the server's address its region. The
  // matchmaker and the region pings on the home screen have no code and are skipped.
  const net = { code: "", region: "" };
  (() => {
    const Native = window.WebSocket;
    if (typeof Native !== "function") return;
    try {
      window.WebSocket = new Proxy(Native, {
        construct(target, args, newTarget) {
          try { noteSocket(args[0]); } catch (e) { warn("Reading the match address", e); }
          return Reflect.construct(target, args, newTarget);
        },
      });
    } catch (e) { warn("Watching the game's connection", e); }
  })();

  /* ---- Shell Shockers 1.1 ----
     1.1 runs matches in a Rust engine inside a worker (rust/worker.js). The game's code arrives as an external file,
     so the patches above never see it, and the match's connection is opened in the worker, where the WebSocket
     watch above can't see it. The page and the worker talk in plain messages, and three of them carry what the
     Stats Mod needs: ["wsOpen", id, address] (the match's connection), ["match", id, socket, mapJson, ...] (the map)
     and, from the worker, ["frame", id, dt, eventsJson, hudJson, rosterJson, frames] (the roster when it changes,
     your own player number as the HUD's "me", and the kill feed's events). This only reads copies of those
     messages: nothing is changed, held back or sent. window.players keeps the shape the 1.0 game had (one object per
     player for as long as they're in the match, with stats.kills, stats.deaths, totalKills, team, name and
     gameData.mapIdx), so the tracker below works the same on both. A player's kills are the bigger of the
     scoreboard's rises and the kill feed's count, so a kill the scoreboard leaves off (a trade) still counts once.
     When the engine has no worker (a browser without OffscreenCanvas) nothing reaches here. Better HUD has the
     same bridge; with Better HUD running this one does nothing. */
  const rust = { client: 0, byId: new Map(), me: null, mapName: "", mapIdx: -1, events: 0 };
  function rustMapIdx() {
    if (rust.mapIdx >= 0 || !rust.mapName) return rust.mapIdx;
    try {
      const maps = vue().maps;
      if (Array.isArray(maps)) rust.mapIdx = maps.findIndex(m => m && m.name === rust.mapName);
    } catch (e) { /* the menus aren't up yet */ }
    return rust.mapIdx;
  }
  // A counter from the scoreboard (rises only) and one from the kill feed: the bigger, on top of where it started.
  function rustTally(t, now) {
    if (typeof now === "number" && Number.isFinite(now)) {
      if (t.last === null) t.base = t.last = now;
      else {
        if (now > t.last) t.rose += now - t.last;
        t.last = now;
      }
    }
    return t.base + Math.max(t.rose, t.feed);
  }
  function rustPlayer(r) {
    const p = { id: r.id, uid: r.uid, stats: { kills: 0, deaths: 0 }, totalKills: 0, gameData: { mapIdx: -1 } };
    Object.defineProperty(p, "__ssmTally", {
      value: { k: { base: 0, last: null, rose: 0, feed: 0 }, d: { base: 0, last: null, rose: 0, feed: 0 } },
    });
    return p;
  }
  function rustRoster(id, hudJson, rosterJson) {
    const slow = JSON.parse(rosterJson), roster = slow && slow.roster;
    if (!Array.isArray(roster)) return;
    if (id !== rust.client) {
      rust.client = id;
      rust.byId = new Map();
      rust.me = null;
    } else if (!roster.length && rust.byId.size) return;   // a passing empty roster mustn't empty the match
    if (typeof hudJson === "string" && hudJson) {
      const hud = JSON.parse(hudJson);
      if (hud && typeof hud.me === "number") rust.me = hud.me;
    }
    const list = [], seen = new Set(), mi = rustMapIdx();
    for (const r of roster) {
      if (!r || typeof r.id !== "number" || r.id < 0 || r.id > 255) continue;
      let p = rust.byId.get(r.id);
      if (!p || p.uid !== r.uid) rust.byId.set(r.id, p = rustPlayer(r));   // someone new in that number
      p.name = typeof r.name === "string" ? r.name : "";
      p.safeName = typeof r.safeName === "string" ? r.safeName : "";
      p.team = r.team | 0;
      p.inPlay = !!r.inPlay;
      p.stats.kills = p.totalKills = rustTally(p.__ssmTally.k, r.kills);
      p.stats.deaths = rustTally(p.__ssmTally.d, r.deaths);
      p.gameData.mapIdx = mi;
      seen.add(r.id);
      list[r.id] = p;
    }
    for (const k of Array.from(rust.byId.keys())) if (!seen.has(k)) rust.byId.delete(k);
    window.players = list;
    if (rust.me !== null) window.myPlayerIdx = rust.me;
  }
  function rustKills(id, eventsJson) {
    if (id !== rust.client || eventsJson.indexOf('"killed"') < 0) return;
    const events = JSON.parse(eventsJson);
    if (!Array.isArray(events)) return;
    for (const e of events) {
      if (!e || e.t !== "killed") continue;
      const killer = rust.byId.get(e.killer), victim = rust.byId.get(e.killed);
      if (victim) {
        victim.__ssmTally.d.feed++;
        victim.stats.deaths = rustTally(victim.__ssmTally.d);
      }
      if (killer && killer !== victim) {
        killer.__ssmTally.k.feed++;
        killer.stats.kills = killer.totalKills = rustTally(killer.__ssmTally.k);
      }
    }
  }
  function rustToWorker(msg) {
    if (!Array.isArray(msg) || betterHud()) return;
    if (msg[0] === "wsOpen" && typeof msg[2] === "string") noteSocket(msg[2]);
    else if (msg[0] === "match" && typeof msg[3] === "string") {
      let name = "";
      try { name = JSON.parse(msg[3]).name; } catch (e) { /* not the map */ }
      rust.mapName = typeof name === "string" ? name : "";
      rust.mapIdx = -1;
    }
  }
  function rustFromWorker(ev) {
    const msg = ev && ev.data;
    if (!Array.isArray(msg) || msg[0] !== "frame" || betterHud()) return;
    try {
      if (typeof msg[5] === "string" && msg[5]) rustRoster(msg[1], msg[4], msg[5]);
      if (typeof msg[3] === "string" && msg[3] !== "[]") rustKills(msg[1], msg[3]);
      rust.events++;
    } catch (e) {
      if (!rust.warned) {
        rust.warned = true;
        warn("Reading the match", e);
      }
    }
  }
  (() => {
    const Native = window.Worker;
    if (typeof Native !== "function") return;
    const WORKER = /(?:^|\/)rust\/worker\.js(?:[?#]|$)/;
    try {
      window.Worker = new Proxy(Native, {
        construct(target, args, newTarget) {
          const w = Reflect.construct(target, args, newTarget);
          try {
            if (WORKER.test(String(args[0]))) {
              const post = w.postMessage;
              w.postMessage = function (msg) {
                try { rustToWorker(msg); } catch (e) { warn("Reading the match", e); }
                return post.apply(this, arguments);
              };
              w.addEventListener("message", rustFromWorker);
            }
          } catch (e) { warn("Watching the game's engine", e); }
          return w;
        },
      });
    } catch (e) { warn("Watching the game's engine", e); }
  })();
  function noteSocket(url) {
    const u = new URL(String(url), location.href);
    const m = /\/game\/([^/?#]+)/.exec(u.pathname || "");
    if (!m) return;
    // Mid-match the game can open a connection for the next match; only a new code seen on the menus starts a
    // new match.
    if (m[1] !== net.code && !document.pointerLockElement) st._readyForReset = true;
    net.code = m[1];
    const host = u.hostname.toLowerCase();
    net.region = Object.keys(REGIONS).find(r => host.includes(r)) || "";
  }

  function mapName() {
    try {
      const data = vue();
      for (const p of window.players || []) {
        const i = p && p.gameData && p.gameData.mapIdx;
        if (typeof i === "number") {
          if (data.maps && data.maps[i] && data.maps[i].name) return data.maps[i].name;
          if (MAP_NAMES[i]) return MAP_NAMES[i];
        }
      }
    } catch (e) { warn("Reading the map", e); }
    const bad = v => !v || /^(none|photo|menu|lobby|select|loading)/i.test(String(v).trim());
    try {
      const a = vue();
      for (const v of [a.game && a.game.mapName, a.gameMap, a.mapName, a.map, a.ui && a.ui.game && a.ui.game.map]) {
        if (typeof v === "string" && !bad(v)) return v.trim();
      }
    } catch (e) { warn("Reading the map name", e); }
    return "";
  }

  function serverRegion() {
    if (net.region) return net.region;
    try {
      const id = vue().currentRegionId;   // the region picked in the game's Servers list
      if (typeof id === "string") return id;
    } catch (e) { /* no region */ }
    return "";
  }

  // In a game (playing or paused), from the game's own flag. The player list stays filled after you leave a game,
  // so it can't tell.
  function inGame() {
    try {
      const x = window.extern;
      if (x && typeof x.inGame === "boolean") return x.inGame;
      const g = vue().game;
      if (g && typeof g.on === "boolean") return g.on;
    } catch (e) { /* not known: the player list decides */ }
    return true;
  }

  // The game's own mode (0 FFA, 1 Teams, 2 Spatula, 3 King) while a game is on; otherwise its HUD tells.
  function modeNow() {
    try {
      const g = vue().game;
      if (g && g.on && typeof g.gameType === "number") {
        const m = ["ffa", "team", "ctf", "king"][g.gameType];
        if (m) return m;
      }
    } catch (e) { warn("Reading the mode", e); }
    if (st.mode === "king" || st.mode === "ctf") return st.mode;
    const now = Date.now(), wait = document.pointerLockElement ? 1e4 : 2e3;
    if (st._modeTs && now - st._modeTs < wait && st.mode) return st.mode;
    st._modeTs = now;
    const shown = e => {
      if (!e || (e.checkVisibility && !e.checkVisibility())) return false;
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    if (shown(document.getElementById("captureContainer"))) return "king";
    if (shown(document.getElementById("teamScores")) || shown(document.getElementById("spatulaPlayer"))) return "ctf";
    const p = window.players;
    return (p && p.some(x => x && (x.team === 1 || x.team === 2))) || st.everSeenTeams ? "team" : "ffa";
  }

  /* The history (~57 KB for 40 matches) is read once and kept in memory. Writes wait 2 s and are deferred while
     pointer-locked so aiming never hitches; edits, lock release, pagehide and forced saves write at once. A write
     from another tab drops the copy in memory. */
  let histMem = null, histTimer = 0, histDirty = false;
  /* Better HUD (6.7+) stores each match's players compactly, as columns: { v: 2, cols: ["name", ...], rows: [[...], ...] }.
     History is packed to compact v2 when saved to localStorage and expanded back to plain player objects in memory
     (leaving out empty cells and never setting __proto__, constructor or prototype), so Better HUD and Stats Mod share
     one compact format while JSON and CSV exports stay plain. */
  const BAD_KEY = new Set(["__proto__", "constructor", "prototype"]);
  function packPlayers(players) {
    if (!Array.isArray(players)) return players;
    const cols = [], colIdx = Object.create(null);
    for (const p of players) {
      if (!p || typeof p !== "object") continue;
      for (const k of Object.keys(p)) {
        if (p[k] === undefined || BAD_KEY.has(k)) continue;
        if (colIdx[k] === undefined) {
          colIdx[k] = cols.length;
          cols.push(k);
        }
      }
    }
    const rows = [];
    for (const p of players) {
      if (!p || typeof p !== "object") continue;
      const row = new Array(cols.length);
      let last = -1;
      for (let c = 0; c < cols.length; c++) {
        const v = p[cols[c]];
        if (v !== undefined) {
          row[c] = v;
          last = c;
        } else row[c] = null;
      }
      if (last + 1 < row.length) row.length = last + 1;
      rows.push(row);
    }
    return { v: 2, cols, rows };
  }
  function packHist(list) {
    if (!Array.isArray(list)) return [];
    return list.map(h => h && typeof h === "object" && Array.isArray(h.players) ? { ...h, players: packPlayers(h.players) } : h);
  }
  const serializeHist = list => JSON.stringify(packHist(list || []));
  function unpackPlayers(players) {
    if (Array.isArray(players)) return players;
    if (!players || typeof players !== "object" || players.v !== 2 || !Array.isArray(players.cols) || !Array.isArray(players.rows)) return [];
    const { cols, rows } = players, out = [];
    for (const row of rows) {
      if (!Array.isArray(row)) continue;
      const p = {};
      for (let c = 0, n = Math.min(cols.length, row.length); c < n; c++) {
        const k = cols[c], v = row[c];
        if (v === null || v === undefined || typeof k !== "string" || BAD_KEY.has(k)) continue;
        p[k] = v;
      }
      out.push(p);
    }
    return out;
  }
  function unpackHist(list) {
    if (!Array.isArray(list)) return [];
    return list.map(h => h && typeof h === "object" && !Array.isArray(h.players) ? { ...h, players: unpackPlayers(h.players) } : h);
  }
  function readHistory() {
    return unpackHist(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));
  }
  function hist() {
    if (!histMem) {
      try { histMem = readHistory(); } catch (e) { histMem = []; }
      if (!Array.isArray(histMem)) histMem = [];
    }
    return histMem;
  }
  function histWrite(now) {
    clearTimeout(histTimer);
    histTimer = 0;
    if (!now) {
      histDirty = true;
      if (document.pointerLockElement) return;
      histTimer = setTimeout(() => histWrite(true), 2000);
      return;
    }
    histDirty = false;
    try {
      if (histMem && histMem.length) localStorage.setItem(HISTORY_KEY, serializeHist(histMem));
      else localStorage.removeItem(HISTORY_KEY);
    } catch (e) { warn("Saving the history", e); }
  }
  function historyLimit() {
    try {
      const raw = localStorage.getItem(LIMIT_KEY);
      if (raw !== null) {
        const n = JSON.parse(raw);
        if (typeof n === "number" && HISTORY_LIMITS.has(n)) return n;
      } else if (localStorage.getItem(UNLIMITED_KEY) === "true") {
        return 0;
      }
    } catch (e) { /* invalid limit: fall back to default */ }
    return HISTORY_MAX;
  }
  function trimHistory(list, limit = historyLimit()) {
    if (!limit || !Array.isArray(list)) return;
    let kept = 0, plain = 0;
    for (let i = 0; i < list.length; i++) {
      const h = list[i];
      if (h && h.kept && kept < HISTORY_KEPT_MAX) {
        kept++;
        continue;
      }
      if (h && h.kept) delete h.kept;
      if (++plain > limit) {
        list.splice(i, 1);
        i--;
      }
    }
  }
  function histSet(list) {
    histMem = Array.isArray(list) ? list : [];
    histWrite(true);
  }

  // Saves the match being played: its session (so a reload in the same match carries on) and its history entry.
  function save(force) {
    try {
      if (force && (histTimer || histDirty)) histWrite(true);
      if (!st.matchStartMs) return;
      let sk = 0, sd = 0, sn = 0;
      for (const k of Object.keys(st.byName)) {
        const r = st.byName[k];
        if (!r) continue;
        sk += r.kills || 0;
        sd += r.deaths || 0;
        sn++;
      }
      // A match goes in the history once it has players and has lasted 20 s. That's part of the fingerprint too,
      // or a match where nothing changed after its first 20 s would never be saved.
      const now = Date.now(), ready = (st.snapshot || []).length > 0 && now - st.matchStartMs >= 2e4;
      const sig = st.gameCode + "|" + st.matchStartMs + "|" + st.map + "|" + st.server + "|" + st.mode + "|" + st.kotcScore[1] + "," + st.kotcScore[2] + "|" + sk + "|" + sd + "|" + sn + "|" + ready;
      if (!force && st._saveSig === sig && !st._histDue && !st._sessDue) return;
      st._saveSig = sig;
      const code = st.gameCode || st._synth || (st._synth = "local-" + (st.matchStartMs || Date.now()));
      // In play the session is written at most every 10 s.
      if (force || !document.pointerLockElement || now - (st._sessTs || 0) >= 1e4) {
        st._sessTs = now;
        st._sessDue = 0;
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          code, map: st.map, server: st.server, byName: st.byName, matchStartMs: st.matchStartMs,
          kotcScore: st.kotcScore, everSeenTeams: st.everSeenTeams, mode: st.mode, ts: now,
        }));
      } else st._sessDue = 1;
      if (!ready) return;
      // Defer periodic history serialization while pointer-locked; flushed on lock release, pagehide, or forced save.
      if (!force && document.pointerLockElement) {
        st._histDue = 1;
        return;
      }
      const players = st.snapshot.map(p => ({ name: p.name, team: p.team, kills: p.kills, deaths: p.deaths, isMe: p.isMe }));
      st._histDue = 0;
      st._histTs = now;
      const list = hist();
      // A match that has ended keeps its end: a save after you left (closing the tab, say) doesn't make it longer.
      const entry = { code, map: st.map, server: st.server, mode: st.mode, startMs: st.matchStartMs, endMs: st.matchEndMs || now, kotc: st.kotcScore, players };
      const i = list.findIndex(h => h && h.code === code && Math.abs((h.startMs || 0) - st.matchStartMs) < 15e3);
      if (i >= 0) {
        const prev = list[i];
        if (prev.label !== undefined) entry.label = prev.label;
        if (prev.kept) entry.kept = true;
        if (prev.no !== undefined) entry.no = prev.no;
        if (prev.perf !== undefined) entry.perf = prev.perf;
        list[i] = entry;
      } else list.unshift(entry);
      trimHistory(list);
      histWrite(!!force);
    } catch (e) { warn("Saving the match", e); }
  }

  // Once at startup: fold any un-flushed tp-statsSession snapshot (after a crash or reload back to menus) into
  // tp-statsHistory when not rejoining that match. The snapshot stays so rejoining within 5 min still picks it up.
  function foldSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      let s;
      try { s = JSON.parse(raw); } catch { return false; }
      if (!s || typeof s !== "object" || typeof s.code !== "string" || !s.code) return false;
      const start = +s.matchStartMs, ts = +s.ts, by = s.byName;
      if (!(start > 0) || !(ts - start >= 2e4) || ts > Date.now() + 6e4) return false;
      if (!by || typeof by !== "object" || Array.isArray(by)) return false;
      if (st.matchStartMs && st.gameCode === s.code && Math.abs(st.matchStartMs - start) < 15e3) return false;
      const num = v => Number.isFinite(+v) && +v >= 0 ? Math.floor(+v) : 0;
      const players = Object.keys(by).map(k => by[k])
        .filter(o => o && typeof o === "object" && typeof o.name === "string" && o.name)
        .map(o => ({ name: o.name, team: o.team || 0, kills: num(o.kills), deaths: num(o.deaths), isMe: !!o.isMe }));
      if (!players.length) return false;
      const list = hist();
      const idx = list.findIndex(h => h && h.code === s.code && Math.abs((h.startMs || 0) - start) < 15e3);
      if (idx >= 0 && (list[idx].endMs || 0) >= ts) return false;
      const entry = {
        code: s.code,
        map: s.map || "",
        server: s.server || "",
        mode: s.mode || "",
        startMs: start,
        endMs: ts,
        kotc: s.kotcScore && typeof s.kotcScore === "object" ? s.kotcScore : { 1: 0, 2: 0 },
        players,
      };
      if (idx >= 0) {
        const old = list[idx];
        if (old.label !== undefined) entry.label = old.label;
        if (old.kept) entry.kept = true;
        if (old.no !== undefined) entry.no = old.no;
        if (old.perf !== undefined) entry.perf = old.perf;
        list[idx] = entry;
      } else {
        const at = list.findIndex(h => h && (h.startMs || 0) < start);
        list.splice(at < 0 ? list.length : at, 0, entry);
      }
      trimHistory(list);
      histWrite(true);
      return true;
    } catch (e) {
      warn("Folding previous match session", e);
      return false;
    }
  }

  // After a reload in the same match (same code, same map, within 5 minutes) the counts carry on.
  function restore(code, map) {
    try {
      if (st._restoreDone) return false;
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (!s || s.code !== code || !(Date.now() - (s.ts || 0) < 3e5)) return false;
      if (s.map && map && s.map !== map) return false;
      const byName = nullMap();
      if (s.byName && typeof s.byName === "object" && !Array.isArray(s.byName)) {
        for (const k of Object.keys(s.byName)) {
          const r = s.byName[k];
          if (r && typeof r === "object") {
            r._ret = 1;
            r._q = 0;
            byName[k] = r;
          }
        }
      }
      st.byName = byName;
      st.matchStartMs = s.matchStartMs || Date.now();
      st.kotcScore = s.kotcScore || { 1: 0, 2: 0 };
      st.everSeenTeams = !!s.everSeenTeams;
      st.mode = s.mode || "";
      st._snapMap = nullMap();
      st._seen = [];
      st._restoreDone = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  const nameOf = (p, slot) => p.name || p.safeName || p.lw || "Player " + slot;

  // The tracker's mark on each of the game's player objects: how many of its skipped kills (trade-kills) are in a
  // record already. A player object without it hasn't been counted yet (a new player, or everyone after a reload).
  const SKIPS = "__ssbStatsSkipsCounted";

  // Adds what changed in a player's counters since the last look to their record. A player who has left keeps
  // their counters, so this works for them too.
  function count(rec, c) {
    if (!c || !c.stats) return;
    const u = 0 | c.stats.kills, f = 0 | c.stats.deaths, tk = 0 | c.totalKills, sk = 0 | c.__ssbSkippedKills;
    // A player object this record hasn't counted before (after a reload, or a player who left and came back)
    // starts from what the server sends: their kills since their last death or team switch. Those can include
    // skipped kills (below) the record already has, from that stretch (rec._skL).
    const fresh = c[SKIPS] === undefined;
    let gd = u - rec._lastK;
    if (fresh && gd > 0) gd = Math.max(0, gd - (rec._skL | 0));
    // Kills: the bigger of the scoreboard's and the lifetime counter's rise, so a counter reset (a team
    // switch) loses nothing.
    let ud = rec._lastTK == null ? 0 : tk - rec._lastTK;
    if (ud < 0 || ud > 30) ud = 0;
    const add = Math.max(gd > 0 ? gd : 0, ud);
    if (add > 0) rec.kills += add;
    else if (u < rec._lastK && rec._q) rec.kills = u;
    if (!fresh && (u < rec._lastK || (c.team || 0) !== (rec.team || 0))) rec._skL = 0;   // a team switch
    const died = f > rec._lastD;
    if (died) {
      rec.deaths += f - rec._lastD;
      rec._skL = 0;
    } else if (f < rec._lastD && rec._q) rec.deaths = f;
    // Then the kills the game left off its scoreboard, each once.
    const sd = sk - (0 | c[SKIPS]);
    if (sd > 0) {
      rec.kills += sd;
      rec._skL = (rec._skL | 0) + sd;
    }
    c[SKIPS] = sk;
    // Someone who kills or dies while we look is in this match, not left over from the last one: they keep their
    // row when they leave, even in your first minute.
    if (rec._q && !fresh && (add > 0 || sd > 0 || died)) rec._q = 0;
    rec._lastK = u;
    rec._lastD = f;
    rec._lastTK = tk;
  }

  // One more look at the players seen last time (the list keeps them after you leave a match), then the snapshot.
  // Before the last saves: leaving a match, the tab closing or going to the background, the Stats Mod turned off.
  function flush() {
    try {
      if (!st._seen || !st._seen.length) return;
      for (const [rec, c] of st._seen) count(rec, c);
      snap();
    } catch (e) { warn("Counting", e); }
  }

  function snap() {
    if (!st._snapMap) st._snapMap = nullMap();
    let si = 0;
    st.snapshot = Object.keys(st.byName).map(k => {
      const o = st.byName[k], s = st._snapMap[k] || (st._snapMap[k] = { id: si++ });
      s.name = o.name;
      s.team = o.team;
      s.isMe = o.isMe;
      s.kills = o.kills;
      s.deaths = o.deaths;
      return s;
    });
  }

  // Once a second: reads the scoreboard and adds what changed to each player's totals.
  function track() {
    if (!running || document.hidden) return;
    const read = t => {
      for (const id of t === 1 ? ["captureScoreBlue", "teamScoreNum1"] : ["captureScoreRed", "teamScoreNum2"]) {
        const n = document.getElementById(id);
        if (n) {
          const v = parseInt((n.textContent || "").trim(), 10);
          if (Number.isFinite(v)) return v;
        }
      }
      return 0;
    };
    const blue = read(1), red = read(2);
    if (blue + red > 0) st.kotcScore = { 1: blue, 2: red };

    const players = window.players, locked = !!document.pointerLockElement, playing = inGame();
    const has = playing && !!(players && players.some(p => p));
    if (has) {
      st._lastEmptyN = st._emptyN || 0;
      st._emptyN = 0;
    } else st._emptyN = (st._emptyN || 0) + 1;
    if (st._prevHadPlayers && !has) {
      st._readyForReset = true;
      // Left the game: the match ends now, and its history entry is brought up to date at once (after a last look
      // at the players, who are still in the list).
      if (!playing && st.matchStartMs) {
        st.matchEndMs = Date.now();
        st.inMatch = false;
        st.hadLock = false;
        st._prevHadPlayers = false;
        flush();
        save(true);
        return;
      }
    }
    if (has) {
      if (!(locked && st.matchStartMs && st.inMatch && !st._readyForReset)) {
        const map = mapName(), server = serverRegion(), code = net.code;
        if (!st.matchStartMs || st.gameCode !== code || st._readyForReset) {
          const codeChanged = st.gameCode !== code;
          const changed = codeChanged ||
            (st._readyForReset && st.matchEndMs && Date.now() - st.matchEndMs > 3e5) ||
            (st._readyForReset && (st._lastEmptyN || 0) >= 2 && st.map && map && st.map !== map);
          const restored = codeChanged && code && restore(code, map);
          st.matchEndMs = 0;
          st.inMatch = true;
          st.hadLock = false;
          if (changed && !restored) {
            st.matchStartMs = Date.now();
            st.byName = nullMap();
            st._snapMap = nullMap();
            st._seen = [];
            st.everSeenTeams = false;
            st.mode = "";
            st._modeTs = 0;
            st.kotcScore = { 1: 0, 2: 0 };
            st._seedQ = Date.now();
            st._synth = 0;
          } else if (!st.matchStartMs) st.matchStartMs = Date.now();
          st._readyForReset = false;
          st.gameCode = code;
          st.map = map;
          st.server = server;
          st.mode = modeNow();
        }
      }
      if (locked) {
        st.inMatch = true;
        st.hadLock = true;
        st.matchEndMs = 0;
      } else if (st.hadLock) {
        st.matchEndMs = Date.now();
        st.inMatch = false;
        st.hadLock = false;
      }
    }
    st._prevHadPlayers = has;
    if (st.inMatch) {
      // A mode only moves up (FFA, Teams, Spatula, King): a HUD that hasn't shown yet can't move it back.
      const m = modeNow(), rank = { king: 3, ctf: 2, team: 1, ffa: 0 };
      if (m && (rank[m] || 0) >= (rank[st.mode] || 0)) st.mode = m;
      if (!st.map) st.map = mapName();
      if (!st.server) st.server = serverRegion();
    }
    if (!players || !playing) return;
    if (!st.map) st.map = mapName();
    if (!st.server) st.server = serverRegion();
    if (!st.byName) st.byName = nullMap();
    if (st._seedQ && (locked || Date.now() - st._seedQ > 6e4)) st._seedQ = 0;

    // Players seen last time who have left since: the game drops them from its list, but their counters stay as
    // they were, so their last second still counts.
    for (const [rec, c] of st._seen || []) if (!players.includes(c)) count(rec, c);

    // Each slot's record: by name, or by name plus slot when two players share a name.
    const present = new Set(), rows = [];
    for (let l = 0; l < players.length; l++) {
      const c = players[l];
      if (!c || !c.stats) continue;
      const m = nameOf(c, l), team = c.team || 0;
      if (team === 1 || team === 2) st.everSeenTeams = true;
      const u = 0 | c.stats.kills, f = 0 | c.stats.deaths, tk = 0 | c.totalKills;
      const fk = m + String.fromCharCode(0) + l, bk = st.byName[m];
      let key;
      if (bk && bk._slot === l) key = m;
      else if (st.byName[fk]) key = fk;
      else if (bk) {
        const owner = players[bk._slot];
        key = owner && owner.stats && nameOf(owner, bk._slot) === m ? fk : m;
      } else key = m;
      present.add(key);
      rows.push([key, st.byName[key], l, u, f, team, m, c, fk, tk]);
    }
    const used = new Set(), seen = [];
    for (const row of rows) {
      let [key, rec, l, u, f, team, m, c, fk, tk] = row;
      if (rec && used.has(rec)) rec = undefined;
      if (!rec) {
        const b2 = st.byName[m];
        if (b2 && !used.has(b2) && b2._slot === l) {
          rec = b2;
          key = m;
        } else if (st.byName[fk] && !used.has(st.byName[fk])) {
          rec = st.byName[fk];
          key = fk;
        } else if (b2 && (used.has(b2) || (() => {
          const o2 = players[b2._slot];
          return o2 && o2.stats && nameOf(o2, b2._slot) === m;
        })())) key = fk;
        else if (b2) {
          rec = b2;
          key = m;
        }
        present.add(key);
      }
      if (!rec) {
        rec = st.byName[key] = { name: m, team, isMe: false, kills: u, deaths: f, _lastK: u, _lastD: f, _lastTK: tk, _slot: l, _q: st._seedQ ? 1 : 0 };
      }
      used.add(rec);
      seen.push([rec, c]);
      count(rec, c);
      if (rec._ret) rec._ret = 0;
      if (rec._q && !st._seedQ) rec._q = 0;
      rec._slot = l;
      rec.team = team;
      const g = vue().game;
      rec.isMe = (typeof window.myPlayerIdx === "number" && l === window.myPlayerIdx) ||
        (g && l === g.myPlayerIdx) || c.isLocalPlayer || c.me || c.isMe ||
        (c.name && g && c.name === g.myName) || rec.isMe;
      if (rec.isMe && st._meRec !== rec) {
        if (st._meRec && st._meRec.isMe) st._meRec.isMe = false;
        st._meRec = rec;
      }
    }
    st._seen = seen;
    // Players who left with nothing to their name (or seen only while joining) are dropped after 4 s.
    const now = Date.now();
    for (const k of Object.keys(st.byName)) {
      const r = st.byName[k];
      if (present.has(k)) {
        r._absentTs = 0;
        continue;
      }
      if (!r._absentTs) r._absentTs = now;
      if ((r._q || (!r.kills && !r.deaths)) && now - r._absentTs > 4e3) {
        delete st.byName[k];
        if (st._snapMap) delete st._snapMap[k];
      }
    }
    snap();
  }

  /* ---- Dialogs and toasts (Better HUD's look) ----
     confirm / prompt return Promises. Enter confirms; Esc or a click on the backdrop cancels. While a dialog is
     open its keys stay inside it, so Esc doesn't also close the game's settings and typing can't trigger keys.
     Nothing opens mid-match (pointer locked): the dialog answers as cancelled. */
  /* Theme colours. Better HUD and the themes (Cherry Blossom, Fuji Dark, Fuji Dusk, Gojo, ...) set --ssb-* colours on
     <html>; the window and dialogs take theirs from them. The --ssm-* helpers are worked out from --ssb-panel the way
     Better HUD does it, and only exist when something set it: with no theme they stay unset, so every colour falls
     back to the game's own sky blue, exactly as before. Blossom V4's own "html #ssb-stats-panel" rules still win. */
  const SSM_THEME_TOKENS = `
    #ssb-dialog-panel, #ssb-stats-panel {
      --ssm-head: oklab(from var(--ssb-panel) max(0.16, calc(l - 0.06 - clamp(0, (l - 0.5) * 100, 1) * 0.16)) calc(a * (1 + clamp(0, (l - 0.5) * 100, 1) * 0.28)) calc(b * (1 + clamp(0, (l - 0.5) * 100, 1) * 0.5)));
      --ssm-bg: var(--ssb-dialog-bg, linear-gradient(var(--ssm-head), color-mix(in srgb, var(--ssm-head) 35%, var(--ssb-panel)) 45%, var(--ssb-panel)));
      --ssm-surface: var(--ssb-surface, oklab(from var(--ssb-panel) calc(l + 0.06 + clamp(0, (l - 0.5) * 100, 1) * (1 - l)) calc(a * clamp(0, (0.5 - l) * 100, 1)) calc(b * clamp(0, (0.5 - l) * 100, 1))));
      --ssm-surface-hi: var(--ssb-surface-hi, oklab(from var(--ssb-panel) calc(l + 0.11 + clamp(0, (l - 0.5) * 100, 1) * (0.985 - l)) calc(a * (0.14 + 0.86 * clamp(0, (0.5 - l) * 100, 1))) calc(b * (0.14 + 0.86 * clamp(0, (0.5 - l) * 100, 1)))));
      --ssm-glass: var(--ssb-glass, oklab(from var(--ssb-panel) calc(l + 0.05 + clamp(0, (l - 0.5) * 100, 1) * (1 - l)) calc(a * clamp(0, (0.5 - l) * 100, 1)) calc(b * clamp(0, (0.5 - l) * 100, 1)) / calc(0.24 + 0.54 * clamp(0, (0.5 - l) * 100, 1))));
      --ssm-glass-hi: var(--ssb-glass-hi, oklab(from var(--ssb-panel) calc(l + 0.10 + clamp(0, (l - 0.5) * 100, 1) * (1 - l)) calc(a * clamp(0, (0.5 - l) * 100, 1)) calc(b * clamp(0, (0.5 - l) * 100, 1)) / calc(0.42 + 0.44 * clamp(0, (0.5 - l) * 100, 1))));
      --ssm-glass-edge: var(--ssb-glass-edge, oklab(from var(--ssb-panel) calc(0.62 + clamp(0, (l - 0.5) * 100, 1) * 0.38) calc(a * clamp(0, (0.5 - l) * 100, 1)) calc(b * clamp(0, (0.5 - l) * 100, 1)) / calc(0.22 + 0.28 * clamp(0, (0.5 - l) * 100, 1))));
      --ssm-shadow: var(--ssb-dlg-shadow, color-mix(in srgb, var(--ssm-head) 90%, transparent));
      --ssm-btn: var(--ssb-dlg-blue, var(--ssb-btn-primary, oklab(from var(--ssb-panel) max(0.24, calc(l - 0.02 - clamp(0, (l - 0.5) * 100, 1) * 0.29)) calc(a * (1 + clamp(0, (l - 0.5) * 100, 1) * 0.08)) calc(b * (1 + clamp(0, (l - 0.5) * 100, 1) * 0.35)))));
      --ssm-btn-i1: color-mix(in srgb, var(--ssm-btn) 74%, #000);
      --ssm-btn-i2: color-mix(in srgb, var(--ssm-btn) 72%, #fff);
    }
  `;
  const UI_CSS = `${SSM_THEME_TOKENS}
    #ssb-dialog-overlay { position:fixed; inset:0; z-index:2147483647; display:flex; align-items:center; justify-content:center; padding:18px; box-sizing:border-box; background:rgba(7,39,52,0.55); backdrop-filter:blur(2px); font-family:"Nunito",system-ui,sans-serif; }
    #ssb-dialog-panel { width:min(470px,100%); box-sizing:border-box; padding:16px 22px 20px; border:4px solid var(--ssb-ink, #0C576F); border-radius:10.5px; background:var(--ssm-bg, linear-gradient(#1192bc,#3ea2c7 30%,#5bb2d2 55%,#75c3de 78%,#8dd3ea)); box-shadow:0 18px 42px rgba(0,0,0,0.36); text-align:center; animation:ssb-pop-in 0.14s ease; }
    #ssb-dialog-panel * { box-sizing:border-box; font-size:inherit; letter-spacing:normal; }
    #ssb-dialog-panel .ssb-dlg-title { margin:0 0 12px; font-family:"Sigmar One",sans-serif; font-weight:normal; font-size:26px; line-height:1.15; color:#fff; text-transform:uppercase; text-shadow:var(--ssm-shadow, rgba(11,147,189,0.9)) 3px 3px 0; }
    #ssb-dialog-panel .ssb-dlg-text { margin:0 0 14px; font-size:16px; font-weight:800; line-height:1.35; color:#fff; text-shadow:rgba(0,0,0,0.3) 1px 1px 0; white-space:pre-line; overflow-wrap:anywhere; }
    #ssb-dialog-panel .ssb-dlg-input { display:block; width:100%; height:42px; margin:0; padding:0 12px; border:3px solid var(--ssb-ink, #0C576F); border-radius:8px; background:var(--ssb-surface, var(--ssb-panel, #fff)); color:var(--ssb-ink, #0C576F); font-family:"Nunito",system-ui,sans-serif; font-size:17px; font-weight:800; text-align:left; outline:none; }
    #ssb-dialog-panel .ssb-dlg-input:focus { border-color:var(--ssb-orange, #FF981F); }
    #ssb-dialog-panel .ssb-dlg-err:not(:empty) { display:inline-block; margin-top:8px; padding:4px 10px; border-radius:6px; background:#e81616; color:#fff; font-size:14px; font-weight:800; box-shadow:inset 0 -2px 0 rgba(0,0,0,0.18); }
    #ssb-dialog-panel .ssb-dlg-foot { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:18px; }
    #ssb-dialog-panel .ssb-dlg-btn { min-width:120px; height:44px; margin:0; padding:0 20px; border:4px solid var(--b); border-radius:8.4px; background:var(--c); color:#fff; font-family:"Nunito",system-ui,sans-serif; font-size:18px; font-weight:800; cursor:pointer; text-shadow:rgba(0,0,0,0.3) 2px 2px 0; box-shadow:rgba(11,147,189,0.5) 3.4px 3.4px 0 0, var(--i1) -2.1px -3.2px 2.1px 0 inset, var(--i2) 0 3.2px 4.2px 0 inset; transition:filter 0.1s, transform 0.1s; }
    #ssb-dialog-panel .ssb-dlg-btn:hover { filter:brightness(1.08); }
    #ssb-dialog-panel .ssb-dlg-btn:active { transform:translateY(2px); }
    #ssb-dialog-panel .ssb-dlg-btn:focus-visible { outline:3px solid #fff; outline-offset:2px; }
    #ssb-dialog-panel .ssb-dlg-green { --c:#13ba65; --b:#046306; --i1:#0e8c4c; --i2:#87ddbb; }
    #ssb-dialog-panel .ssb-dlg-red { --c:#e81616; --b:#881a1a; --i1:#d11414; --i2:#e29092; }
    #ssb-dialog-panel .ssb-dlg-blue { --c:var(--ssm-btn, #0b93bd); --b:var(--ssb-ink, #0C576F); --i1:var(--ssm-btn-i1, #086e8d); --i2:var(--ssm-btn-i2, #00ade6); }
    #ssb-toast-stack { position:fixed; top:14px; left:0; right:0; z-index:2147483647; display:flex; flex-direction:column; align-items:center; gap:8px; pointer-events:none; font-family:"Nunito",system-ui,sans-serif; }
    #ssb-toast-stack * { font-size:inherit; letter-spacing:normal; }
    #ssb-toast-stack .ssb-toast { pointer-events:auto; cursor:pointer; max-width:min(540px,92vw); box-sizing:border-box; padding:10px 16px; border:3px solid var(--ssb-blue, #0E7697); border-radius:10px; background:var(--ssb-panel, #8ED9E8); color:var(--ssb-ink, #0C576F); font-size:15px; font-weight:800; line-height:1.3; text-align:center; white-space:pre-line; box-shadow:0 8px 22px rgba(0,0,0,0.3); animation:ssb-toast-in 0.16s ease; transition:opacity 0.2s; }
    #ssb-toast-stack .ssb-toast-success .ssb-toast-text::before { content:"\\2713"; display:inline-block; width:20px; height:20px; margin-right:8px; border-radius:50%; background:#13ba65; color:#fff; font-size:13px; line-height:20px; text-align:center; vertical-align:1px; }
    #ssb-toast-stack .ssb-toast-error { background:#ffe1e1; border-color:var(--ssb-red, #d82727); color:#8a1414; }
    #ssb-toast-stack .ssb-toast-out { opacity:0; }
    @keyframes ssb-pop-in { from { opacity:0; transform:scale(0.96); } to { opacity:1; transform:none; } }
    @keyframes ssb-toast-in { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:none; } }
    @media (prefers-reduced-motion: reduce) { #ssb-dialog-panel, #ssb-toast-stack .ssb-toast { animation:none; } }
  `;

  let toastStack = null;
  function toast(text, o = {}) {
    if (!document.body) return null;
    addStyle("ssm-ui-style", UI_CSS);
    if (!toastStack) {
      toastStack = el("div");
      toastStack.id = "ssb-toast-stack";
      toastStack.setAttribute("role", "status");
      toastStack.setAttribute("aria-live", "polite");
    }
    document.body.appendChild(toastStack);   // again, so it sits above a dialog opened since
    const t = el("div", "ssb-toast" + (o.type ? " ssb-toast-" + o.type : ""));
    t.appendChild(el("div", "ssb-toast-text", text));
    let gone = false;
    const close = () => {
      if (gone) return;
      gone = true;
      t.classList.add("ssb-toast-out");
      setTimeout(() => t.remove(), 220);
    };
    t.addEventListener("click", close);
    toastStack.appendChild(t);
    while (toastStack.children.length > 4) toastStack.firstElementChild.remove();
    setTimeout(close, o.ms || (o.type === "error" ? 6500 : 3200));
    return t;
  }

  // Swallows the next keyup of a key just used (within 1.5 s), so it doesn't reach the game: the game closes
  // Settings on an Esc keyup.
  function eatKeyUp(key) {
    const k = String(key).toLowerCase();
    const f = e => {
      if (String(e.key).toLowerCase() !== k) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      done();
    };
    const done = () => {
      window.removeEventListener("keyup", f, true);
      clearTimeout(tm);
    };
    const tm = setTimeout(done, 1500);
    window.addEventListener("keyup", f, true);
  }

  let dialogOpen = null;
  function dialog(o) {
    return new Promise(resolve => {
      if (!document.body || document.pointerLockElement) {
        resolve(o.cancel);
        return;
      }
      if (dialogOpen) dialogOpen(dialogOpen.cancelValue);   // one at a time
      addStyle("ssm-ui-style", UI_CSS);
      applyScale();
      const prevFocus = document.activeElement;
      const ov = el("div");
      ov.id = "ssb-dialog-overlay";
      const panel = el("div");
      panel.id = "ssb-dialog-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.setAttribute("aria-label", o.title || "Stats Mod");
      panel.appendChild(el("h2", "ssb-dlg-title", o.title || "Stats Mod"));
      if (o.text) panel.appendChild(el("p", "ssb-dlg-text", o.text));
      let input = null, err = null;
      if (o.input) {
        input = el("input", "ssb-dlg-input");
        input.type = "text";
        input.setAttribute("aria-label", o.input.label || o.title || "Name");
        input.setAttribute("aria-describedby", "ssb-dialog-error");
        input.spellcheck = false;
        input.autocomplete = "off";
        input.value = o.input.value == null ? "" : String(o.input.value);
        if (o.input.maxLength) input.maxLength = o.input.maxLength;
        panel.appendChild(input);
        err = el("div", "ssb-dlg-err");
        err.id = "ssb-dialog-error";
        err.setAttribute("role", "alert");
        panel.appendChild(err);
        input.addEventListener("input", () => {
          err.textContent = "";
          input.removeAttribute("aria-invalid");
        });
      }
      const foot = el("div", "ssb-dlg-foot");
      let primary = null;
      for (const b of o.buttons || []) {
        const btn = el("button", "ssb-dlg-btn ssb-dlg-" + (b.kind || "blue"), b.label);
        btn.type = "button";
        btn.addEventListener("click", () => {
          sound("ui_click");
          press(b);
        });
        if (b.primary) primary = btn;
        foot.appendChild(btn);
      }
      panel.appendChild(foot);
      ov.appendChild(panel);

      let done = false;
      function finish(v) {
        if (done) return;
        done = true;
        window.removeEventListener("keydown", onKey, true);
        window.removeEventListener("keyup", swallow, true);
        window.removeEventListener("keypress", swallow, true);
        ov.remove();
        if (dialogOpen === finish) dialogOpen = null;
        try {
          if (prevFocus && prevFocus.isConnected && prevFocus.focus) prevFocus.focus({ preventScroll: true });
        } catch (e) { /* nothing to go back to */ }
        resolve(v);
      }
      finish.cancelValue = o.cancel;
      dialogOpen = finish;
      function press(b) {
        if (b.input) {
          const v = input.value, msg = o.input.validate ? o.input.validate(v) : "";
          if (msg) {
            err.textContent = msg;
            input.setAttribute("aria-invalid", "true");
            input.focus();
            return;
          }
          finish(v);
          return;
        }
        finish(b.value);
      }
      function swallow(e) { e.stopPropagation(); }
      function onKey(e) {
        e.stopPropagation();
        if (e.key === "Escape") {
          e.preventDefault();
          eatKeyUp("Escape");
          finish(o.cancel);
        } else if (e.key === "Enter" && !e.isComposing) {
          e.preventDefault();
          eatKeyUp("Enter");
          const f = document.activeElement;
          if (f && f.tagName === "BUTTON" && panel.contains(f)) f.click();
          else if (primary) primary.click();
        } else if (e.key === "Tab") {
          e.preventDefault();
          const list = [...panel.querySelectorAll("input:not(:disabled), button:not(:disabled)")];
          const i = list.indexOf(document.activeElement);
          const next = list[i < 0 ? (e.shiftKey ? list.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + list.length) % list.length];
          if (next) next.focus();
        }
      }
      window.addEventListener("keydown", onKey, true);
      window.addEventListener("keyup", swallow, true);
      window.addEventListener("keypress", swallow, true);
      let downOnBackdrop = false;
      ov.addEventListener("mousedown", e => { downOnBackdrop = e.target === ov; });
      ov.addEventListener("click", e => { if (e.target === ov && downOnBackdrop) finish(o.cancel); });
      document.body.appendChild(ov);
      sound("ui_popupopen");
      if (input) {
        input.focus();
        input.select();
      } else if (primary) primary.focus();
    });
  }
  const confirmBox = o => dialog({
    title: o.title, text: o.text, cancel: false,
    buttons: [{ label: "Cancel", kind: "blue", value: false }, { label: o.ok || "OK", kind: o.danger ? "red" : "green", value: true, primary: true }],
  });
  const promptBox = o => dialog({
    title: o.title, text: o.text, cancel: null,
    input: { value: o.value, maxLength: o.maxLength },
    buttons: [{ label: "Cancel", kind: "blue", value: null }, { label: o.ok || "OK", kind: "green", input: true, primary: true }],
  });

  /* ---- The stats window: the live match, Match History, and a saved match ---- */
  const fmtSecs = s => {
    if (!s || s < 1) return "0s";
    const m = Math.floor(s / 60), r = s % 60;
    return m ? `${m}m ${r}s` : `${r}s`;
  };
  const regionName = r => r ? REGIONS[String(r).toLowerCase().trim()] || r : "-";
  const kdr = (k, d) => ((+k || 0) / Math.max(1, +d || 0)).toFixed(2);
  const modeName = m => MODES[m] || m || "";
  // "Oct 8 · 13:57" (with the year when it isn't this year), or just the time.
  function when(ms, timeOnly) {
    if (!ms) return "-";
    const s = new Date(ms), p = n => String(n).padStart(2, "0"), t = p(s.getHours()) + ":" + p(s.getMinutes());
    if (timeOnly) return t;
    return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][s.getMonth()] + " " + s.getDate() +
      (s.getFullYear() !== new Date().getFullYear() ? ", " + s.getFullYear() : "") + " · " + t;
  }
  const dateStr = ms => {
    const s = new Date(ms), p = n => String(n).padStart(2, "0");
    return s.getFullYear() + "-" + p(s.getMonth() + 1) + "-" + p(s.getDate());
  };
  const matchLen = h => h && h.startMs && h.endMs ? fmtSecs(Math.floor((h.endMs - h.startMs) / 1000)) : "";
  const liveMe = () => (st.snapshot || []).find(p => p && p.isMe) || { kills: 0, deaths: 0 };
  const liveDur = () => fmtSecs(Math.floor(((st.matchEndMs || Date.now()) - st.matchStartMs) / 1000));
  // In a game right now (playing or paused): the game has players and the match hasn't been left.
  function isLive() {
    const p = window.players;
    return !!st.matchStartMs && !st._readyForReset && inGame() && !!(p && p.some && p.some(x => x));
  }

  // Return shallow copies with other players masked as "Player 1", "Player 2", ... in scoreboard order, keeping
  // the user's own row intact and never mutating saved history.
  function aliasedPlayers(list, mode) {
    const all = (list || []).filter(p => p && typeof p === "object");
    const t = { 1: [], 2: [], 0: [] };
    const alias = new Map();
    for (const p of all) t[mode !== "ffa" && (p.team === 1 || p.team === 2) ? p.team : 0].push(p);
    for (const a of Object.values(t)) a.sort((x, y) => (+y.kills || 0) - (+x.kills || 0) || (+x.deaths || 0) - (+y.deaths || 0));
    let n = 0;
    for (const p of t[1].concat(t[2], t[0])) {
      if (!p.isMe) alias.set(p, "Player " + ++n);
    }
    return (list || []).map(p => alias.has(p) ? { ...p, name: alias.get(p) } : p);
  }
  function hideNamesBtn() {
    const on = !!saved.hideNames;
    return `<button type="button" class="ssb-btn ssb-ico" data-act="hidenames" aria-pressed="${on}" data-tooltip="Hide Other Players' Names: ${on ? "On" : "Off"}" aria-label="Hide Other Players' Names"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button>`;
  }

  // One team's card: its name, player count (and the King of the Coop score), then # / Player / K / D / KDR.
  function teamCard(title, cls, players, mode, team, kotc) {
    const rows = players.map((p, i) =>
      `<tr${p.isMe ? ' class="ssb-me" data-me="1"' : ""}><td class="ssb-rank">${i + 1}</td><td class="ssb-name">${esc(p.name || "Player")}</td><td>${+p.kills || 0}</td><td>${+p.deaths || 0}</td><td>${kdr(p.kills, p.deaths)}</td></tr>`
    ).join("") || `<tr><td class="ssb-none" colspan="5">No players</td></tr>`;
    const score = mode === "king" && (team === 1 || team === 2) ? `<span class="ssb-team-score">Score ${+(kotc && kotc[team]) || 0}</span>` : "";
    return `<section class="ssb-team ${cls}"><div class="ssb-team-hdr"><span class="ssb-team-name">${title}</span><span class="ssb-team-info">${players.length} ${players.length === 1 ? "player" : "players"}</span>${score}</div><table><colgroup><col class="ssb-c-rank"><col><col class="ssb-c-n"><col class="ssb-c-n"><col class="ssb-c-kdr"></colgroup><thead><tr><th>#</th><th>Player</th><th>K</th><th>D</th><th>KDR</th></tr></thead><tbody>${rows}</tbody></table></section>`;
  }
  // Blue and Red side by side when either team has players, anyone without a team in a full-width card below.
  // Sorted by kills, then fewer deaths.
  function teamsHtml(list, mode, empty, kotc) {
    const shown = saved.hideNames ? aliasedPlayers(list, mode) : list;
    const t = { 1: [], 2: [], 0: [] };
    for (const p of shown || []) if (p && typeof p === "object") t[mode !== "ffa" && (p.team === 1 || p.team === 2) ? p.team : 0].push(p);
    for (const a of Object.values(t)) a.sort((x, y) => (+y.kills || 0) - (+x.kills || 0) || (+x.deaths || 0) - (+y.deaths || 0));
    const teams = t[1].length || t[2].length;
    let out = teams ? teamCard("Blue Team", "ssb-team-blue", t[1], mode, 1, kotc) + teamCard("Red Team", "ssb-team-red", t[2], mode, 2, kotc) : "";
    if (t[0].length) out += teamCard(teams ? "Other Players" : "Players", "ssb-team-ffa", t[0], mode, 0, kotc);
    return out ? `<div class="ssb-cols">${out}</div>` : `<div class="ssb-empty">${empty}</div>`;
  }
  const ICONS = {
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    copytext: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
    clearhist: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  };
  const iconBtn = (act, label, cls) =>
    `<button type="button" class="ssb-btn ssb-ico${cls ? " " + cls : ""}" data-act="${act}" data-tooltip="${label}" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[act === "backhist" ? "back" : act]}</svg></button>`;
  const chipsHtml = (strong, rest) =>
    strong.filter(Boolean).map(c => `<span class="ssb-chip ssb-chip-strong">${c}</span>`).join("") +
    rest.filter(Boolean).map(c => `<span class="ssb-chip">${c}</span>`).join("");
  // The frame: chips, then the icon buttons (.ssb-noimg: left out of the pictures), then the body.
  const shell = (name, tools, body, chips) =>
    `<div id="ssb-stats-panel" class="ssb-v-${name}"><div class="ssb-head"><div class="ssb-chips">${chips || ""}</div><div class="ssb-actions ssb-noimg">${tools}</div></div><div class="ssb-body">${body}</div></div>`;

  const view = { filter: { mode: "", map: "" }, top: 0, key: null, retFocus: null, tick: 0, busy: false };

  function wire(ov, name, label, focus, match) {
    showOverlay(ov, label, focus);
    const on = (sel, fn) => {
      const b = ov.querySelector(sel);
      if (b) b.onclick = fn;
    };
    on('[data-act="close"]', () => {
      sound("ui_toggletab");
      closeOverlay();
    });
    on('[data-act="backhist"]', () => {
      const k = view.key;
      sound("ui_toggletab");
      openHistory(name === "live" ? ".ssb-hr-live > .ssb-hr-open" : k ? rowOpenSel(k[0], k[1]) : null, view.top);
    });
    on('[data-act="copy"]', copyImage);
    on('[data-act="copytext"]', () => copyMatchText(name === "live" ? liveMatchObj() : match, name === "live"));
    on('[data-act="download"]', downloadImage);
    on('[data-act="hidenames"]', () => {
      sound("ui_click");
      saved.hideNames = !saved.hideNames;
      try { localStorage.setItem(HIDE_NAMES_KEY, JSON.stringify(saved.hideNames)); } catch (e) { warn("Saving privacy setting", e); }
      copySplit = null;
      if (name === "live") openLive('[data-act="hidenames"]');
      else if (name === "match" && match) openMatch(match, '[data-act="hidenames"]');
      toast(saved.hideNames ? "Other players' names are hidden as Player 1, Player 2 and so on." : "Everyone's names are shown again.");
    });
  }
  const rowSel = (code, start) => '.ssb-hist-row[data-code="' + CSS.escape(code) + '"][data-start="' + CSS.escape(start) + '"]';
  const rowOpenSel = (code, start) => rowSel(code, start) + " > .ssb-hr-open";

  // Once a second while the window is open: the match time, and the live row's K / D.
  function startViewTick() {
    clearInterval(view.tick);
    view.tick = setInterval(() => {
      if (document.hidden) return;
      const ov = document.getElementById("ssb-stats-overlay");
      if (!ov || !ov.classList.contains("open")) {
        stopViewTick();
        return;
      }
      if (!st.matchStartMs) return;
      for (const t of ov.querySelectorAll(".ssb-dur")) t.textContent = liveDur();
      const kd = ov.querySelector(".ssb-live-kd");
      if (kd && kd.children.length > 1) {
        const m = liveMe(), k = +m.kills || 0, d = +m.deaths || 0;
        kd.children[0].textContent = k + " / " + d;
        kd.children[1].textContent = "KDR " + kdr(k, d);
      }
    }, 1000);
  }
  function stopViewTick() {
    clearInterval(view.tick);
    view.tick = 0;
  }

  // The overlay is made once. A click outside an open dropdown only closes the dropdown; a click on the backdrop
  // (that also started there) or Esc closes the window.
  function overlay() {
    addStyle("ssm-ui-style", UI_CSS);
    addStyle("ssm-stats-style", STATS_CSS);
    addStyle("ssm-scale-style", SCALE_CSS);
    applyScale();
    let ov = document.getElementById("ssb-stats-overlay");
    if (ov) return ov;
    ov = el("div");
    ov.id = "ssb-stats-overlay";
    let eat = false, downOnBackdrop = false;
    ov.addEventListener("pointerdown", e => {
      downOnBackdrop = e.target === ov;
      const dd = ov.querySelector(".ssb-dd.ssb-open");
      eat = !!dd && !dd.contains(e.target);
      if (eat) ddClose(dd, true);
    }, true);
    ov.addEventListener("pointerup", () => { if (eat) setTimeout(() => { eat = false; }, 0); }, true);
    ov.addEventListener("click", e => {
      if (eat) {
        eat = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.target === ov && downOnBackdrop) {
        sound("ui_toggletab");
        closeOverlay();
      }
    }, true);
    ov.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      eatKeyUp("Escape");
      const dd = ov.querySelector(".ssb-dd.ssb-open");
      if (dd) ddClose(dd, true, true);
      else {
        sound("ui_toggletab");
        closeOverlay();
      }
    });
    document.body.appendChild(ov);
    return ov;
  }

  // The window is a modal dialog: focus moves into it (not while playing: the game keeps the keyboard), Esc closes
  // it, and focus goes back to where it was.
  function showOverlay(ov, label, focus) {
    const fresh = !ov.classList.contains("open");
    if (fresh) view.retFocus = document.activeElement;
    ov.classList.add("open");
    const p = ov.querySelector("#ssb-stats-panel");
    if (!p) return;
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-modal", "true");
    p.setAttribute("aria-label", label);
    p.tabIndex = -1;
    if (fresh) {
      p.classList.add("ssb-in");
      setTimeout(() => p.classList.remove("ssb-in"), 260);
    }
    if (document.pointerLockElement) return;
    const f = focus && ov.querySelector(focus);
    if (f) f.focus({ preventScroll: true });
    else if (!p.contains(document.activeElement)) p.focus({ preventScroll: true });
  }
  function closeOverlay() {
    const ov = document.getElementById("ssb-stats-overlay"), wasOpen = !!ov && ov.classList.contains("open");
    if (ov) ov.classList.remove("open");
    stopViewTick();
    tipHide();
    const rf = view.retFocus;
    view.retFocus = null;
    if (wasOpen && rf && rf !== document.body && rf.isConnected && rf.focus && !document.pointerLockElement) rf.focus({ preventScroll: true });
  }
  const isOpen = () => !!document.getElementById("ssb-stats-overlay")?.classList.contains("open");
  // Esc closes the window even when the keyboard isn't in it (it was opened while playing, say). With the keyboard
  // in it, the window's own handler does this.
  function onEscape(e) {
    if (e.key !== "Escape" || dialogOpen || document.pointerLockElement || !isOpen()) return;
    const ov = document.getElementById("ssb-stats-overlay");
    if (ov.contains(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    eatKeyUp("Escape");
    const dd = ov.querySelector(".ssb-dd.ssb-open");
    if (dd) ddClose(dd, true, true);
    else {
      sound("ui_toggletab");
      closeOverlay();
    }
  }

  // The live match: from the key in a game, or from its row in Match History.
  function openLive(focus) {
    const ov = overlay();
    track();
    if (!ov.classList.contains("open")) view.top = 0;
    const mode = st.mode || modeNow(), on = !!st.matchStartMs;
    const chips = chipsHtml(
      [esc(st.gameCode || "Live Match"), on && when(st.matchStartMs, true), on && dateStr(st.matchStartMs)],
      [esc(st.map || ""), st.server && esc(regionName(st.server)), esc(modeName(mode)), on && `<span class="ssb-dur">${liveDur()}</span>`]);
    ov.innerHTML = shell("live",
      iconBtn("backhist", "Match History") + iconBtn("copy", "Copy Image") + iconBtn("copytext", "Copy as Text") +
      iconBtn("download", "Download") + hideNamesBtn() + iconBtn("reset", "Reset Live Stats", "ssb-danger") + iconBtn("close", "Close", "ssb-danger"),
      teamsHtml(st.snapshot, mode, "No player data yet. Join a match and the scoreboard shows up here.", st.kotcScore), chips);
    wire(ov, "live", "Live match", focus);
    ov.querySelector('[data-act="reset"]').onclick = resetLive;
    startViewTick();
  }

  // The mode / map filters: a dropdown that works like the game's Game Mode list. Arrows / Home / End move, Enter
  // or Space picks, Esc or Tab closes.
  function ddHtml(key, allText, cur, values, label) {
    const text = v => v ? esc(label ? label(v) : v) : allText, name = key === "mode" ? "Mode" : "Map";
    return `<div class="ssb-dd" data-dd="${key}"><button type="button" class="ssb-dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="${name}: ${text(cur)}"><span class="ssb-dd-val">${text(cur)}</span><svg class="ssb-dd-car" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="ssb-dd-list" role="listbox" aria-label="${name}">${["", ...values].map(v => `<div class="ssb-dd-opt" role="option" tabindex="-1" data-v="${esc(v)}" aria-selected="${v === cur}">${text(v)}</div>`).join("")}</div></div>`;
  }
  function ddOpen(dd) {
    const b = dd.querySelector(".ssb-dd-btn"), list = dd.querySelector(".ssb-dd-list");
    const cur = dd.querySelector('.ssb-dd-opt[aria-selected="true"]') || dd.querySelector(".ssb-dd-opt");
    dd.classList.add("ssb-open");
    if (b) b.setAttribute("aria-expanded", "true");
    sound("ui_toggletab");
    if (cur) {
      if (list) list.scrollTop = Math.max(0, cur.offsetTop - (list.clientHeight - cur.offsetHeight) / 2);
      cur.focus({ preventScroll: true });
    }
  }
  function ddClose(dd, withSound, focusBtn) {
    if (!dd || !dd.classList.contains("ssb-open")) return;
    dd.classList.remove("ssb-open");
    const b = dd.querySelector(".ssb-dd-btn");
    if (b) {
      b.setAttribute("aria-expanded", "false");
      if (focusBtn) b.focus({ preventScroll: true });
    }
    if (withSound) sound("ui_toggletab");
  }
  function ddWire(root, onPick) {
    for (const dd of root.querySelectorAll(".ssb-dd")) {
      const b = dd.querySelector(".ssb-dd-btn"), opts = () => [...dd.querySelectorAll(".ssb-dd-opt")];
      const pick = o => {
        const v = o.getAttribute("data-v") || "", same = o.getAttribute("aria-selected") === "true";
        sound("ui_onchange");
        ddClose(dd, true, same);
        if (!same) onPick(dd.getAttribute("data-dd"), v);
      };
      b.onclick = e => {
        e.preventDefault();
        if (dd.classList.contains("ssb-open")) {
          ddClose(dd, true);
          return;
        }
        for (const o of root.querySelectorAll(".ssb-dd.ssb-open")) ddClose(o, false);
        ddOpen(dd);
      };
      dd.querySelector(".ssb-dd-list").onclick = e => {
        const o = e.target.closest(".ssb-dd-opt");
        if (o) pick(o);
      };
      dd.onkeydown = e => {
        const list = opts(), i = list.indexOf(document.activeElement);
        const go = n => { const o = list[Math.max(0, Math.min(list.length - 1, n))]; if (o) o.focus(); };
        if (!dd.classList.contains("ssb-open")) {
          if (e.target === b && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            ddOpen(dd);
          }
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          eatKeyUp("Escape");
          ddClose(dd, true, true);
        } else if (e.key === "Tab") ddClose(dd, true);
        else if (e.key === "ArrowDown") {
          e.preventDefault();
          go(i + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          go(i < 0 ? list.length - 1 : i - 1);
        } else if (e.key === "Home") {
          e.preventDefault();
          go(0);
        } else if (e.key === "End") {
          e.preventDefault();
          go(list.length - 1);
        } else if ((e.key === "Enter" || e.key === " ") && i >= 0) {
          e.preventDefault();
          pick(list[i]);
        }
      };
    }
  }

  async function resetLive() {
    if (!(await confirmBox({ title: "Reset Stats", text: "Reset the tracked kills / deaths / KDR for this match?", ok: "Reset", danger: true }))) return;
    // The match so far keeps its history entry, brought up to date first. The kills the game skipped in each
    // player's life so far (_skL) carry over: after a reload the server's count may have them.
    flush();
    save(true);
    const was = new Map((st._seen || []).map(([rec, c]) => [c, rec]));
    const pl = window.players || [];
    st.byName = nullMap();
    st._snapMap = nullMap();
    st.snapshot = [];
    const seen = [];
    for (let i = 0; i < pl.length; i++) {
      const c = pl[i];
      if (!c || !c.stats) continue;
      const m = nameOf(c, i), key = st.byName[m] ? m + String.fromCharCode(0) + i : m, old = was.get(c);
      st.byName[key] = { name: m, team: c.team || 0, isMe: false, kills: 0, deaths: 0, _lastK: 0 | c.stats.kills, _lastD: 0 | c.stats.deaths, _lastTK: 0 | c.totalKills, _slot: i, _skL: old ? old._skL | 0 : 0 };
      c[SKIPS] = 0 | c.__ssbSkippedKills;
      seen.push([st.byName[key], c]);
    }
    st._seen = seen;
    st._meRec = null;
    st.matchStartMs = Date.now();
    st.matchEndMs = 0;
    st.kotcScore = { 1: 0, 2: 0 };
    sound("ui_click");
    if (isOpen()) openLive();
    else track();
  }

  // Match History: the saved matches, with the match being played as the first row.
  function openHistory(focus, top) {
    const ov = overlay();
    const all = hist().filter(h => h && typeof h === "object"), flt = view.filter;
    const live = isLive(), lCode = st.gameCode || st._synth || "", lMode = st.mode || modeNow() || "", lMap = st.map || "";
    // The saved entry of the match being played: the live row stands in for it.
    const isCur = h => live && h.code === lCode && Math.abs((h.startMs || 0) - st.matchStartMs) < 15e3;
    const cur = all.find(isCur);
    if (flt.mode && !all.some(h => h.mode === flt.mode) && !(live && lMode === flt.mode)) flt.mode = "";
    if (flt.map && !all.some(h => h.map === flt.map) && !(live && lMap === flt.map)) flt.map = "";
    const fits = (mo, ma) => (!flt.mode || mo === flt.mode) && (!flt.map || ma === flt.map);
    const shown = all.filter(h => fits(h.mode, h.map)), showLive = live && fits(lMode, lMap);
    const me = h => (h.players || []).find(p => p && p.isMe) || { kills: 0, deaths: 0 };
    // Rows are known by code + start time: the same code can be in several saved matches.
    const keyOf = h => `data-code="${esc(h.code || "")}" data-start="${esc(String(h.startMs || ""))}"`;
    let sk = 0, sd = 0;
    for (const h of shown) {
      const m = me(h);
      sk += +m.kills || 0;
      sd += +m.deaths || 0;
    }
    const part = shown.length !== all.length, games = n => n + " " + (n === 1 ? "game" : "games");
    const lim = historyLimit();
    const limitText = lim ? "last " + lim + " kept" : "all kept";
    const chips = `<span class="ssb-head-name">Match History</span>` + (all.length
      ? chipsHtml([], [part ? shown.length + " of " + all.length + " games" : games(all.length) + " &middot; " + limitText, sk + " / " + sd]) +
        `<span class="ssb-chip ssb-chip-strong">KDR ${kdr(sk, sd)}</span>`
      : "");
    const modes = [...new Set([...all.map(h => h.mode), live && lMode].filter(Boolean).map(String))];
    const maps = [...new Set([...all.map(h => h.map), live && lMap].filter(Boolean).map(String))].sort();
    const lm = liveMe(), lk = +lm.kills || 0, ld = +lm.deaths || 0;
    const liveRow = showLive
      ? `<div class="ssb-hist-row ssb-hr-live" role="listitem" data-live="1"><button type="button" class="ssb-hr-open" aria-label="${esc("Open current match, " + (lMap || "unknown map") + ", playing now")}"></button><div class="ssb-hr-main"><div class="ssb-hr-name">${esc((cur && cur.label) || st.gameCode || "Current match")}</div><div class="ssb-hr-sub">${[cur && cur.label && st.gameCode, lMap, modeName(lMode), st.server && regionName(st.server)].filter(Boolean).map(esc).join(" &middot; ") || "&nbsp;"}</div></div><div class="ssb-hr-when"><div class="ssb-hr-info"><div class="ssb-hr-strong">Playing now</div><div class="ssb-hr-sub ssb-dur">${liveDur()}</div></div></div><div class="ssb-hr-kd ssb-live-kd"><div class="ssb-hr-strong">${lk} / ${ld}</div><div class="ssb-hr-sub">KDR ${kdr(lk, ld)}</div></div></div>`
      : "";
    const rowItems = liveRow + shown.filter(h => !isCur(h)).map(h => {
      const m = me(h), k = +m.kills || 0, d = +m.deaths || 0, len = matchLen(h), name = h.label || h.code || "-";
      const meta = [h.label && h.code, h.map, modeName(h.mode), h.server && regionName(h.server)].filter(Boolean).map(esc).join(" &middot; ");
      return `<div class="ssb-hist-row" role="listitem" ${keyOf(h)}><button type="button" class="ssb-hr-open" aria-label="${esc("Open match: " + name + ", " + (h.map || "unknown map") + ", " + k + " kills, " + d + " deaths")}"></button><div class="ssb-hr-main"><div class="ssb-hr-name">${esc(name)}</div><div class="ssb-hr-sub">${meta || "&nbsp;"}</div></div><div class="ssb-hr-when"><div class="ssb-hr-info"><div class="ssb-hr-strong">${esc(when(h.startMs))}</div><div class="ssb-hr-sub">${len || "&nbsp;"}</div></div><div class="ssb-hr-acts"><button type="button" class="ssb-hist-abtn ssb-link" data-hact="rename" ${keyOf(h)} aria-label="${esc("Rename " + name)}">Rename</button><button type="button" class="ssb-hist-abtn ssb-link ssb-danger" data-hact="del" ${keyOf(h)} aria-label="${esc("Delete " + name)}">Delete</button></div></div><div class="ssb-hr-kd"><div class="ssb-hr-strong">${k} / ${d}</div><div class="ssb-hr-sub">KDR ${kdr(k, d)}</div></div></div>`;
    }).join("");
    const rows = rowItems
      ? `<div class="ssb-hist-rows" role="list" aria-label="Matches">${rowItems}</div>`
      : `<div class="ssb-empty">${all.length ? "No saved matches fit these filters." : "No games recorded yet. Finish a match and it shows up here."}</div>`;
    const body = (all.length
      ? `<div class="ssb-filters">${ddHtml("mode", "All modes", flt.mode, modes, modeName)}${ddHtml("map", "All maps", flt.map, maps)}<span class="ssb-fx"><button type="button" class="ssb-btn ssb-sm" data-act="exjson" data-tooltip="Download the matches shown as JSON">JSON</button><button type="button" class="ssb-btn ssb-sm" data-act="excsv" data-tooltip="Download the matches shown as a spreadsheet (CSV)">CSV</button></span></div>`
      : "") + (all.length || showLive ? `<div class="ssb-colhd" aria-hidden="true"><span>Match</span><span>Played</span><span>K / D</span></div>` : "") +
      `<div class="ssb-hist-list">${rows}</div>`;
    const importControl = '<button type="button" class="ssb-btn ssb-sm" data-act="imjson">Import JSON</button>' +
      '<input type="file" accept=".json,application/json" data-stats-import-file hidden>';
    ov.innerHTML = shell("hist", importControl +
      (all.length ? iconBtn("clearhist", "Clear History", "ssb-danger") : "") + iconBtn("close", "Close", "ssb-danger"), body, chips);
    const list = ov.querySelector(".ssb-hist-list"), keep = () => list && list.isConnected ? list.scrollTop : 0;
    const on = (sel, fn) => {
      const b = ov.querySelector(sel);
      if (b) b.onclick = fn;
    };
    if (top && list) list.scrollTop = top;
    wire(ov, "hist", "Match history", focus);
    wireHistoryImport(ov, keep);
    on('[data-act="clearhist"]', async () => {
      if (await confirmBox({ title: "Clear History", text: "Delete every match in your saved history?", ok: "Clear", danger: true })) {
        histSet([]);
        openHistory();
      }
    });
    on('[data-act="exjson"]', () => exportHistory(shown, "json"));
    on('[data-act="excsv"]', () => exportHistory(shown, "csv"));
    ddWire(ov, (key, v) => {
      flt[key] = v;
      openHistory('[data-dd="' + key + '"] .ssb-dd-btn');
    });
    const same = node => x => x && x.code === (node.getAttribute("data-code") || "") && String(x.startMs || "") === (node.getAttribute("data-start") || "");
    const open = row => {
      if (row.hasAttribute("data-live")) {
        view.top = keep();
        sound("ui_toggletab");
        openLive('[data-act="backhist"]');
        return;
      }
      const h = shown.find(same(row));
      if (!h) return;
      view.top = keep();
      view.key = [row.getAttribute("data-code") || "", row.getAttribute("data-start") || ""];
      sound("ui_toggletab");
      openMatch(h);
    };
    for (const row of ov.querySelectorAll(".ssb-hist-row")) {
      row.onclick = e => {
        if (e.target && e.target.closest && e.target.closest(".ssb-hist-abtn")) return;
        open(row);
      };
      const openBtn = row.querySelector(":scope > .ssb-hr-open");
      if (openBtn) {
        openBtn.onclick = e => {
          e.stopPropagation();
          open(row);
        };
      }
    }
    for (const b of ov.querySelectorAll(".ssb-hist-abtn")) {
      b.onclick = async e => {
        e.stopPropagation();
        const act = b.getAttribute("data-hact"), x = hist().find(same(b));
        if (!x) return;
        if (act === "del") {
          if (!(await confirmBox({ title: "Delete Match", text: "Delete this match from your history?", ok: "Delete", danger: true }))) return;
          const t = keep(), H = hist(), i = H.findIndex(same(b));
          if (i >= 0) {
            H.splice(i, 1);
            histSet(H);
          }
          openHistory(null, t);
        } else if (act === "rename") {
          let name = await promptBox({ title: "Rename Match", text: "Leave it blank to show the match code again.", value: x.label || x.code || "", ok: "Save", maxLength: 60 });
          if (name == null) return;
          const t = keep(), H = hist(), i = H.findIndex(same(b));
          if (i >= 0) {
            name = name.trim();
            if (name) H[i].label = name;
            else delete H[i].label;
            histSet(H);
          }
          openHistory(rowOpenSel(b.getAttribute("data-code") || "", b.getAttribute("data-start") || ""), t);
        }
      };
    }
    if (showLive) startViewTick();
  }

  // The matches shown (after the filters) as JSON or CSV. CSV cells that start with = + - @ get an apostrophe in
  // front, so a spreadsheet can't run a player's name as a formula.
  function exportHistory(list, kind) {
    try {
      let blob;
      if (kind === "json") blob = new Blob([JSON.stringify(list, null, 2)], { type: "application/json" });
      else {
        const q = v => {
          v = v == null ? "" : String(v);
          if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
          return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
        };
        const lines = [["Name", "Code", "Start", "Duration (s)", "Map", "Mode", "Server", "Kills", "Deaths", "KDR", "Players"].join(",")];
        for (const h of list) {
          const m = (h.players || []).find(p => p && p.isMe) || { kills: 0, deaths: 0 }, k = m.kills || 0, d = m.deaths || 0;
          lines.push([h.label || "", h.code || "", h.startMs ? new Date(h.startMs).toISOString() : "",
            h.startMs && h.endMs ? Math.round((h.endMs - h.startMs) / 1000) : "", h.map || "", MODES[h.mode] || h.mode || "",
            regionName(h.server), k, d, kdr(k, d), (h.players || []).length].map(q).join(","));
        }
        blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv" });
      }
      saveFile(blob, "shellshockers-match-history-" + dateStr(Date.now()) + (kind === "json" ? ".json" : ".csv"));
      sound("ui_click");
    } catch (e) {
      toast("Couldn't export the history: " + e.message, { type: "error" });
    }
  }
  function parseHistoryImport(text) {
    let raw;
    try {
      raw = JSON.parse(text.replace(/^\uFEFF/, ""), (key, value) => BAD_KEY.has(key) ? undefined : value);
    } catch {
      throw Error("Choose a valid match history JSON export.");
    }
    if (!Array.isArray(raw)) throw Error("Choose a match history JSON export.");
    const optionalText = value => value == null || typeof value === "string";
    const optionalNumber = value => value == null || Number.isFinite(value);
    const entries = unpackHist(raw).filter(h => {
      if (!h || typeof h.code !== "string" || !h.code || !Number.isFinite(h.startMs) ||
          h.startMs <= 0 || Number.isNaN(new Date(h.startMs).getTime())) return false;
      if (!optionalNumber(h.endMs) || (h.endMs && h.endMs < h.startMs)) return false;
      if (!["label", "map", "mode", "server"].every(key => optionalText(h[key]))) return false;
      if (h.kotc && ![1, 2].every(team => optionalNumber(h.kotc[team]))) return false;
      return h.players.every(p => p == null || (typeof p === "object" && !Array.isArray(p) &&
        optionalText(p.name) && optionalNumber(p.kills) && optionalNumber(p.deaths)));
    });
    return { entries, invalid: raw.length - entries.length };
  }

  function mergeHistoryImport(history, entries) {
    const matches = history.slice(), startsByCode = new Map();
    const remember = h => {
      if (!startsByCode.has(h.code)) startsByCode.set(h.code, []);
      startsByCode.get(h.code).push(h.startMs);
    };
    for (const h of history) if (h && Number.isFinite(h.startMs)) remember(h);
    let added = 0;
    for (const h of entries) {
      const starts = startsByCode.get(h.code);
      if (starts && starts.some(start => Math.abs(start - h.startMs) < 15e3)) continue;
      matches.push(h);
      remember(h);
      added++;
    }
    if (added) {
      const start = h => Number.isFinite(h?.startMs) ? h.startMs : 0;
      matches.sort((a, b) => start(b) - start(a));
    }
    return { matches, added };
  }

  function wireHistoryImport(ov, keep) {
    const selector = '[data-act="imjson"]';
    const button = ov.querySelector(selector), input = ov.querySelector("[data-stats-import-file]");
    button.onclick = () => input.click();
    input.onchange = async () => {
      const file = input.files?.[0];
      input.value = "";
      if (!file || button.disabled) return;
      button.disabled = true;
      try {
        const parsed = parseHistoryImport(await file.text());
        if (!input.isConnected || !running) return;
        // Keep pending live stats. Otherwise read the latest shared history before adding the file.
        const merge = () => mergeHistoryImport(histDirty ? hist() : readHistory(), parsed.entries);
        let result = merge();
        const lim = historyLimit();
        if (result.added && lim > 0 && result.matches.length > lim) {
          const confirmed = await confirmBox({ title: "Import Match History",
            text: "Add " + result.added + " matches? Stats Mod keeps the newest " + lim + " when it next saves a match.",
            ok: "Import" });
          if (!confirmed || !input.isConnected || !running) return;
          // Recheck after the dialog in case a match was saved in the meantime.
          result = merge();
        }
        if (!result.added) {
          toast("No new valid matches found.");
          return;
        }
        // Change the cached copy only after storage succeeds.
        localStorage.setItem(HISTORY_KEY, serializeHist(result.matches));
        histMem = result.matches;
        clearTimeout(histTimer);
        histTimer = 0;
        histDirty = false;
        const skipped = parsed.entries.length + parsed.invalid - result.added;
        openHistory(selector, keep());
        toast("Imported " + result.added + (result.added === 1 ? " match." : " matches.") +
          (skipped ? " Skipped " + skipped + " duplicate or invalid entries." : ""), { type: "success" });
      } catch (err) {
        toast("Couldn't import match history. " + err.message, { type: "error" });
      } finally {
        button.disabled = false;
      }
    };
  }

  function saveFile(blob, name) {
    const a = el("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function openMatch(h, focus) {
    if (!h) return;
    const ov = overlay(), mode = h.mode || "ffa";
    const chips = chipsHtml(
      [esc(h.label || h.code || "Match"), h.label && h.code && esc(h.code), h.startMs && when(h.startMs, true), h.startMs && dateStr(h.startMs)],
      [esc(h.map || ""), h.server && esc(regionName(h.server)), esc(modeName(mode)), esc(matchLen(h))]);
    ov.innerHTML = shell("match",
      iconBtn("backhist", "Match History") + iconBtn("copy", "Copy Image") + iconBtn("copytext", "Copy as Text") +
      iconBtn("download", "Download") + hideNamesBtn() + iconBtn("close", "Close", "ssb-danger"),
      teamsHtml(h.players, mode, "No player data was saved for this match.", h.kotc || { 1: 0, 2: 0 }), chips);
    wire(ov, "match", "Match details", focus || '[data-act="backhist"]', h);
  }

  /* ---- Copy as Text (Discord-safe, <= 2,000 chars per message) ---- */
  let copySplit = null;
  function liveMatchObj() {
    const code = st.gameCode || "";
    const savedRow = code && hist().find(h => h && h.code === code && Math.abs((h.startMs || 0) - (st.matchStartMs || 0)) < 15e3);
    return {
      code,
      label: savedRow && savedRow.label,
      startMs: st.matchStartMs,
      mode: st.mode || modeNow(),
      map: st.map,
      server: st.server,
      players: st.snapshot || [],
      kotc: st.kotcScore,
    };
  }
  function matchTextParts(h, live) {
    if (!h) return [""];
    const DISCORD_MAX = 2000;
    const mode = h.mode || "ffa";
    const plain = v => String(v == null ? "" : v).replace(/[`\r\n\t]/g, " ").replace(/\s+/g, " ").trim();
    const md = v => plain(v).replace(/([\\*_~|>#-])/g, "\\$1");
    const len = v => [...v].length;
    const cut = (v, n) => len(v) > n ? [...v].slice(0, n - 1).join("") + "…" : v;
    const time = live ? (h.startMs ? liveDur() : "") : matchLen(h);
    const facts = [h.map && plain(h.map), h.server && plain(regionName(h.server)), modeName(mode), h.startMs && when(h.startMs), time].filter(Boolean);
    const players = saved.hideNames ? aliasedPlayers(h.players, mode) : (h.players || []);
    const t = { 1: [], 2: [], 0: [] };
    for (const p of players) {
      if (p && typeof p === "object") t[mode !== "ffa" && (p.team === 1 || p.team === 2) ? p.team : 0].push(p);
    }
    for (const a of Object.values(t)) a.sort((x, y) => (+y.kills || 0) - (+x.kills || 0) || (+x.deaths || 0) - (+y.deaths || 0));
    const both = t[1].length || t[2].length;
    const groups = (both ? [["Blue Team", t[1], 1], ["Red Team", t[2], 2]] : [])
      .concat(t[0].length ? [[both ? "Other Players" : "Players", t[0], 0]] : []);
    const score = h.kotc || {};
    const roomCode = h.code && !/^local-\d+$/.test(h.code) ? h.code : "";
    const titleBase = "**" + md(h.label || roomCode || (live ? "Live Match" : "Match")) + "**";
    const factsTail = facts.length ? " · " + facts.map(md).join(" · ") : "";
    const buildBlock = ([name, list, team], nameCap, startRank) => {
      const head = ["#", "Player", "K", "D", "KDR"];
      const rows = list.map((p, i) => [
        String((startRank || 0) + i + 1),
        cut(plain(p.name || "Player"), nameCap) + (p.isMe ? " (me)" : ""),
        String(+p.kills || 0),
        String(+p.deaths || 0),
        kdr(p.kills, p.deaths),
      ]);
      const w = head.map((c, i) => Math.max(len(c), ...rows.map(r => len(r[i]))));
      const line = r => r.map((c, i) => i === 1 ? c + " ".repeat(w[i] - len(c)) : " ".repeat(w[i] - len(c)) + c).join("  ").replace(/\s+$/, "");
      const info = [name, list.length + (list.length === 1 ? " player" : " players")]
        .concat(mode === "king" && team ? ["Score " + (+score[team] || 0)] : []).join(" · ");
      return [info].concat(list.length ? [line(head)].concat(rows.map(line)) : ["No players"]).join("\n");
    };
    const render = (gs, nameCap, partTag) => {
      const blocks = gs.map(g => buildBlock(g, nameCap, g[3] || 0));
      return titleBase + (partTag ? " (" + partTag + ")" : "") + factsTail +
        "\n```\n" + (blocks.join("\n\n") || "No player data.") + "\n```";
    };
    let s = render(groups, 20, "");
    if (len(s) <= DISCORD_MAX) return [s];
    s = render(groups, 14, "");
    if (len(s) <= DISCORD_MAX) return [s];
    const chunks = groups.length > 1 ? [[groups[0]], groups.slice(1)] : [groups];
    const fitChunk = (gs, idx, total) => {
      const tag = "Part " + idx + "/" + total;
      for (const cap of [20, 14, 10]) {
        const out = render(gs, cap, tag);
        if (len(out) <= DISCORD_MAX) return [out];
      }
      const pieces = [];
      for (const [name, list, team] of gs) {
        let offset = 0;
        while (offset < list.length) {
          let take = list.length - offset;
          while (take > 1 && len(render([[name, list.slice(offset, offset + take), team, offset]], 14, "Part 99/99")) > DISCORD_MAX) {
            take = Math.max(1, Math.floor(take * 0.75));
          }
          pieces.push([[name, list.slice(offset, offset + take), team, offset]]);
          offset += take;
        }
      }
      return pieces;
    };
    const rawParts = [];
    let retag = false;
    for (let i = 0; i < chunks.length; i++) {
      const fitted = fitChunk(chunks[i], i + 1, chunks.length);
      if (fitted.length === 1 && typeof fitted[0] === "string") rawParts.push(fitted[0]);
      else {
        retag = true;
        fitted.forEach(p => rawParts.push(p));
      }
    }
    if (!retag) return rawParts;
    const total = rawParts.length;
    return rawParts.map((p, i) => typeof p === "string"
      ? p.replace(/\(Part \d+\/\d+\)/, "(Part " + (i + 1) + "/" + total + ")")
      : render(p, 14, "Part " + (i + 1) + "/" + total));
  }
  function copyText(text, okMsg) {
    const done = () => {
      sound("ui_click");
      toast(okMsg || "Copied to clipboard.", { type: "success" });
    };
    const fail = () => toast("Couldn't copy text to clipboard.", { type: "error" });
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(done, () => {
        try {
          const ta = el("textarea");
          ta.value = text;
          ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          if (ok) done(); else fail();
        } catch { fail(); }
      });
      return;
    }
    try {
      const ta = el("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (ok) done(); else fail();
    } catch { fail(); }
  }
  function copyMatchText(src, live) {
    if (!src) return;
    const key = (live ? "live:" : "match:") + (src.code || "") + ":" + (src.startMs || 0);
    const now = Date.now();
    if (!copySplit || copySplit.key !== key || now - copySplit.at > 6e4 || copySplit.next >= copySplit.parts.length) {
      const parts = matchTextParts(src, live);
      if (parts.length <= 1) {
        copySplit = null;
        copyText(parts[0] || "", "Match copied as text.");
        return;
      }
      copySplit = { key, parts, next: 1, at: now };
      copyText(parts[0], "Copied part 1 of " + parts.length + " — click Copy as Text again for part 2.");
      return;
    }
    const i = copySplit.next, n = copySplit.parts.length, text = copySplit.parts[i];
    copySplit.next = i + 1;
    copySplit.at = now;
    if (copySplit.next >= n) copySplit = null;
    copyText(text, i + 1 < n
      ? "Copied part " + (i + 1) + " of " + n + " — click Copy as Text again for part " + (i + 2) + "."
      : "Copied part " + n + " of " + n + ".");
  }

  /* ---- Pictures: Copy Image and Download ----
     html-to-image (the script's @require) draws a copy of the window off screen at its designed size, without its
     buttons and with the whole scoreboard, twice as sharp. Nunito and Sigmar One go in as data: URLs, since the
     picture can't load fonts by itself. */
  let fontCssP = null;
  function fontCss() {
    return fontCssP || (fontCssP = fetch("https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Sigmar+One&display=swap")
      .then(r => {
        if (!r.ok) throw new Error("fonts: HTTP " + r.status);
        return r.text();
      })
      .then(css => {
        const latin = css.split(/(?=\/\* )/).filter(b => /^\/\* latin \*\//.test(b)).join("");
        if (latin) css = latin;
        const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))];
        return Promise.all(urls.map(u => fetch(u).then(r => {
          if (!r.ok) throw new Error("font: HTTP " + r.status);
          return r.blob();
        }).then(b => new Promise((res, rej) => {
          const fr = new FileReader();
          fr.onload = () => res([u, fr.result]);
          fr.onerror = () => rej(fr.error);
          fr.readAsDataURL(b);
        })))).then(pairs => {
          for (const [u, d] of pairs) css = css.split(u).join(d);
          return css;
        });
      })
      .catch(err => {
        warn("Fonts for the picture (it uses a stand-in font)", err);
        fontCssP = null;
        return "";
      }));
  }
  // eslint-disable-next-line no-undef
  const imageLib = () => (typeof htmlToImage !== "undefined" ? htmlToImage : window.htmlToImage) || null;
  function picture() {
    const panel = document.getElementById("ssb-stats-panel"), lib = imageLib();
    if (!panel) return Promise.reject(new Error("the window is closed"));
    if (!lib || typeof lib.toBlob !== "function") return Promise.reject(new Error("the picture tool didn't load"));
    return fontCss().then(fc => {
      const host = el("div"), c = panel.cloneNode(true);
      host.setAttribute("aria-hidden", "true");
      host.style.cssText = "position:fixed;left:-100000px;top:0;pointer-events:none;";
      for (const a of ["role", "aria-modal", "aria-label", "tabindex"]) c.removeAttribute(a);
      c.classList.remove("ssb-in");
      c.classList.add("ssb-shot");
      c.style.setProperty("zoom", "1", "important");
      c.style.setProperty("max-height", "none", "important");
      c.style.setProperty("overflow", "visible", "important");
      host.appendChild(c);
      document.body.appendChild(host);
      return lib.toBlob(c, { backgroundColor: null, pixelRatio: 2, width: c.scrollWidth, height: c.scrollHeight, ...(fc ? { fontEmbedCSS: fc } : {}) })
        .finally(() => host.remove());
    }).then(blob => {
      if (!blob) throw new Error("no picture came out");
      return blob;
    });
  }
  const missingLib = () => !imageLib() && (toast("The picture tool didn't load. Reinstall the Stats Mod, then try again.", { type: "error" }), true);
  function copyImage() {
    if (view.busy || missingLib()) return;
    if (!navigator.clipboard || !navigator.clipboard.write || typeof window.ClipboardItem !== "function") {
      toast("This browser can't copy pictures. Use Download instead.", { type: "error" });
      return;
    }
    view.busy = true;
    // The picture goes to the clipboard as a promise made in the click, which keeps the click's permission while
    // it's drawn.
    const png = picture();
    png.catch(() => { /* reported below */ });
    let write;
    try { write = navigator.clipboard.write([new window.ClipboardItem({ "image/png": png })]); } catch (e) { write = Promise.reject(e); }
    write.then(() => {
      sound("ui_click");
      toast("Picture copied to clipboard.", { type: "success" });
    }, err => {
      warn("Copying the picture", err);
      toast("Couldn't copy the picture. Use Download instead.", { type: "error" });
    }).finally(() => { view.busy = false; });
  }
  function downloadImage() {
    if (view.busy || missingLib()) return;
    view.busy = true;
    picture().then(blob => {
      saveFile(blob, "shellshockers-stats-" + Date.now() + ".png");
      sound("ui_click");
    }, err => {
      warn("Making the picture", err);
      toast("Couldn't make the picture: " + ((err && err.message) || err), { type: "error" });
    }).finally(() => { view.busy = false; });
  }

  const STATS_CSS = `${SSM_THEME_TOKENS}
    #ssb-stats-overlay { position:fixed; inset:0; z-index:2147483646; display:none; align-items:center; justify-content:center; padding:12px; box-sizing:border-box; background:rgba(7,39,52,0.55); font-family:"Nunito",system-ui,sans-serif; }
    #ssb-stats-overlay.open { display:flex; }
    #ssb-stats-panel {
      --st-ink:var(--ssb-ink, #0C576F); --st-sub:color-mix(in srgb, var(--st-ink) 74%, transparent); --st-glass:var(--ssm-glass, rgba(255,255,255,0.26)); --st-glass-hi:var(--ssm-glass-hi, rgba(255,255,255,0.44)); --st-edge:var(--ssm-glass-edge, rgba(255,255,255,0.55));
      --st-line:color-mix(in srgb, var(--st-ink) 12%, transparent); --st-field:var(--ssm-surface, rgba(255,255,255,0.8)); --st-orange:linear-gradient(180deg,#ffb23f,#ff961d); --st-orange-edge:#cf700c; --st-red:#c42020;
      --st-lift:0 10px 26px rgba(8,62,84,0.16); --st-grid:minmax(0,1fr) 150px 100px;
      position:relative; box-sizing:border-box; display:flex; flex-direction:column; width:720px; max-height:min(640px, calc(76vh / var(--ssm-ui-scale, 1))); margin:0; padding:18px 22px 22px;
      border:3px solid var(--st-ink); border-radius:12px; background:var(--ssm-bg, linear-gradient(#1192bc 0%, #3ea2c7 20%, #5bb2d2 42%, #75c3de 70%, #8dd3ea 100%));
      color:var(--st-ink); box-shadow:0 18px 50px rgba(0,0,0,0.4); font-family:"Nunito",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
      font-size:14px; font-weight:700; line-height:1.3; text-align:left; letter-spacing:normal; word-spacing:normal; font-variant-ligatures:none;
    }
    /* The game gives every element font-size:1.95vh; inside the window only these sizes count. */
    #ssb-stats-panel * { box-sizing:border-box; font-size:inherit; letter-spacing:normal !important; word-spacing:normal !important; }
    #ssb-stats-panel:focus { outline:none; }
    #ssb-stats-panel :is(button, [tabindex="0"]):focus-visible { outline:3px solid var(--ssb-focus, #a34d00); outline-offset:2px; }
    #ssb-stats-panel :is(.ssb-btn, .ssb-link, .ssb-dd-btn) { margin:0; font-family:inherit; line-height:1.2; text-transform:none; text-shadow:none; cursor:pointer; }
    #ssb-stats-panel.ssb-in { animation:ssb-st-in 0.2s ease-out both; }
    @keyframes ssb-st-in { from { opacity:0; transform:translateY(8px) scale(0.985); } to { opacity:1; transform:none; } }

    /* Header and buttons */
    #ssb-stats-panel .ssb-actions { display:flex; flex-wrap:wrap; gap:8px; margin-left:auto; }
    #ssb-stats-panel .ssb-head { flex:none; display:flex; align-items:center; gap:10px 16px; margin:0 0 14px; padding:0 0 14px; border-bottom:1px solid var(--st-edge); }
    #ssb-stats-panel .ssb-head .ssb-actions { flex:none; flex-wrap:nowrap; gap:6px; }
    #ssb-stats-panel .ssb-chips { flex:1 1 auto; min-width:0; display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
    #ssb-stats-panel .ssb-chip { display:inline-flex; align-items:center; height:28px; padding:0 10px; border:1px solid var(--st-edge); border-radius:999px; background:var(--ssm-glass, rgba(255,255,255,0.28)); color:var(--st-sub); font-size:12px; font-weight:800; line-height:1; white-space:nowrap; }
    #ssb-stats-panel .ssb-chip-strong { background:var(--st-field); color:var(--st-ink); font-weight:900; box-shadow:inset 0 1px 0 var(--ssm-surface-hi, #fff); }
    #ssb-stats-panel .ssb-ico { display:inline-flex; align-items:center; justify-content:center; width:32px; height:32px; padding:0; }
    #ssb-stats-panel .ssb-ico[aria-pressed="true"] { border-color:var(--st-ink); background:var(--ssm-surface-hi, #fff); box-shadow:inset 0 0 0 1px var(--st-ink); }
    #ssb-stats-panel .ssb-ico svg { flex:none; width:16px !important; height:16px !important; font-size:16px !important; fill:none; stroke:currentColor; stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
    #ssb-stats-panel .ssb-head-name { margin-right:4px; font-size:16px !important; font-weight:900; color:var(--st-ink); white-space:nowrap; }
    #ssb-stats-panel .ssb-fx { display:flex; gap:6px; margin-left:auto; }
    #ssb-stats-panel .ssb-btn.ssb-sm { height:30px; padding:0 11px; font-size:12px; }
    #ssb-stats-panel .ssb-btn { height:32px; padding:0 12px; border:1px solid var(--st-edge); border-radius:9px; background:var(--st-field); color:var(--st-ink); font-size:13px; font-weight:800; white-space:nowrap; box-shadow:0 2px 6px rgba(8,62,84,0.08); transition:background 0.15s, box-shadow 0.15s, transform 0.12s; }
    #ssb-stats-panel .ssb-btn:hover { background:var(--ssm-surface-hi, #fff); box-shadow:0 6px 14px rgba(8,62,84,0.14); }
    #ssb-stats-panel .ssb-btn:active { transform:translateY(1px); }
    #ssb-stats-panel .ssb-link { padding:2px 4px; border:none; background:none; color:var(--st-ink); font-size:13.5px; font-weight:800; text-decoration:underline; text-underline-offset:3px; text-decoration-color:color-mix(in srgb, var(--st-ink) 35%, transparent); white-space:nowrap; }
    #ssb-stats-panel .ssb-link:hover { text-decoration-color:currentColor; }
    #ssb-stats-panel .ssb-danger { color:var(--st-red); }
    #ssb-stats-panel .ssb-link.ssb-danger { text-decoration-color:rgba(196,32,32,0.35); }
    #ssb-stats-panel .ssb-link.ssb-danger:hover { text-decoration-color:currentColor; }

    /* Content */
    #ssb-stats-panel .ssb-body { flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:14px; margin:0 -10px; padding:2px 10px 6px; overflow-y:auto; container-type:inline-size; }
    #ssb-stats-panel :is(.ssb-body, .ssb-hist-list, .ssb-dd-list) { scrollbar-width:auto !important; scrollbar-color:auto !important; }
    #ssb-stats-panel :is(.ssb-body, .ssb-hist-list, .ssb-dd-list)::-webkit-scrollbar { width:6px; height:6px; }
    #ssb-stats-panel :is(.ssb-body, .ssb-hist-list, .ssb-dd-list)::-webkit-scrollbar-track { background:transparent; }
    #ssb-stats-panel :is(.ssb-body, .ssb-hist-list, .ssb-dd-list)::-webkit-scrollbar-thumb { border-radius:999px; background:color-mix(in srgb, var(--st-ink) 28%, transparent); }
    #ssb-stats-panel :is(.ssb-body, .ssb-hist-list, .ssb-dd-list)::-webkit-scrollbar-thumb:hover { background:color-mix(in srgb, var(--st-ink) 50%, transparent); }

    /* Scoreboard */
    #ssb-stats-panel .ssb-cols { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); align-items:start; gap:14px; }
    #ssb-stats-panel .ssb-team { --tc:var(--st-ink); min-width:0; overflow:hidden; border:1px solid var(--st-edge); border-radius:14px; background:var(--st-glass); box-shadow:inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 6px rgba(8,62,84,0.06); }
    #ssb-stats-panel .ssb-team-blue { --tc:#0E7697; }
    #ssb-stats-panel .ssb-team-red { --tc:#d82727; }
    #ssb-stats-panel .ssb-team-ffa { grid-column:1 / -1; }
    #ssb-stats-panel .ssb-team-hdr { display:flex; align-items:baseline; gap:10px; padding:12px 14px 10px; border-top:4px solid var(--tc); border-bottom:1px solid var(--st-line); background:var(--ssm-glass, rgba(255,255,255,0.24)); }
    #ssb-stats-panel .ssb-team-name { font-family:"Sigmar One",sans-serif; font-weight:normal; font-size:17px; line-height:1.2; text-transform:uppercase; color:var(--tc); }
    #ssb-stats-panel .ssb-team-info { font-size:13px; font-weight:700; color:var(--st-sub); }
    #ssb-stats-panel .ssb-team-score { margin-left:auto; font-size:15px; font-weight:900; color:var(--st-ink); }
    #ssb-stats-panel table { width:100%; margin:0; border-collapse:separate; border-spacing:0; table-layout:fixed; }
    #ssb-stats-panel col.ssb-c-rank { width:38px; }
    #ssb-stats-panel col.ssb-c-n { width:46px; }
    #ssb-stats-panel col.ssb-c-kdr { width:62px; }
    #ssb-stats-panel .ssb-team-ffa col.ssb-c-n { width:84px; }
    #ssb-stats-panel .ssb-team-ffa col.ssb-c-kdr { width:96px; }
    #ssb-stats-panel th { padding:8px 6px 6px; background:none; font-size:11px; font-weight:800; letter-spacing:0.6px !important; text-transform:uppercase; color:var(--st-sub); text-align:center; }
    #ssb-stats-panel td { padding:7px 6px; border-top:1px solid var(--st-line); background:none; font-size:14.5px; font-weight:700; color:var(--st-ink); text-align:center; font-variant-numeric:tabular-nums; }
    #ssb-stats-panel :is(th, td):nth-child(2) { text-align:left; }
    #ssb-stats-panel :is(th, td):first-child { padding-left:14px; text-align:left; }
    #ssb-stats-panel :is(th, td):last-child { padding-right:14px; }
    #ssb-stats-panel tbody tr:first-child td { border-top:none; }
    #ssb-stats-panel td.ssb-rank { font-size:13px; color:var(--st-sub); }
    #ssb-stats-panel td.ssb-name { font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    #ssb-stats-panel tr.ssb-me td { background:var(--ssm-glass-hi, rgba(255,255,255,0.55)); }
    #ssb-stats-panel tr.ssb-me td.ssb-name { font-weight:900; }
    #ssb-stats-panel td.ssb-none { padding:14px; color:var(--st-sub); text-align:center; }
    #ssb-stats-panel .ssb-empty { flex:none; padding:30px 20px; border:1px dashed color-mix(in srgb, var(--st-ink) 30%, transparent); border-radius:14px; background:var(--ssm-glass, rgba(255,255,255,0.18)); color:var(--st-sub); font-size:15px; font-weight:800; text-align:center; }

    /* Match History */
    #ssb-stats-panel.ssb-v-hist { height:min(600px, calc(76vh / var(--ssm-ui-scale, 1))); }
    #ssb-stats-panel.ssb-v-hist .ssb-body { overflow:hidden; }
    #ssb-stats-panel .ssb-filters { flex:none; position:relative; z-index:3; display:flex; flex-wrap:wrap; align-items:center; gap:10px; }
    #ssb-stats-panel .ssb-dd { position:relative; }
    #ssb-stats-panel .ssb-dd-btn { display:flex; align-items:center; gap:10px; min-width:200px; height:40px; padding:0 12px 0 14px; border:2px solid color-mix(in srgb, var(--ssb-blue, #0E7697) 28%, transparent); border-radius:12px; background:var(--ssm-surface, #fff); color:var(--st-ink); font-size:14.5px; font-weight:800; box-shadow:inset 0 2px 4px rgba(8,62,84,0.08); transition:border-color 0.15s, box-shadow 0.15s; }
    #ssb-stats-panel .ssb-dd-btn:hover { border-color:color-mix(in srgb, var(--ssb-blue, #0E7697) 50%, transparent); }
    #ssb-stats-panel .ssb-dd.ssb-open .ssb-dd-btn { border-color:#ff981f; box-shadow:0 0 0 4px rgba(255,152,31,0.22); }
    #ssb-stats-panel .ssb-dd-val { flex:1; min-width:0; text-align:left; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    #ssb-stats-panel .ssb-dd-car { flex:none; width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; transition:transform 0.15s; }
    #ssb-stats-panel .ssb-dd.ssb-open .ssb-dd-car { transform:rotate(180deg); }
    #ssb-stats-panel .ssb-dd-list { display:none; position:absolute; top:calc(100% + 6px); left:0; z-index:5; min-width:100%; max-height:280px; overflow-y:auto; padding:5px; border:1px solid var(--st-edge); border-radius:12px; background:var(--ssm-surface, #f4fbfe); box-shadow:0 14px 30px rgba(8,62,84,0.28); }
    #ssb-stats-panel .ssb-dd.ssb-open .ssb-dd-list { display:block; }
    #ssb-stats-panel .ssb-dd-opt { padding:8px 12px; border-radius:8px; color:var(--st-ink); font-size:14.5px; font-weight:800; white-space:nowrap; cursor:pointer; outline:none; }
    #ssb-stats-panel .ssb-dd-opt:is(:hover, :focus) { background:color-mix(in srgb, var(--ssb-blue, #0E7697) 12%, transparent); }
    #ssb-stats-panel .ssb-dd-opt[aria-selected="true"] { background:var(--st-orange); color:#fff; text-shadow:0 1px 0 rgba(0,0,0,0.22); }
    #ssb-stats-panel .ssb-dd-opt[aria-selected="true"]:focus { box-shadow:inset 0 0 0 2px rgba(255,255,255,0.75); }
    #ssb-stats-panel :is(.ssb-colhd, .ssb-hist-row) { display:grid; grid-template-columns:var(--st-grid); align-items:center; column-gap:16px; }
    #ssb-stats-panel .ssb-colhd { flex:none; margin-bottom:-8px; padding:0 17px; font-size:11px; font-weight:800; letter-spacing:0.6px !important; text-transform:uppercase; color:var(--st-sub); }
    #ssb-stats-panel :is(.ssb-colhd span:last-child, .ssb-hr-kd) { text-align:right; }
    #ssb-stats-panel .ssb-hist-list { flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:8px; margin:0 -10px; padding:4px 10px 10px; overflow-y:auto; }
    #ssb-stats-panel .ssb-hist-rows { flex:none; display:flex; flex-direction:column; gap:8px; }
    #ssb-stats-panel .ssb-hist-row { position:relative; flex:none; min-height:64px; padding:10px 16px; border:1px solid var(--st-edge); border-radius:14px; background:var(--st-glass); box-shadow:inset 0 1px 0 rgba(255,255,255,0.5), 0 2px 6px rgba(8,62,84,0.06); cursor:pointer; transition:background 0.15s, box-shadow 0.15s, transform 0.15s; }
    #ssb-stats-panel .ssb-hist-row > .ssb-hr-open { -webkit-appearance:none; appearance:none; position:absolute; inset:0; z-index:0; display:block; width:auto; height:auto; min-height:0; margin:0; padding:0; border:0; border-radius:inherit; background:transparent !important; box-shadow:none; color:inherit; font:inherit; pointer-events:none; }
    #ssb-stats-panel .ssb-hist-row:is(:hover, :has(> .ssb-hr-open:focus-visible)) { background:var(--st-glass-hi); box-shadow:inset 0 1px 0 rgba(255,255,255,0.6), 0 8px 18px rgba(8,62,84,0.12); transform:translateY(-1px); }
    #ssb-stats-panel .ssb-hr-main { min-width:0; }
    #ssb-stats-panel .ssb-hr-name { font-size:16px; font-weight:900; color:var(--st-ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    #ssb-stats-panel .ssb-hr-sub { margin-top:2px; font-size:12.5px; font-weight:700; color:var(--st-sub); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    #ssb-stats-panel .ssb-hr-strong { font-size:14.5px; font-weight:800; color:var(--st-ink); white-space:nowrap; font-variant-numeric:tabular-nums; }
    #ssb-stats-panel .ssb-hr-kd .ssb-hr-strong { font-size:16px; font-weight:900; }
    /* Rename / Delete take the Played cell's place while the row is hovered or focused; hidden, they can't be clicked. */
    #ssb-stats-panel .ssb-hr-when { display:grid; align-items:center; min-width:0; }
    #ssb-stats-panel .ssb-hr-when > * { grid-area:1 / 1; min-width:0; transition:opacity 0.12s; }
    #ssb-stats-panel .ssb-hr-acts { display:flex; gap:4px; margin-left:-4px; opacity:0; pointer-events:none; }
    #ssb-stats-panel .ssb-hist-row:is(:hover, :focus-within) .ssb-hr-acts { opacity:1; pointer-events:auto; }
    #ssb-stats-panel .ssb-hist-row:not(.ssb-hr-live):is(:hover, :focus-within) .ssb-hr-info { opacity:0; pointer-events:none; }
    #ssb-stats-panel .ssb-hr-live { border-color:var(--ssm-surface-hi, #fff); background:var(--st-glass-hi); }
    @media (hover: none) { #ssb-stats-panel .ssb-hr-acts { opacity:1; pointer-events:auto; } #ssb-stats-panel .ssb-hist-row:not(.ssb-hr-live) .ssb-hr-info { opacity:0; pointer-events:none; } }

    /* Narrow screens: one column, and narrower list columns */
    @container (max-width: 520px) {
      #ssb-stats-panel .ssb-cols { grid-template-columns:minmax(0,1fr); }
      #ssb-stats-panel :is(.ssb-colhd, .ssb-hist-row) { grid-template-columns:minmax(0,1fr) 128px 84px; column-gap:12px; }
    }
    @media (prefers-reduced-motion: reduce) {
      #ssb-stats-panel.ssb-in { animation:none; }
      #ssb-stats-panel .ssb-hist-row:is(:hover, :has(> .ssb-hr-open:focus-visible)) { transform:none; }
    }
    /* The pictures: only the chips and the scoreboard. */
    #ssb-stats-panel.ssb-shot { height:auto !important; animation:none !important; box-shadow:none; }
    #ssb-stats-panel.ssb-shot .ssb-noimg { display:none !important; }
    #ssb-stats-panel.ssb-shot .ssb-body { overflow:visible !important; }
  `;

  /* ---- Size ----
     The game sizes its menus from the screen height (1.95vh). The window, dialogs and toasts are drawn for 1080p
     and zoomed by the same factor, so they keep their size next to the game's menus on any screen. vh and vw
     inside a zoomed box are zoomed too, so the window's screen limits are divided by the factor. */
  const SCALE_CSS = `
    #ssb-stats-panel, #ssb-dialog-panel, #ssb-toast-stack { zoom:var(--ssm-ui-scale, 1); }
    #ssb-stats-panel { min-width:min(640px, calc(96vw / var(--ssm-ui-scale, 1))) !important; max-width:min(900px, calc(96vw / var(--ssm-ui-scale, 1))) !important; max-height:calc(92vh / var(--ssm-ui-scale, 1)) !important; overflow:auto !important; }
  `;
  let lastScale = 0, scaleFrame = 0;
  function applyScale() {
    if (document.hidden || document.pointerLockElement) return;
    let base = NaN;
    try { base = parseFloat(getComputedStyle(document.documentElement).fontSize); } catch (e) { /* no root size yet */ }
    let s = base > 0 ? base / 21.06 : (window.innerHeight || 1080) / 1080;
    if (!Number.isFinite(s) || s <= 0) s = 1;
    if (Math.abs(s - 1) < 0.02) s = 1;   // 1080p: no zoom at all, so nothing blurs
    s = Math.round(s * 1000) / 1000;
    if (s !== lastScale) {
      lastScale = s;
      document.documentElement.style.setProperty("--ssm-ui-scale", String(s));
    }
  }

  /* ---- Tooltips for the button and the window's buttons ---- */
  const TIP_TARGETS = "#ssb-history-btn, #ssb-stats-overlay [data-tooltip]";
  const TIP_CSS = `#ssm-tooltip { position:fixed; left:0; top:0; z-index:2147483647; display:none; box-sizing:border-box; max-width:min(calc(250px * var(--ssm-ui-scale, 1)), calc(100vw - 24px)); padding:calc(8px * var(--ssm-ui-scale, 1)) calc(12px * var(--ssm-ui-scale, 1)); border:calc(2px * var(--ssm-ui-scale, 1)) solid var(--ssb-blue-hi, #2db8d4); border-radius:calc(8px * var(--ssm-ui-scale, 1)); background:var(--ssb-tooltip-bg, var(--ssb-panel, #fff)); color:var(--ssb-ink, #0C576F); font-family:"Nunito",system-ui,sans-serif; font-size:calc(13px * var(--ssm-ui-scale, 1)); font-weight:700; line-height:1.3; letter-spacing:normal; text-transform:none; overflow-wrap:anywhere; box-shadow:0 4px 15px rgba(0,0,0,0.25); pointer-events:none; opacity:0; transition:opacity 0.12s cubic-bezier(0.4,0,0.2,1); }
    @media (prefers-reduced-motion: reduce) { #ssm-tooltip { transition:none; } }`;
  let tip = null;
  function tipShow(t) {
    const text = t.getAttribute("data-tooltip");
    if (!text || !document.body || document.pointerLockElement) return;
    addStyle("ssm-tip-style", TIP_CSS);
    if (!tip) {
      tip = el("div");
      tip.id = "ssm-tooltip";
      tip.setAttribute("aria-hidden", "true");
    }
    if (document.body.lastElementChild !== tip) document.body.appendChild(tip);   // above the window and dialogs
    tip.textContent = text;
    tip.style.display = "block";
    const r = t.getBoundingClientRect(), tr = tip.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    let left = r.left + (r.width - tr.width) / 2, top = r.top - tr.height - 8;
    left = Math.max(10, Math.min(left, vw - tr.width - 10));
    if (top < 10) top = r.bottom + 8;
    top = Math.max(10, Math.min(top, vh - tr.height - 10));
    tip.style.left = left + "px";
    tip.style.top = top + "px";
    tip.style.opacity = "1";
  }
  function tipHide() {
    if (!tip || tip.style.opacity === "0") return;
    tip.style.opacity = "0";
    const t = tip;
    setTimeout(() => { if (t.style.opacity === "0") t.style.display = "none"; }, 140);
  }
  const tipTarget = n => n instanceof Element ? n.closest(TIP_TARGETS) : null;
  function onTipOver(e) { const t = tipTarget(e.target); if (t) tipShow(t); }
  function onTipOut(e) {
    const t = tipTarget(e.target);
    if (t && !(e.relatedTarget instanceof Node && t.contains(e.relatedTarget))) tipHide();
  }
  function onTipFocus(e) { const t = tipTarget(e.target); if (t && t === e.target && t.matches(":focus-visible")) tipShow(t); }
  function onTipBlur(e) { if (tipTarget(e.target)) tipHide(); }

  /* ---- The round Match History button, after Game Mode on the home screen ----
     It goes in the game's own button row, so the row sizes and lines it up like its other buttons. */
  const BTN_ID = "ssb-history-btn";
  // The clock: the ring and its arrowhead turn as one group, the hands as another, both around the centre (12, 12).
  const BTN_ICON = '<svg class="ssb-hist-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">' +
    '<g class="ssb-hist-ring"><path d="M3.5 12A8.5 8.5 0 1 1 6 18"/><path d="M1 9.6l2.5 2.7L6 9.6"/></g>' +
    '<g class="ssb-hist-hands"><path d="M12 7.6V12l3 2"/></g></svg>';
  const BTN_CSS = `
    #ssb-history-btn.ssb-hist-round { width:1.8em; min-width:1.8em; max-width:none; height:1.8em; padding:0; border-radius:50%; display:flex; align-items:center; justify-content:center; line-height:1; }
    /* font-size: inherit, or the game's "* { font-size: 1.95vh }" sizes the icon from the screen instead of the button.
       The drop shadow is the game's button text shadow, drawn for the icon. */
    #ssb-history-btn .ssb-hist-ico { font-size:inherit; width:0.82em; height:0.82em; display:block; overflow:visible; pointer-events:none; filter:drop-shadow(0.1em 0.1em 0 rgba(0,0,0,0.3)); }
    #ssb-history-btn .ssb-hist-ico g { transform-box:view-box; transform-origin:12px 12px; }
    #ssb-history-btn.ssb-twist .ssb-hist-ring { animation:ssb-hist-rewind 0.85s cubic-bezier(0.5,0,0.2,1); }
    #ssb-history-btn.ssb-twist .ssb-hist-hands { animation:ssb-hist-hands 0.85s cubic-bezier(0.5,0,0.2,1); }
    @keyframes ssb-hist-rewind { to { transform:rotate(-360deg); } }
    @keyframes ssb-hist-hands { to { transform:rotate(-720deg); } }
  `;
  const still = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const btnWanted = () => running && saved.show;
  let btnSig = "", btnTicks = 0, btnMO = null, btnRoot = null, btnHost = null;

  const visible = n => {
    if (n.checkVisibility && !n.checkVisibility()) return false;
    const r = n.getBoundingClientRect();
    return r.width > 8 && r.height > 8;
  };
  // After Better HUD's Server selector when it's there, else after Game Mode. Read from the row's classes and
  // inline styles, so it needs no layout; the text match is a fallback.
  function anchorFor(grp) {
    const kids = [...grp.children].filter(c => c.id !== BTN_ID);
    return kids.find(c => c.classList.contains("mod-server-clone") && c.style.display !== "none") ||
      kids.find(c => c.classList.contains("btn_game_mode") && !c.classList.contains("mod-server-clone")) ||
      kids.find(c => visible(c) && /server/i.test(c.textContent || "")) ||
      kids.find(c => visible(c) && /game\s*mode/i.test(c.textContent || "")) ||
      null;
  }
  function buildBtn() {
    const btn = el("button", "ss_button btn_big btn_blue bevel_blue box_relative ssb-hist-round");
    btn.id = BTN_ID;
    btn.type = "button";
    btn.setAttribute("data-tooltip", "Match History");
    btn.setAttribute("aria-label", "Match History");
    btn.innerHTML = BTN_ICON;
    // One whole rewind per hover: the class stays until the animation ends, so leaving early never snaps it back.
    const twist = () => { if (!still()) btn.classList.add("ssb-twist"); };
    btn.addEventListener("mouseenter", twist);
    btn.addEventListener("focus", () => { if (btn.matches(":focus-visible")) twist(); });
    btn.addEventListener("animationend", e => { if (e.animationName === "ssb-hist-rewind") btn.classList.remove("ssb-twist"); });
    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      sound("ui_toggletab");
      openHistory();
    });
    return btn;
  }
  // A fingerprint of the play row that needs no layout: its children and their inline display.
  function rowSig(grp) {
    let s = "";
    for (const c of grp.children) s += (c.id || c.className) + ":" + c.style.display + ";";
    return s;
  }
  // Scope the button MutationObserver strictly to the play-button row (and its immediate non-body container when
  // mounted), falling back to the 1 s menu poll when unmounted — zero document.body subtree observation.
  function watchBtn(grp) {
    if (!btnWanted() || document.pointerLockElement) {
      unwatchBtn();
      return;
    }
    const row = grp || document.querySelector(".play-panel-btn-group");
    if (!row) {
      unwatchBtn();
      return;
    }
    const parent = row.parentElement;
    const host = parent && parent !== document.body && parent !== document.documentElement ? parent : row;
    if (btnMO && btnRoot === row && btnHost === host) return;
    unwatchBtn();
    btnRoot = row;
    btnHost = host;
    btnMO = new MutationObserver(() => injectBtn());
    btnMO.observe(row, { childList: true });
    if (host !== row) btnMO.observe(host, { childList: true });
  }
  function unwatchBtn() {
    if (btnMO) {
      btnMO.disconnect();
      btnMO = null;
    }
    btnRoot = null;
    btnHost = null;
  }
  // poll === true: the 1 s menu tick, which also re-checks the place every 8th time.
  function injectBtn(poll) {
    if (document.pointerLockElement) return;
    const existing = document.getElementById(BTN_ID);
    if (!btnWanted()) {
      unwatchBtn();
      if (existing) existing.remove();
      btnSig = "";
      return;
    }
    const grp = document.querySelector(".play-panel-btn-group");
    if (!grp) {
      unwatchBtn();
      return;
    }
    watchBtn(grp);
    if (existing && existing.parentElement === grp && rowSig(grp) === btnSig && (poll !== true || ++btnTicks % 8)) return;
    btnTicks = 0;
    addStyle("ssm-btn-style", BTN_CSS);
    const btn = existing || buildBtn();
    const a = anchorFor(grp);
    const misplaced = btn.parentElement !== grp || (a ? btn.previousElementSibling !== a : btn !== grp.lastElementChild);
    if (misplaced) grp.insertBefore(btn, a ? a.nextSibling : null);
    btnSig = rowSig(grp);
  }
  function syncBtn() {
    if (btnWanted()) watchBtn();
    else unwatchBtn();
    injectBtn();
  }

  /* ---- Settings ----
     Keybindings ▸ Match History: the key, set like the game's own (click the box, press a key). Backspace or Delete
     there means no key, and Esc leaves it as it was. A key one of the game's controls uses shows IN USE; if you give
     one of the game's controls this key later, this one is cleared, the way the game clears a key used twice.
     Misc ▸ More options ▸ Show match history button.
     Both are kept when you press Confirm. Cancel, the X and Esc leave them as they were, and Reset to Defaults
     puts back \ and the button. */
  let saved = readSettings();
  let pending = null;     // what the open Settings popup shows; null while it's closed
  let capturing = false, flashTimer = 0, bindTimer = 0, lastBinds = null, settingsIO = null, observed = null;
  function readSettings() {
    const s = { ...DEFAULTS };
    try {
      const v = localStorage.getItem(SHOW_KEY);
      if (v !== null) s.show = JSON.parse(v) === true;
    } catch (e) { /* the default */ }
    try {
      const raw = localStorage.getItem(HOTKEY_KEY);
      if (raw !== null) {
        s.key = raw === " " ? raw : raw.trim();
        s.code = "";
        const c = JSON.parse(localStorage.getItem(CODE_KEY) || "null");
        if (c && typeof c === "object" && c.key === s.key && typeof c.code === "string") s.code = c.code;
      }
    } catch (e) { /* the key without its code */ }
    try {
      const v = localStorage.getItem(HIDE_NAMES_KEY);
      if (v !== null) s.hideNames = JSON.parse(v) === true;
    } catch (e) { /* the default */ }
    return s;
  }
  // Only what changed is written; a default is kept as no entry at all.
  function writeSettings(p) {
    const cur = readSettings();
    try {
      if (p.show !== cur.show) {
        if (p.show === DEFAULTS.show) localStorage.removeItem(SHOW_KEY);
        else localStorage.setItem(SHOW_KEY, JSON.stringify(!!p.show));
      }
      if (p.key !== cur.key || p.code !== cur.code) {
        if (p.key === DEFAULTS.key && (!p.code || p.code === DEFAULTS.code)) {
          localStorage.removeItem(HOTKEY_KEY);
          localStorage.removeItem(CODE_KEY);
        } else {
          localStorage.setItem(HOTKEY_KEY, p.key);
          if (p.code) localStorage.setItem(CODE_KEY, JSON.stringify({ key: p.key, code: p.code }));
          else localStorage.removeItem(CODE_KEY);
        }
      }
    } catch (e) {
      warn("Saving the settings", e);
    }
    saved = readSettings();
  }

  const SKIP_KEYS = /^(Shift|Control|Alt|Meta|AltGraph|CapsLock|NumLock|ScrollLock|Fn|FnLock|Hyper|Super|Symbol|SymbolLock|OS|Dead|Unidentified|Process)$/;
  const KEY_NAMES = { " ": "SPACE", Control: "CTRL", Escape: "ESC", Delete: "DEL", Insert: "INS", PageUp: "PG UP", PageDown: "PG DN" };
  // A key's name as the game writes it ("SPACE", "ARROW UP", "\").
  function keyLabel(key) {
    if (!key) return "NONE";
    try {
      const l = typeof window.extern?.keyToLabel === "function" ? window.extern.keyToLabel(key) : "";
      if (typeof l === "string" && l && l !== "undefined") return l;
    } catch (e) { /* the game's names aren't ready */ }
    if (KEY_NAMES[key]) return KEY_NAMES[key];
    if (key.startsWith("Arrow")) return "ARROW " + key.slice(5).toUpperCase();
    return key.toUpperCase();
  }
  // The game's controls as the popup shows them now (changed but not confirmed yet included): { code, label }.
  function gameBinds() {
    try {
      const kb = vue().settingsUi.controls.keyboard;
      return [...(kb.game || []), ...(kb.spectate || [])].map(b => b && b.value).filter(v => v && typeof v === "object");
    } catch (e) {
      return [];
    }
  }
  function clashes(key, code, binds) {
    if (!key) return false;
    const label = keyLabel(key).toUpperCase();
    return binds.some(v => (code && v.code === code) || String(v.label || "").toUpperCase() === label);
  }

  const SETTINGS_CSS = `#ssm-key.ssm-in-use { color:#e81616 !important; }`;
  function injectRows() {
    if (!document.getElementById("ssm-key-row")) {
      const col = document.querySelector("#settings_keyboard .f_col.ss_marginleft_xl") || [...document.querySelectorAll("#settings_keyboard .f_col")].pop();
      if (col) {
        addStyle("ssm-settings-style", SETTINGS_CSS);
        const row = el("div", "nowrap");
        row.id = "ssm-key-row";
        const input = el("input", "ss_keybind clickme text_blue8");
        input.type = "text";
        input.id = "ssm-key";
        input.placeholder = "Press A Key";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.setAttribute("aria-label", "Match History key");
        row.append(input, el("div", "label", "Match History"));
        // After the column's last key (Grenade), above Mouse Speed.
        const keys = [...col.children].filter(c => c.matches("div.nowrap") && c.querySelector("input.ss_keybind"));
        if (keys.length) keys[keys.length - 1].after(row);
        else col.appendChild(row);
        input.addEventListener("focus", startCapture);
        input.addEventListener("blur", endCapture);
        for (const ev of ["beforeinput", "paste", "drop"]) input.addEventListener(ev, e => e.preventDefault());
        renderRows();
      }
    }
    if (!document.getElementById("ssm-show-row")) {
      const grid = [...document.querySelectorAll("#settings_misc .display-grid")].find(g => g.querySelector("label.ss_checkbox"));
      const col = grid && grid.querySelector(".f_col");
      if (col) {
        const row = el("div");
        row.id = "ssm-show-row";
        const label = el("label", "ss_checkbox label", "Show match history button");
        const box = el("input");
        box.type = "checkbox";
        box.id = "ssm-show-btn";
        label.append(box, el("span", "checkmark"));
        row.appendChild(label);
        // Under the column's last option (Auto Detail).
        const opts = [...col.children].filter(c => c.querySelector("label.ss_checkbox"));
        if (opts.length) opts[opts.length - 1].after(row);
        else col.appendChild(row);
        box.addEventListener("change", () => {
          beginEdit();
          pending.show = box.checked;
          // The sound the game's own checkboxes make.
          sound("ui_onchange");
        });
        renderRows();
      }
    }
    const s = document.getElementById("settings");
    if (s && s !== observed) {
      if (settingsIO) settingsIO.disconnect();
      settingsIO = new IntersectionObserver(syncOpen);
      settingsIO.observe(s);
      observed = s;
    }
  }
  function removeRows() {
    endEdit();
    if (settingsIO) settingsIO.disconnect();
    settingsIO = null;
    observed = null;
    document.getElementById("ssm-key-row")?.remove();
    document.getElementById("ssm-show-row")?.remove();
  }
  function renderRows() {
    const s = pending || saved;
    const k = document.getElementById("ssm-key");
    if (k && !capturing) {
      k.value = keyLabel(s.key);
      k.classList.remove("ssm-in-use");
    }
    const b = document.getElementById("ssm-show-btn");
    if (b) b.checked = !!s.show;
  }

  // The popup opening starts from what's saved; closing it drops what Confirm didn't keep.
  const settingsShown = () => {
    const s = document.getElementById("settings");
    return !!s && s.getClientRects().length > 0;
  };
  function syncOpen() {
    if (settingsShown()) {
      if (!pending) {
        beginEdit();
        renderRows();
      }
    } else if (pending) {
      endEdit();
      renderRows();
    }
  }
  function beginEdit() {
    if (pending) return;
    pending = { ...saved };
    lastBinds = null;
    watchBinds();
    clearInterval(bindTimer);
    bindTimer = setInterval(watchBinds, 300);
  }
  function endEdit() {
    endCapture();
    clearInterval(bindTimer);
    bindTimer = 0;
    lastBinds = null;
    pending = null;
  }
  // A game control changed to this key while the popup is open: this key is cleared.
  function watchBinds() {
    if (!pending) return;
    const binds = gameBinds(), now = binds.map(v => v.code + "\n" + v.label);
    if (lastBinds && pending.key) {
      for (let i = 0; i < binds.length; i++) {
        if (now[i] !== lastBinds[i] && clashes(pending.key, pending.code, [binds[i]])) {
          pending.key = "";
          pending.code = "";
          renderRows();
          break;
        }
      }
    }
    lastBinds = now;
  }
  // The game's Confirm, Reset to Defaults and Cancel buttons, under the tabs.
  function onSettingsClick(e) {
    const b = e.target instanceof Element && e.target.closest("#settings .grid-column-3-eq > button");
    if (!b || b.classList.contains("ss_bigtab")) return;
    if (b.classList.contains("btn_green")) {
      if (pending) {
        writeSettings(pending);
        syncBtn();
      }
    } else if (b.classList.contains("btn_yolk")) {
      endCapture();
      beginEdit();
      pending.show = DEFAULTS.show;
      pending.key = DEFAULTS.key;
      pending.code = DEFAULTS.code;
      renderRows();
    }
  }

  function startCapture() {
    const k = document.getElementById("ssm-key");
    if (!k || capturing) return;
    beginEdit();
    capturing = true;
    clearTimeout(flashTimer);
    k.classList.remove("ssm-in-use");
    k.value = "";
    window.addEventListener("keydown", onCaptureKey, true);
  }
  function endCapture() {
    if (!capturing) return;
    capturing = false;
    clearTimeout(flashTimer);
    window.removeEventListener("keydown", onCaptureKey, true);
    renderRows();
  }
  function onCaptureKey(e) {
    const k = document.getElementById("ssm-key");
    if (!k || document.activeElement !== k || !pending) {
      endCapture();
      return;
    }
    if (e.key === "Tab" || e.isComposing || SKIP_KEYS.test(e.key)) return;
    if ((e.ctrlKey || e.metaKey || e.altKey) && !e.getModifierState("AltGraph")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    eatKeyUp(e.key);
    if (e.key === "Escape") {
      k.blur();
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") {
      pending.key = "";
      pending.code = "";
      k.blur();
      return;
    }
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (e.key === "Enter" || clashes(key, e.code, gameBinds())) {
      // Enter opens the chat.
      clearTimeout(flashTimer);
      k.value = "IN USE";
      k.classList.add("ssm-in-use");
      flashTimer = setTimeout(() => {
        if (!capturing) return;
        k.value = "";
        k.classList.remove("ssm-in-use");
      }, 900);
      return;
    }
    pending.key = key;
    pending.code = e.code || "";
    k.blur();
  }

  /* ---- The key ---- */
  function onHotkey(e) {
    if (!running || dialogOpen || e.repeat || !e.key || !saved.key) return;
    if ((e.ctrlKey || e.metaKey || e.altKey) && !e.getModifierState("AltGraph")) return;
    const t = document.activeElement;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    if (e.key.toLowerCase() !== saved.key.toLowerCase() && !(saved.code && e.code === saved.code)) return;
    e.preventDefault();
    if (isOpen()) {
      sound("ui_toggletab");
      closeOverlay();
    } else if (isLive()) openLive();
    else {
      sound("ui_toggletab");
      openHistory();
    }
  }

  /* ---- On and off ---- */
  let trackTimer = 0, saveTimer = 0, menuTimer = 0, resizeTimer = 0;
  const onUnload = () => {
    flush();
    save(true);
  };
  const onVisibility = () => { if (document.visibilityState === "hidden") onUnload(); };
  function onLockChange() {
    if (document.pointerLockElement) {
      unwatchBtn();
      tipHide();
    } else {
      if (st._histDue || st._sessDue) save(true);
      else if (histDirty) histWrite(true);
      watchBtn();
      injectBtn();
      // Opened while playing, the window didn't take the keyboard. Now that the game has let go, it does, so Esc
      // closes it.
      const p = isOpen() && document.getElementById("ssb-stats-panel");
      if (p && !p.contains(document.activeElement)) p.focus({ preventScroll: true });
    }
  }
  function onResize() {
    cancelAnimationFrame(scaleFrame);
    scaleFrame = requestAnimationFrame(applyScale);
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!document.pointerLockElement) injectBtn(); }, 120);
  }
  function onStorage(e) {
    if ((e.key === HISTORY_KEY || e.key === null) && !histTimer && !histDirty) histMem = null;
    if (e.key === null || e.key === SHOW_KEY || e.key === HOTKEY_KEY || e.key === CODE_KEY || e.key === HIDE_NAMES_KEY) {
      saved = readSettings();
      if (!pending) renderRows();
      syncBtn();
    }
  }
  function tick() {
    if (!running || document.hidden) return;
    if (betterHud()) {
      standDown();
      return;
    }
    if (document.pointerLockElement) return;
    applyScale();
    injectBtn(true);
    injectRows();
    syncOpen();
  }
  function start() {
    if (running || dead || !wanted) return;
    running = true;
    histMem = null;
    saved = readSettings();
    foldSession();
    trackTimer = setInterval(track, 1000);
    saveTimer = setInterval(save, 3000);
    menuTimer = setInterval(tick, 1000);
    document.addEventListener("keydown", onHotkey, true);
    window.addEventListener("keydown", onEscape, true);
    document.addEventListener("click", onSettingsClick, true);
    window.addEventListener("beforeunload", onUnload);
    window.addEventListener("pagehide", onUnload);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("pointerlockchange", onLockChange);
    window.addEventListener("resize", onResize);
    window.addEventListener("storage", onStorage);
    document.addEventListener("mouseover", onTipOver);
    document.addEventListener("mouseout", onTipOut);
    document.addEventListener("mousedown", tipHide, true);
    document.addEventListener("focusin", onTipFocus);
    document.addEventListener("focusout", onTipBlur);
    tick();
    track();
  }
  function stop() {
    if (!running) return;
    flush();
    save(true);
    running = false;
    clearInterval(trackTimer);
    clearInterval(saveTimer);
    clearInterval(menuTimer);
    clearTimeout(resizeTimer);
    cancelAnimationFrame(scaleFrame);
    document.removeEventListener("keydown", onHotkey, true);
    window.removeEventListener("keydown", onEscape, true);
    document.removeEventListener("click", onSettingsClick, true);
    window.removeEventListener("beforeunload", onUnload);
    window.removeEventListener("pagehide", onUnload);
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("pointerlockchange", onLockChange);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("storage", onStorage);
    document.removeEventListener("mouseover", onTipOver);
    document.removeEventListener("mouseout", onTipOut);
    document.removeEventListener("mousedown", tipHide, true);
    document.removeEventListener("focusin", onTipFocus);
    document.removeEventListener("focusout", onTipBlur);
    unwatchBtn();
    document.getElementById(BTN_ID)?.remove();
    btnSig = "";
    removeRows();
    closeOverlay();
    document.getElementById("ssb-stats-overlay")?.remove();
    if (dialogOpen) dialogOpen(dialogOpen.cancelValue);
    toastStack?.remove();
    toastStack = null;
    tip?.remove();
    tip = null;
    for (const id of ["ssm-ui-style", "ssm-stats-style", "ssm-scale-style", "ssm-btn-style", "ssm-settings-style", "ssm-tip-style"]) document.getElementById(id)?.remove();
    document.documentElement.style.removeProperty("--ssm-ui-scale");
    lastScale = 0;
  }
  // Better HUD started after this script: it has Match History, so this copy steps aside for the rest of the visit.
  function standDown() {
    if (dead) return;
    dead = true;
    stop();
    try { window.ssModMenu?.unregister?.("stats-mod"); } catch (e) { /* not listed */ }
    console.info(TAG + " Better HUD is running and already has Match History, so the Stats Mod is off.");
  }

  // The Mod Menu's Settings button: the Keybindings tab, where the Match History key is.
  function openSettings() {
    const app = window.vueApp;
    if (!running || !app || typeof app.showSettingsPopup !== "function") return false;
    try {
      app.showSettingsPopup();
      const tab = document.getElementById("keyboard_button");
      if (tab) tab.click();
    } catch (e) {
      warn("Opening Settings", e);
      return false;
    }
    tick();
    return true;
  }

  window.ssStatsMod = {
    version: VERSION,
    openHistory: () => { if (running) openHistory(); },
    openLive: () => { if (running) openLive(); },
    close: () => closeOverlay(),
    settings: () => ({ ...saved }),
    status: () => ({
      running, off: dead ? "Better HUD" : wanted ? "" : "Mod Menu", patches: patchReport,
      players: Array.isArray(window.players), inGame: inGame(), live: isLive(),
      match: { code: st.gameCode, map: st.map, server: st.server, mode: st.mode, startMs: st.matchStartMs, endMs: st.matchEndMs },
      settingsOpen: !!pending,
    }),
  };

  // Started once the page is there, after one more look for Better HUD (Tampermonkey may have run it after this).
  function boot() {
    if (dead) return;
    if (betterHud()) {
      standDown();
      return;
    }
    // The Mod Menu (if it's installed) lists it with an on/off switch and a shortcut to its settings.
    (window.ssModMenuQueue = window.ssModMenuQueue || []).push({
      id: "stats-mod", name: "Stats Mod", version: VERSION, group: "mod",
      description: "Match History: your recent matches (40 by default, up to unlimited with the shared history limit) and a live scoreboard, from the round button on the home screen or a key.",
      enable() {
        wanted = true;
        start();
      },
      disable() {
        wanted = false;
        stop();
      },
      openSettings,
    });
    start();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();

  // install-counter:begin
  // Install counter: one anonymous hit per browser, sent once and never again (key "ssStatsMod-install-counted").
  // Nothing is sent but the hit itself: no settings, names or IDs. Total: abacus.jasoncameron.dev/get/virojet-stats-mod/installs
  (() => {
    const KEY = "ssStatsMod-install-counted";
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    setTimeout(() => {
      fetch("https://abacus.jasoncameron.dev/hit/virojet-stats-mod/installs", { credentials: "omit", referrerPolicy: "no-referrer" })
        .then(r => { if (r.ok) localStorage.setItem(KEY, "1"); })
        .catch(() => { });
    }, 8000);
  })();
  // install-counter:end
})();
