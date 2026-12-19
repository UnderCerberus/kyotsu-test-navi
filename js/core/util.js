/* KYOTSU NAVI — 共通ユーティリティ・時間計算・自動採点 */
(function (g) {
  'use strict';
  var JK = g.JK;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  JK.util = { esc: esc, shuffle: shuffle };

  /* ================= 時間ヘルパ ================= */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function weekStart(d) {
    d = d ? new Date(d) : new Date();
    d.setHours(0, 0, 0, 0);
    var day = d.getDay();
    var diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }
  function hms(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return pad(h) + ':' + pad(m) + ':' + pad(s);
  }
  function hm(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    if (h > 0) return h + '時間 ' + m + '分';
    return m + '分';
  }
  function dateJa(d) {
    var w = '日月火水木金土'.charAt(d.getDay());
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + w + '）';
  }
  JK.time = { pad: pad, dayKey: dayKey, weekStart: weekStart, hms: hms, hm: hm, dateJa: dateJa };

  /* ================= 数値・テキスト・選択の自動採点 ================= */
  function normStr(s) {
    return String(s == null ? '' : s)
      .replace(/[Ａ-Ｚａ-ｚ０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
      .replace(/[－−ー―]/g, '-')
      .replace(/[＋]/g, '+')
      .replace(/[／]/g, '/')
      .replace(/[．]/g, '.')
      .replace(/\s+/g, '')
      .trim();
  }

  function parseNum(raw) {
    var s = normStr(raw);
    if (!s) return { blank: true };
    // 簡易数式評価（分数・√・π をサポート）
    var expr = s
      .replace(/(\d)(√|π)/g, '$1*$2')
      .replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)')
      .replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)')
      .replace(/π/g, 'Math.PI')
      .replace(/\^/g, '**');
    if (!/^[0-9+\-*/().MathsqrtPI\s]+$/.test(expr)) return { invalid: true };
    try {
      /* jshint evil:true */
      var v = Function('"use strict"; return (' + expr + ');')();
      if (typeof v !== 'number' || !isFinite(v)) return { invalid: true };
      return { val: v };
    } catch (e) {
      return { invalid: true };
    }
  }

  function checkPart(part, input) {
    if (part.type === 'choice') {
      if (input == null || input === '') return { ok: false, blank: true };
      return { ok: Number(input) === Number(part.answer) };
    }
    if (part.type === 'multi') {
      if (!input || !input.length) return { ok: false, blank: true };
      var a = input.slice().sort(function (x, y) { return x - y; });
      var b = part.answer.slice().sort(function (x, y) { return x - y; });
      return { ok: a.length === b.length && a.every(function (v, i) { return v === b[i]; }) };
    }
    if (part.type === 'num') {
      var p = parseNum(input);
      if (p.blank) return { ok: false, blank: true };
      if (p.invalid) return { ok: false, invalid: true };
      var target = typeof part.answer === 'number' ? part.answer : parseNum(part.answer).val;
      var tol = part.tol != null ? part.tol : Math.max(1e-4, Math.abs(target) * 1e-3);
      return { ok: Math.abs(p.val - target) <= tol };
    }
    if (part.type === 'text') {
      var t = normStr(input).toLowerCase();
      if (!t) return { ok: false, blank: true };
      var alts = Array.isArray(part.answer) ? part.answer : [part.answer];
      var ok = alts.some(function (ans) { return normStr(ans).toLowerCase() === t; });
      return { ok: ok };
    }
    if (part.type === 'order') {
      if (!input || !input.length) return { ok: false, blank: true };
      var expected = part.answer;
      return { ok: input.length === expected.length && input.every(function (w, i) { return w === expected[i]; }) };
    }
    return { ok: false };
  }

  function displayAnswer(part) {
    var NUM = '①②③④⑤⑥⑦⑧⑨⑩';
    if (part.answerText) return part.answerText;
    if (part.type === 'choice') {
      var c = part.choices[part.answer];
      return NUM.charAt(part.answer) + ' ' + (typeof c === 'string' ? c : (c.t || ''));
    }
    if (part.type === 'multi') {
      return part.answer.map(function (idx) { return NUM.charAt(idx); }).join('・');
    }
    if (part.type === 'order') return part.answer.join(' ');
    if (Array.isArray(part.answer)) return part.answer[0];
    return String(part.answer);
  }

  JK.check = { part: checkPart, displayAnswer: displayAnswer, parseNum: parseNum };
})(window);
