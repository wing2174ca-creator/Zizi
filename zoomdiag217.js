/* zoomdiag217.js — v217 畫面放大＋邊緣滑動診斷模組（ZIZI-DIAG-20270101-01 乙）
 * 只量度、不修復：冷啟動及路由切換後自動採樣，不依賴點擊；
 * 另逐項記錄每次邊緣滑動嘗試對 swipeback215 條件的判定（只判定、不代按返回掣）。
 * 除自己的讀數面板外不寫入任何 DOM；監聽一律 passive、不 preventDefault。
 * 只掛 window.__zoomdiag217 一個紀錄物件，不改任何現有檔案。
 * 啟動門檻沿用 v216：iOS 原生殼（webkit.messageHandlers）或 localStorage 開關
 * （zz_diag217==='1'，亦接受 v216 的 zz_diag216==='1' 以便沿用既有開啟方式）。
 */
(function () {
  'use strict';

  var w = window;
  var d = document;

  var enabled = false;
  try {
    if (w.webkit && w.webkit.messageHandlers) enabled = true;
  } catch (e) { /* 忽略 */ }
  if (!enabled) {
    try {
      if (w.localStorage &&
          (w.localStorage.getItem('zz_diag217') === '1' ||
           w.localStorage.getItem('zz_diag216') === '1')) enabled = true;
    } catch (e2) { /* 忽略 */ }
  }
  if (!enabled) return; // 靜默退出，不留痕跡
  if (w.__zoomdiag217) return; // 防重複載入

  var OFFSETS = [0, 100, 300, 600, 1000, 2000, 3000];
  var MAX_SCAN = 20000;
  var MAX_BURSTS = 60;
  var MAX_SWIPES = 40;
  var ROUTE_MIN_GAP_MS = 800; // 路由 burst 最小間隔，防 DOM 變動連環觸發
  var HREF_POLL_MS = 200;

  // swipeback215 條件常數（逐字對照 swipeback215.js 第 12–15 行，只作判定不作修復）
  var EDGE_PX = 24;
  var MIN_DX_PX = 64;
  var MAX_DY_PX = 40;
  var MAX_MS = 600;

  var rec = {
    bursts: [],        // 每 burst：{id, trigger, href, samples:[...]}
    swipes: [],        // 每嘗試：{n, startX,startY,endX,endY,dx,dy,dt,side,checks,wouldCall,...}
    wide: null,        // 最近一次最闊元素結果字串
    wideTruncated: false,
    avzoom: null,      // .avzoom297 專項量度字串（無此元素為 'avzoom297: none'）
    panel: null
  };
  w.__zoomdiag217 = rec;

  var t0 = Date.now();
  var burstSeq = 0;
  var swipeSeq = 0;
  var lastBurstAt = -1e9;
  var mergedBursts = 0;
  var queuedBurstTimer = null;
  var lastHref = null;
  try { lastHref = String(w.location && w.location.href); } catch (e3) { lastHref = null; }

  function nowMs() { return Date.now() - t0; }

  function fmt3(x) {
    if (x === null || x === undefined || !isFinite(x)) return 'null';
    return x.toFixed(3);
  }

  function sample(burst, offset) {
    var s = {
      burst: burst.id,
      offset: offset,
      t: nowMs(),
      vvScale: null,
      vvW: null,
      innerW: null,
      clientW: null,
      scrollW: null,
      bodyW: null,
      dpr: null,
      screenW: null,
      ratio: null,
      err: null
    };
    try {
      var vv = w.visualViewport;
      if (vv) {
        if (typeof vv.scale === 'number' && isFinite(vv.scale)) {
          s.vvScale = Math.round(vv.scale * 1000) / 1000;
        }
        if (typeof vv.width === 'number' && isFinite(vv.width)) {
          s.vvW = Math.round(vv.width);
        }
      }
      s.innerW = w.innerWidth;
      var de = d.documentElement;
      s.clientW = de.clientWidth;
      s.scrollW = de.scrollWidth;
      s.bodyW = d.body ? d.body.scrollWidth : null;
      if (typeof w.devicePixelRatio === 'number' && isFinite(w.devicePixelRatio)) {
        s.dpr = Math.round(w.devicePixelRatio * 1000) / 1000;
      }
      if (w.screen && typeof w.screen.width === 'number' && isFinite(w.screen.width)) {
        s.screenW = w.screen.width;
      }
      if (s.clientW) {
        s.ratio = Math.round((s.scrollW / s.clientW) * 1000) / 1000;
      }
    } catch (e) {
      s.err = String((e && e.message) || e);
    }
    burst.samples.push(s);

    if (offset === 1000) {
      try { scanWide(); } catch (e4) {
        rec.wide = 'wide: err ' + String((e4 && e4.message) || e4);
      }
      try { scanAvzoom(); } catch (e5) {
        rec.avzoom = 'avzoom297: err ' + String((e5 && e5.message) || e5);
      }
    }
    render();
  }

  function describe(el, rect) {
    var out = String(el.tagName || '?');
    if (el.id) out += '#' + el.id;
    var cls = '';
    if (typeof el.className === 'string') cls = el.className;
    else if (el.className && typeof el.className.baseVal === 'string') cls = el.className.baseVal;
    var parts = cls.split(/\s+/).filter(Boolean).slice(0, 2);
    if (parts.length) out += '.' + parts.join('.');
    out += ' right=' + Math.round(rect.right) + ' w=' + Math.round(rect.width);
    return out;
  }

  function scanWide() {
    var els = d.querySelectorAll('body *');
    var total = els.length;
    var n = Math.min(total, MAX_SCAN);
    rec.wideTruncated = total > MAX_SCAN;
    var bestRight = null, bestRightRect = null;
    var bestWidth = null, bestWidthRect = null;
    for (var i = 0; i < n; i++) {
      var el = els[i];
      if (el === rec.panel) continue;
      var r;
      try { r = el.getBoundingClientRect(); } catch (e) { continue; }
      if (!r) continue;
      if (!bestRightRect || r.right > bestRightRect.right) { bestRight = el; bestRightRect = r; }
      if (!bestWidthRect || r.width > bestWidthRect.width) { bestWidth = el; bestWidthRect = r; }
    }
    if (!bestRight) {
      rec.wide = 'wide: none' + (rec.wideTruncated ? ' truncated' : '');
      return;
    }
    var line = 'wide: ' + describe(bestRight, bestRightRect);
    if (bestWidth && bestWidth !== bestRight) {
      line += ' | widest: ' + describe(bestWidth, bestWidthRect);
    }
    if (rec.wideTruncated) line += ' truncated';
    rec.wide = line;
  }

  // .avzoom297 專項：量 rect 與關鍵 computed style，判讀為何超出視口而不撐 scrollWidth。
  function scanAvzoom() {
    var el = d.querySelector ? d.querySelector('.avzoom297') : null;
    if (!el) { rec.avzoom = 'avzoom297: none'; return; }
    var r = el.getBoundingClientRect();
    var cs = null;
    try { cs = w.getComputedStyle ? w.getComputedStyle(el) : null; } catch (e) { cs = null; }
    var anc = [];
    var n = el.parentElement || el.parentNode;
    var hops = 0;
    while (n && hops < 6) {
      var acs = null;
      try { acs = w.getComputedStyle ? w.getComputedStyle(n) : null; } catch (e2) { acs = null; }
      if (acs && (acs.overflowX === 'hidden' || acs.overflowX === 'clip' ||
                  acs.overflow === 'hidden' || acs.overflow === 'clip')) {
        anc.push(String(n.tagName || '?') + (n.id ? '#' + n.id : '') + ':ovfX=' + acs.overflowX);
      }
      n = n.parentElement || n.parentNode;
      hops += 1;
    }
    rec.avzoom = 'avzoom297: ' + describe(el, r) +
      ' left=' + Math.round(r.left) +
      (cs ? ' pos=' + cs.position + ' ovfX=' + cs.overflowX +
            ' transform=' + (cs.transform === 'none' ? 'none' : 'yes') +
            ' clip=' + (cs.clipPath && cs.clipPath !== 'none' ? 'yes' : 'no') : ' cs=null') +
      ' clipAnc=' + (anc.length ? anc.join(',') : 'none');
  }

  function ensurePanel() {
    if (rec.panel && rec.panel.parentNode) return rec.panel;
    var p = d.createElement('div');
    p.id = 'zoomdiag217-panel';
    p.style.cssText = [
      'position:fixed',
      'top:calc(env(safe-area-inset-top, 0px) + 6px)',
      'left:6px',
      'z-index:2147483647',
      'pointer-events:none',
      'background:rgba(0,0,0,0.78)',
      'color:#9fe8a8',
      'font-family:monospace',
      'font-size:10px',
      'line-height:1.5',
      'padding:6px 8px',
      'border-radius:8px',
      'max-width:92vw',
      'box-sizing:border-box',
      'white-space:pre-wrap',
      'word-break:break-all'
    ].join(';');
    (d.body || d.documentElement).appendChild(p);
    rec.panel = p;
    return p;
  }

  function swipeLine(sw) {
    var c = sw.checks;
    function yn(b) { return b ? 'Y' : 'N'; }
    return 'sw' + sw.n + ' ' + sw.side + ' (' + sw.startX + ',' + sw.startY + ')->(' +
      sw.endX + ',' + sw.endY + ') dx=' + sw.dx + ' dy=' + sw.dy + ' dt=' + sw.dt +
      ' edge' + yn(c.edge) + ' dx' + yn(c.inward) + ' dy' + yn(c.dy) + ' dt' + yn(c.dt) +
      ' 1f' + yn(c.single) + ' cv' + yn(c.notCanvas) + ' btn' + yn(c.btn) +
      ' _t' + yn(c.btnT) + ' vis' + yn(c.btnVisible) +
      ' prop' + (sw.cancelled ? '-' : yn(c.propagation)) +
      ' tgt=' + sw.target + ' call=' + (sw.wouldCall ? 'YES' : 'no') +
      (sw.cancelled ? ' CANCEL' : '');
  }

  function render() {
    try {
      var p = ensurePanel();
      var lines = ['ZOOMDIAG v217'];
      var burst = rec.bursts[rec.bursts.length - 1];
      if (burst) {
        lines.push('burst b' + burst.id + ' via ' + burst.trigger + ' merged=' + (rec.mergedBursts || 0));
        if (burst.context) {
          lines.push('ctx215 flag=' + burst.context.swipe215Flag);
          lines.push('src215=' + burst.context.swipe215Src);
          lines.push('sw=' + burst.context.swState + ' ver=' + burst.context.versionMark);
          lines.push('href=' + burst.href);
        }
        for (var i = 0; i < burst.samples.length; i++) {
          var s = burst.samples[i];
          if (s.err) {
            lines.push('b' + s.burst + ' +' + s.offset + ' err=' + s.err);
          } else {
            lines.push(
              'b' + s.burst + ' +' + s.offset +
              ' sc=' + fmt3(s.vvScale) +
              ' vvW=' + s.vvW +
              ' in=' + s.innerW +
              ' cw=' + s.clientW +
              ' sw=' + s.scrollW +
              ' r=' + fmt3(s.ratio) +
              ' dpr=' + fmt3(s.dpr) +
              ' scr=' + s.screenW
            );
          }
        }
      }
      if (rec.wide) lines.push(rec.wide);
      if (rec.avzoom) lines.push(rec.avzoom);
      var from = Math.max(0, rec.swipes.length - 4);
      for (var j = from; j < rec.swipes.length; j++) lines.push(swipeLine(rec.swipes[j]));
      p.textContent = lines.join('\n');
    } catch (e) { /* 面板失敗不得中斷 App */ }
  }

  // 每 burst 只讀快照四項缺口欄位（ZIZI-DIAG-20270101-03）：
  // 215 旗標、215 script 來源、SW 狀態連版本標記、href（在 burst.href）。
  // 取不到一律寫「取不到（原因）」，不留空、不改任何行為。
  function contextSnapshot() {
    var ctx = {
      swipe215Flag: '取不到（未讀）',
      swipe215Src: '取不到（未讀）',
      swState: '取不到（未讀）',
      versionMark: '取不到（未讀）'
    };
    try {
      ctx.swipe215Flag = ('__swipeback215' in w)
        ? 'present:' + typeof w.__swipeback215 + '=' + String(w.__swipeback215)
        : 'missing';
    } catch (e) { ctx.swipe215Flag = '取不到（' + String((e && e.message) || e) + '）'; }
    try {
      if (!d.querySelectorAll) {
        ctx.swipe215Src = '取不到（document 無 querySelectorAll）';
      } else {
        var scripts = d.querySelectorAll('script[src]');
        var found = [];
        for (var i = 0; i < scripts.length; i++) {
          var src = '';
          try { src = String(scripts[i].src || (scripts[i].getAttribute && scripts[i].getAttribute('src')) || ''); } catch (e2) { src = ''; }
          if (src.indexOf('swipeback215') !== -1) found.push(src);
        }
        if (!found.length) {
          ctx.swipe215Src = '取不到（document 無 swipeback215 script 標籤）';
        } else {
          ctx.swipe215Src = found.join(' | ');
          // 資源計時作輔助證據（有否實際載入／狀態碼），取不到不影響 src 記錄。
          try {
            var perf = w.performance;
            if (perf && perf.getEntriesByType) {
              var entries = perf.getEntriesByType('resource');
              var hits = [];
              for (var j = 0; j < entries.length; j++) {
                if (String(entries[j].name || '').indexOf('swipeback215') !== -1) {
                  hits.push('status=' + (typeof entries[j].responseStatus === 'number' ? entries[j].responseStatus : '取不到') +
                    ',transfer=' + (typeof entries[j].transferSize === 'number' ? entries[j].transferSize : '取不到'));
                }
              }
              ctx.swipe215Src += ' perf=' + (hits.length ? hits.join(' | ') : '取不到（無資源紀錄）');
            } else {
              ctx.swipe215Src += ' perf=取不到（無 performance 資源 API）';
            }
          } catch (e3) {
            ctx.swipe215Src += ' perf=取不到（' + String((e3 && e3.message) || e3) + '）';
          }
        }
      }
    } catch (e4) { ctx.swipe215Src = '取不到（' + String((e4 && e4.message) || e4) + '）'; }
    try {
      var nav = w.navigator;
      if (!nav || !('serviceWorker' in nav)) {
        ctx.swState = '取不到（navigator 無 serviceWorker API）';
      } else if (!nav.serviceWorker) {
        ctx.swState = '取不到（serviceWorker 為空）';
      } else if (!nav.serviceWorker.controller) {
        ctx.swState = 'controller=none';
      } else {
        var c = nav.serviceWorker.controller;
        ctx.swState = 'controller=' + String(c.scriptURL || '取不到（無 scriptURL）') +
          ' state=' + String(c.state || '取不到（無 state）');
      }
    } catch (e5) { ctx.swState = '取不到（' + String((e5 && e5.message) || e5) + '）'; }
    try {
      var ver = null;
      if (typeof w.__APP_VERSION__ !== 'undefined') ver = '__APP_VERSION__=' + String(w.__APP_VERSION__);
      else if (typeof w.__BUILD__ !== 'undefined') ver = '__BUILD__=' + String(w.__BUILD__);
      else if (d.querySelector) {
        var meta = d.querySelector('meta[name="version"],meta[name="app-version"],meta[name="build"]');
        if (meta) ver = 'meta=' + String((meta.getAttribute && meta.getAttribute('content')) || meta.content || '取不到（meta 無 content）');
      }
      if (!ver && d.documentElement && d.documentElement.dataset &&
          (d.documentElement.dataset.version || d.documentElement.dataset.build)) {
        ver = 'html-dataset=' + String(d.documentElement.dataset.version || d.documentElement.dataset.build);
      }
      ctx.versionMark = ver || '取不到（無已知版本標記）';
    } catch (e6) { ctx.versionMark = '取不到（' + String((e6 && e6.message) || e6) + '）'; }
    return ctx;
  }

  function currentHref() {
    try {
      if (w.location && typeof w.location.href === 'string') return w.location.href;
      return '取不到（location.href 非字串）';
    } catch (e) { return '取不到（' + String((e && e.message) || e) + '）'; }
  }

  function startBurst(trigger) {
    var now = nowMs();
    if (trigger !== 'cold' && trigger !== 'route-queued' && now - lastBurstAt < ROUTE_MIN_GAP_MS) {
      // 不靜默丟棄：合併計數，並排隊在間隔屆滿時補一個 burst。
      mergedBursts += 1;
      rec.mergedBursts = mergedBursts;
      if (!queuedBurstTimer) {
        queuedBurstTimer = w.setTimeout(function () {
          queuedBurstTimer = null;
          startBurst('route-queued');
        }, ROUTE_MIN_GAP_MS - (now - lastBurstAt));
      }
      render();
      return null;
    }
    lastBurstAt = now;
    burstSeq += 1;
    var burst = { id: burstSeq, trigger: trigger, href: currentHref(), context: contextSnapshot(), merged: mergedBursts, samples: [] };
    rec.bursts.push(burst);
    if (rec.bursts.length > MAX_BURSTS) rec.bursts.splice(0, rec.bursts.length - MAX_BURSTS);
    for (var i = 0; i < OFFSETS.length; i++) {
      (function (offset) {
        if (offset === 0) {
          sample(burst, 0);
        } else {
          w.setTimeout(function () { sample(burst, offset); }, offset);
        }
      })(OFFSETS[i]);
    }
    return burst;
  }

  // 路由切換偵測（不改 App 程式）：hashchange／popstate／href 輪詢。
  // pushState 型路由不改 href 亦不觸發上述事件者，href 輪詢仍可捕捉 href 變化；
  // 純 DOM 切換而 href 不變者不在本模組捕捉範圍（面板會如實只見 cold burst）。
  function onRoute(trigger) {
    try { lastHref = String(w.location && w.location.href); } catch (e) { /* 忽略 */ }
    startBurst(trigger);
  }
  w.addEventListener('hashchange', function () { onRoute('hashchange'); }, { passive: true });
  w.addEventListener('popstate', function () { onRoute('popstate'); }, { passive: true });
  w.setInterval(function () {
    var href = null;
    try { href = String(w.location && w.location.href); } catch (e) { return; }
    if (href !== lastHref) onRoute('href');
  }, HREF_POLL_MS);

  /* ---- 邊緣滑動嘗試逐項判定（鏡像 swipeback215 條件，只判定不代按） ---- */
  var pending = null; // {x,y,t,id,side,targetDesc,seenBubbleStart,seenBubbleEnd}

  function viewportWidth() {
    if (w.innerWidth) return w.innerWidth;
    if (d.documentElement && d.documentElement.clientWidth) return d.documentElement.clientWidth;
    return 0;
  }

  function isCanvasOrChild(node) {
    var n = node;
    while (n) {
      if (n.tagName && String(n.tagName).toUpperCase() === 'CANVAS') return true;
      n = n.parentNode || n.parentElement || null;
    }
    return false;
  }

  function targetDesc(node) {
    if (!node || !node.tagName) return 'null';
    var out = String(node.tagName);
    if (node.id) out += '#' + node.id;
    if (typeof node.className === 'string' && node.className) {
      out += '.' + node.className.split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    }
    return out;
  }

  function eventTime(e) {
    if (e && typeof e.timeStamp === 'number' && e.timeStamp > 0) return e.timeStamp;
    return Date.now();
  }

  // 與 swipeback215.buttonVisible 逐項相同
  function buttonVisible(btn) {
    if (!btn) return false;
    if (btn.hidden) return false;
    if (btn.getAttribute && btn.getAttribute('aria-hidden') === 'true') return false;
    var style = btn.style || {};
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    if (w.getComputedStyle) {
      try {
        var cs = w.getComputedStyle(btn);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      } catch (e) { /* 忽略 */ }
    }
    if (btn.getClientRects) {
      try {
        if (btn.getClientRects().length === 0) return false;
      } catch (e2) { /* 忽略 */ }
    }
    return true;
  }

  function onTouchStartCapture(e) {
    try {
      if (!e.touches || e.touches.length !== 1) { pending = null; return; }
      var t = e.touches[0];
      var target = t.target || e.target || null;
      var vw = viewportWidth();
      var x = t.clientX;
      var side = null;
      if (vw && x <= EDGE_PX) side = 'left';
      else if (vw && vw - x <= EDGE_PX) side = 'right';
      if (!side) { pending = null; return; } // 只記錄邊緣起手嘗試
      pending = {
        x: x, y: t.clientY, t: eventTime(e),
        id: (typeof t.identifier !== 'undefined') ? t.identifier : null,
        side: side,
        notCanvas: !isCanvasOrChild(target),
        target: targetDesc(target),
        seenBubbleStart: false,
        seenBubbleEnd: false
      };
    } catch (err) { pending = null; }
  }

  function finishSwipe(e, cancelled) {
    if (!pending) return;
    var s = pending;
    pending = null;
    try {
      var endX = null, endY = null, single = false;
      if (cancelled) {
        var ct = (e.changedTouches && e.changedTouches[0]) || null;
        if (ct) { endX = ct.clientX; endY = ct.clientY; }
        single = !!(e.changedTouches && e.changedTouches.length === 1);
      } else {
        single = !(e.touches && e.touches.length > 0) &&
                 !!(e.changedTouches && e.changedTouches.length === 1);
        var t = (e.changedTouches && e.changedTouches[0]) || null;
        if (t) {
          endX = t.clientX; endY = t.clientY;
          if (s.id !== null && typeof t.identifier !== 'undefined' &&
              t.identifier !== s.id) single = false;
        }
      }
      // 判定用未捨入原值，精確鏡像 swipeback215（第106-113行）；捨入只作顯示。
      var dxRaw = (endX === null) ? null : (endX - s.x);
      var inward = (dxRaw === null) ? null : ((s.side === 'left') ? dxRaw : -dxRaw);
      var dyRaw = (endY === null) ? null : Math.abs(endY - s.y);
      var dtRaw = eventTime(e) - s.t;
      var dx = (dxRaw === null) ? null : Math.round(dxRaw * 10) / 10;
      var dy = (dyRaw === null) ? null : Math.round(dyRaw * 10) / 10;
      var dt = Math.round(dtRaw * 10) / 10;
      var btn = null;
      try { btn = d.getElementById('v231back'); } catch (e2) { btn = null; }
      var checks = {
        edge: true, // pending 只在邊緣起手時建立
        inward: inward !== null && inward >= MIN_DX_PX,
        dy: dyRaw !== null && dyRaw <= MAX_DY_PX,
        dt: dtRaw >= 0 && dtRaw <= MAX_MS,
        single: single,
        notCanvas: s.notCanvas,
        btn: !!btn,
        btnT: !!(btn && btn._t),
        btnVisible: buttonVisible(btn),
        // capture 見到而 bubble 未見到 = 中途有 stopPropagation，
        // swipeback215 的 document bubble 監聽同樣收不到（其監聽未用 capture）。
        propagation: s.seenBubbleStart && s.seenBubbleEnd
      };
      var wouldCall = !cancelled && checks.edge && checks.inward && checks.dy &&
        checks.dt && checks.single && checks.notCanvas && checks.btn &&
        checks.btnT && checks.btnVisible && checks.propagation;
      swipeSeq += 1;
      rec.swipes.push({
        n: swipeSeq, side: s.side,
        startX: Math.round(s.x), startY: Math.round(s.y),
        endX: (endX === null ? null : Math.round(endX)),
        endY: (endY === null ? null : Math.round(endY)),
        dx: dx, dy: dy, dt: dt,
        target: s.target, cancelled: !!cancelled,
        checks: checks, wouldCall: wouldCall
      });
      if (rec.swipes.length > MAX_SWIPES) rec.swipes.splice(0, rec.swipes.length - MAX_SWIPES);
      render();
    } catch (err) { /* 診斷失敗不得中斷 App */ }
  }

  // capture 先行記錄；bubble 只標記事件有否傳到 document（判 stopPropagation）。
  d.addEventListener('touchstart', onTouchStartCapture, { passive: true, capture: true });
  d.addEventListener('touchstart', function () {
    if (pending) pending.seenBubbleStart = true;
  }, { passive: true });
  d.addEventListener('touchend', function (e) {
    if (pending) pending.seenBubbleEnd = true;
    finishSwipe(e, false);
  }, { passive: true });
  // touchend 若被 stopPropagation，bubble 收不到：capture 延遲一 tick 補記，
  // 令該次嘗試仍有紀錄且 propagation=N。
  d.addEventListener('touchend', function (e) {
    var p = pending;
    if (!p) return;
    w.setTimeout(function () {
      if (pending === p) finishSwipe(e, false);
    }, 0);
  }, { passive: true, capture: true });
  d.addEventListener('touchcancel', function (e) { finishSwipe(e, true); },
    { passive: true, capture: true });

  startBurst('cold');
})();
