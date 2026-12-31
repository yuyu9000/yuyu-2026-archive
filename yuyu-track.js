/* yuyu-track.js v1 (30.12.2026): anonymous, silent play stats for every Yuyu Studio game or page.
   Sends to the shared yuyu-stats Worker. No IP stored, no id, no cookie. A page that blocks it keeps working.

   ON/OFF IS DECIDED BY THE BUILD, not by the game code:
     allowed builds (itch, our own sites, CrazyGames, MS Store) put this line before the script:
       <script>window.YUYU_STATS={g:'stitch-the-night',p:'itch',v:11}</script>
     builds for portals that forbid outside analytics (GameDistribution, GamePix, Playgama, PlayKovo, Easel, jams
     that forbid it) simply leave that line out -> every call below does nothing and nothing is sent.
   Also off when the browser asks for no tracking (Global Privacy Control or Do Not Track).

   Automatic: open (with first-visit flag, platform, language, referrer HOST), act (first tap/key),
              leave (when the page is hidden or closed: which screen, seconds played since last leave, furthest level).
   Game code (all optional, safe to call always):
     YuyuTrack.screen('menu')        name of the screen now shown. Use a FIXED list: menu, level, pause, gameover, win, shop, credits...
     YuyuTrack.level(5)              furthest level / room / wave reached so far (number)
     YuyuTrack.ev('level_done','L5',3)   one meaningful event: name, short label from a fixed list, one number
   Never pass text the player typed, names, emails, full URLs or ids.
   Privacy line for the game's About/Credits or page footer: YuyuTrack.NOTE                                  */
(function () {
  var URL_ = 'https://yuyu-stats.yuyu-studio.workers.dev/e';
  var cfg = window.YUYU_STATS, on = !!(cfg && cfg.g);
  try { if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') on = false; } catch (_) {}
  var cur = 'start', far = null, seen = 0, leaves = 0, sent = 0, acted = false;
  var visibleSince = Date.now(), banked = 0, lastLeave = 0;
  function send(e, x) {
    if (!on || sent > 80) return; sent++;
    try {
      var d = { g: cfg.g, e: e }; if (cfg.p) d.p = cfg.p; if (cfg.v != null) d.v = cfg.v;
      for (var k in x) if (x[k] != null) d[k] = x[k];
      d = JSON.stringify(d);
      if (!(navigator.sendBeacon && navigator.sendBeacon(URL_, d)))
        fetch(URL_, { method: 'POST', body: d, keepalive: true, mode: 'no-cors' }).catch(function () {});
    } catch (_) {}
  }
  function played() { return banked + (document.hidden ? 0 : (Date.now() - visibleSince)) }
  function leave() {
    var now = Date.now(); if (now - lastLeave < 1500) return; lastLeave = now;
    var s = Math.round(played() / 1000); banked = 0; visibleSince = now;
    leaves++; send('leave', { k: cur, s: s, ms: far, rw: leaves });
  }
  window.YuyuTrack = {
    NOTE: 'This game counts anonymous plays to get better: no names, no cookies, no ads tracking.',
    on: on,
    screen: function (name) { name = String(name || '').slice(0, 24); if (name && name !== cur) { cur = name; if (seen++ < 40) send('screen', { k: name }); } },
    level: function (n) { if (typeof n === 'number' && (far == null || n > far)) far = n; },
    ev: function (e, k, v) { send(e, { k: k, v: typeof v === 'number' ? v : undefined }); }
  };
  if (!on) return;
  var nw = 0; try { var key = 'yuyu_seen_' + cfg.g; if (!localStorage.getItem(key)) { nw = 1; localStorage.setItem(key, '1'); } } catch (_) {}
  var ref = null; try { ref = document.referrer ? new URL(document.referrer).hostname : 'direct'; } catch (_) {}
  send('open', { nw: nw, l: (navigator.language || '').slice(0, 2), r: ref });
  function act() { if (acted) return; acted = true; send('act', { k: cur, s: Math.round(played() / 1000) }); }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, act, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { banked += Date.now() - visibleSince; leave(); } else visibleSince = Date.now();
  });
  addEventListener('pagehide', leave);
})();
