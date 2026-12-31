/* zoomdiag216.js — v216 畫面放大診斷模組
 * 只量度、不修復：啟動門檻、採樣 burst、最闊元素掃描、讀數面板。
 * 除自己的讀數面板外不寫入任何 DOM；監聽一律 passive、不 preventDefault。
 * 只掛 window.__zoomdiag216 一個紀錄物件。
 */
(function () {
  'use strict';

  var w = window;
  var d = document;

  // 啟動門檻：iOS 原生殼（webkit.messageHandlers）或 localStorage 旗標。
  var enabled = false;
  try {
    if (w.webkit && w.webkit.messageHandlers) enabled = true;
  } catch (e) { /* 忽略 */ }
  if (!enabled) {
    try {
      if (w.localStorage && w.localStorage.getItem('zz_diag216') === '1') enabled = true;
    } catch (e2) { /* 忽略 */ }
  }
  if (!enabled) return; // 靜默退出，不留痕跡
  if (w.__zoomdiag216) return; // 防重複載入

  var OFFSETS = [0, 100, 300, 600, 1000, 2000];
  var MAX_SCAN = 20000;

  var rec = {
    bursts: [],        // 每 burst：{id, samples:[...]}
    wide: null,        // 最近一次最闊元素結果字串
    wideTruncated: false,
    panel: null
  };
  w.__zoomdiag216 = rec;

  var t0 = Date.now();
  var burstSeq = 0;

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
      if (s.clientW) {
        s.ratio = Math.round((s.scrollW / s.clientW) * 1000) / 1000;
      }
    } catch (e) {
      s.err = String((e && e.message) || e);
    }
    burst.samples.push(s);

    if (offset === 1000) {
      try { scanWide(); } catch (e3) {
        rec.wide = 'wide: err ' + String((e3 && e3.message) || e3);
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

  function ensurePanel() {
    if (rec.panel && rec.panel.parentNode) return rec.panel;
    var p = d.createElement('div');
    p.id = 'zoomdiag216-panel';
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

  function render() {
    try {
      var p = ensurePanel();
      var lines = ['ZOOMDIAG v216'];
      var burst = rec.bursts[rec.bursts.length - 1];
      if (burst) {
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
              ' r=' + fmt3(s.ratio)
            );
          }
        }
      }
      if (rec.wide) lines.push(rec.wide);
      p.textContent = lines.join('\n');
    } catch (e) { /* 面板失敗不得中斷 App */ }
  }

  function startBurst() {
    burstSeq += 1;
    var burst = { id: burstSeq, samples: [] };
    rec.bursts.push(burst);
    for (var i = 0; i < OFFSETS.length; i++) {
      (function (offset) {
        if (offset === 0) {
          sample(burst, 0);
        } else {
          w.setTimeout(function () { sample(burst, offset); }, offset);
        }
      })(OFFSETS[i]);
    }
  }

  w.addEventListener('click', startBurst, { passive: true });
  w.addEventListener('touchend', startBurst, { passive: true });

  startBurst();
})();
