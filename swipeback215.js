/* swipeback215.js — 《字字有故事》邊緣滑動返回 (v215)
 * 自包含獨立模組：IIFE、'use strict'、無外部依賴。
 * 規格（Wing 定案）：起手距左/右緣 ≤24px 向內撥，水平位移 ≥64px、
 * 垂直位移 ≤40px、歷時 ≤600ms、單指 → 等同按下浮動「← 返回」掣
 * （document.getElementById('v231back').click()），僅當該掣可見且
 * 其 _t 目標存在時觸發，否則不作任何事、不出錯。
 * 監聽全程 passive，不 preventDefault，不干擾點擊/捲動/拖拽。
 */
(function () {
  'use strict';

  var EDGE_PX = 24;      // 起手距邊緣上限
  var MIN_DX_PX = 64;    // 向內水平位移下限
  var MAX_DY_PX = 40;    // 垂直位移上限
  var MAX_MS = 600;      // 歷時上限

  if (typeof document === 'undefined' || !document.addEventListener) return;
  if (typeof window !== 'undefined' && window.__swipeback215) return;
  if (typeof window !== 'undefined') window.__swipeback215 = true;

  var start = null; // {x, y, t, id, side} side: 'left' | 'right'

  function viewportWidth() {
    if (typeof window !== 'undefined' && window.innerWidth) return window.innerWidth;
    if (document.documentElement && document.documentElement.clientWidth) {
      return document.documentElement.clientWidth;
    }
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

  function eventTime(e) {
    if (e && typeof e.timeStamp === 'number' && e.timeStamp > 0) return e.timeStamp;
    return Date.now();
  }

  function onTouchStart(e) {
    try {
      // 多指：取消本次偵測
      if (!e.touches || e.touches.length !== 1) { start = null; return; }
      var t = e.touches[0];
      var target = t.target || e.target || null;
      if (isCanvasOrChild(target)) { start = null; return; }

      var w = viewportWidth();
      if (!w) { start = null; return; }
      var x = t.clientX;
      var side = null;
      if (x <= EDGE_PX) side = 'left';
      else if (w - x <= EDGE_PX) side = 'right';
      if (!side) { start = null; return; } // 中央起手不觸發

      start = {
        x: x,
        y: t.clientY,
        t: eventTime(e),
        id: (typeof t.identifier !== 'undefined') ? t.identifier : null,
        side: side
      };
    } catch (err) {
      start = null;
    }
  }

  function buttonVisible(btn) {
    if (!btn) return false;
    if (btn.hidden) return false;
    if (btn.getAttribute && btn.getAttribute('aria-hidden') === 'true') return false;
    var style = btn.style || {};
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    if (typeof window !== 'undefined' && window.getComputedStyle) {
      try {
        var cs = window.getComputedStyle(btn);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      } catch (err) { /* 忽略，繼續其他判斷 */ }
    }
    if (btn.getClientRects) {
      try {
        if (btn.getClientRects().length === 0) return false;
      } catch (err) { /* 忽略 */ }
    }
    return true;
  }

  function onTouchEnd(e) {
    try {
      if (!start) return;
      var s = start;
      start = null; // 先清除，保證最多觸發一次

      // 仍有其他手指按住 → 多指，不觸發
      if (e.touches && e.touches.length > 0) return;
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      var t = e.changedTouches[0];
      if (s.id !== null && typeof t.identifier !== 'undefined' &&
          t.identifier !== s.id) return;

      var dx = t.clientX - s.x;
      var inward = (s.side === 'left') ? dx : -dx;
      var dy = Math.abs(t.clientY - s.y);
      var dt = eventTime(e) - s.t;

      if (inward < MIN_DX_PX) return;   // 位移不足 / 向外撥
      if (dy > MAX_DY_PX) return;       // 垂直主導（捲頁）
      if (dt < 0 || dt > MAX_MS) return; // 歷時過長

      var btn = document.getElementById('v231back');
      if (!btn || !btn._t) return;      // 無掣或無目標：不作任何事
      if (!buttonVisible(btn)) return;  // 不可見：不觸發
      btn.click();
    } catch (err) {
      start = null; // 任何異常都不出錯、不干擾頁面
    }
  }

  function onTouchCancel() { start = null; }

  var opts = { passive: true };
  document.addEventListener('touchstart', onTouchStart, opts);
  document.addEventListener('touchend', onTouchEnd, opts);
  document.addEventListener('touchcancel', onTouchCancel, opts);
})();
