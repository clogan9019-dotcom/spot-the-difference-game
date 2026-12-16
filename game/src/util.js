// Shared constants, small math helpers, canvas text utilities and storage access.
// Everything in the game hangs off the single global namespace `DT`.
(function () {
  'use strict';

  const DT = (window.DT = window.DT || {});

  DT.W = 1280;
  DT.H = 720;

  // The two scene windows share a 4:3 scene coordinate space (640 x 480).
  DT.PANEL = {
    x: 24,
    rightX: 648,
    y: 112,
    w: 608,
    h: 456,
    sceneW: 640,
    sceneH: 480,
    scale: 608 / 640,
  };
  DT.DOCK = { x: 24, y: 578, w: 1232, h: 126 };

  DT.FONT_UI = "'Trebuchet MS', 'Segoe UI', Verdana, sans-serif";
  DT.FONT_DISPLAY = "Georgia, 'Times New Roman', serif";

  DT.scenes = [];
  DT.registerScene = function (scene) {
    DT.scenes.push(scene);
  };

  DT.clamp = function (v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  };
  DT.lerp = function (a, b, t) {
    return a + (b - a) * t;
  };
  DT.invLerp = function (a, b, v) {
    return DT.clamp((v - a) / (b - a), 0, 1);
  };
  DT.easeOutCubic = function (t) {
    const c = 1 - DT.clamp(t, 0, 1);
    return 1 - c * c * c;
  };
  DT.easeInOut = function (t) {
    const c = DT.clamp(t, 0, 1);
    return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
  };
  DT.easeOutBack = function (t) {
    const c = DT.clamp(t, 0, 1);
    const s = 1.70158;
    return 1 + (s + 1) * Math.pow(c - 1, 3) + s * Math.pow(c - 1, 2);
  };

  // Small deterministic generator for star fields, confetti and decorative speckles.
  DT.mulberry32 = function (seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  DT.formatTime = function (seconds) {
    const s = Math.max(0, Math.ceil(seconds - 0.0001));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  };

  DT.formatScore = function (n) {
    return Math.round(n).toLocaleString('en-US');
  };

  // ---- colour helpers -------------------------------------------------------

  DT.hexToRgb = function (hex) {
    let h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };

  DT.rgba = function (hex, alpha) {
    const c = DT.hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
  };

  DT.mixHex = function (a, b, t) {
    const ca = DT.hexToRgb(a);
    const cb = DT.hexToRgb(b);
    const k = DT.clamp(t, 0, 1);
    const r = Math.round(DT.lerp(ca.r, cb.r, k));
    const g = Math.round(DT.lerp(ca.g, cb.g, k));
    const bl = Math.round(DT.lerp(ca.b, cb.b, k));
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  };

  // ---- rounded rectangle path ----------------------------------------------

  DT.roundRectPath = function (ctx, x, y, w, h, r) {
    const rad = Math.min(typeof r === 'number' ? r : 0, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  DT.fillRoundRect = function (ctx, x, y, w, h, r, fill) {
    DT.roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };

  DT.strokeRoundRect = function (ctx, x, y, w, h, r, stroke, lw) {
    DT.roundRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw || 1;
    ctx.stroke();
  };

  // ---- text helpers ---------------------------------------------------------

  DT.setFont = function (ctx, size, weight, family, style) {
    ctx.font = (style ? style + ' ' : '') + (weight || 400) + ' ' + size + 'px ' + (family || DT.FONT_UI);
  };

  DT.drawText = function (ctx, text, x, y, opts) {
    const o = opts || {};
    ctx.save();
    DT.setFont(ctx, o.size || 14, o.weight || 400, o.family || DT.FONT_UI, o.style);
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    if (o.stroke) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = o.strokeWidth || 3;
      ctx.strokeStyle = o.stroke;
      if (o.shadow) {
        ctx.shadowColor = o.shadow;
        ctx.shadowBlur = o.shadowBlur || 8;
      }
      ctx.strokeText(String(text), x, y);
    } else if (o.shadow) {
      ctx.shadowColor = o.shadow;
      ctx.shadowBlur = o.shadowBlur || 8;
      ctx.shadowOffsetY = o.shadowOffsetY || 0;
    }
    ctx.fillStyle = o.fill || '#f6f0e4';
    ctx.fillText(String(text), x, y);
    ctx.restore();
  };

  // Draws text with manual tracking, which works in every browser build.
  DT.spacedText = function (ctx, text, x, y, spacing, align) {
    const str = String(text);
    ctx.save();
    ctx.textAlign = 'left';
    let total = 0;
    const widths = [];
    for (let i = 0; i < str.length; i++) {
      const w = ctx.measureText(str[i]).width;
      widths.push(w);
      total += w + (i < str.length - 1 ? spacing : 0);
    }
    let start = x;
    if (align === 'center') start = x - total / 2;
    else if (align === 'right') start = x - total;
    let cx = start;
    for (let i = 0; i < str.length; i++) {
      ctx.fillText(str[i], cx, y);
      cx += widths[i] + spacing;
    }
    ctx.restore();
    return total;
  };

  // ---- safe local storage (file:// and private windows can refuse it) --------

  DT.storage = {
    get: function (key, fallback) {
      try {
        const v = window.localStorage.getItem('double-take:' + key);
        return v === null ? fallback : v;
      } catch (err) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem('double-take:' + key, String(value));
      } catch (err) {
        /* storage is optional */
      }
    },
  };

  DT.announce = function (message) {
    const el = document.getElementById('status');
    if (el) el.textContent = message;
  };

  DT.query = function () {
    try {
      return new URLSearchParams(window.location.search || '');
    } catch (err) {
      return new URLSearchParams('');
    }
  };
})();
