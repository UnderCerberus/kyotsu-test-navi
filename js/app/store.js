/* KYOTSU NAVI — localStorage 永続化・イベントバス */
(function () {
  'use strict';
  var KEY = 'kyotsu_navi_v1';

  function tomorrowIso() {
    var d = new Date();
    d.setDate(d.getDate() + 1);
    return JK.time.dayKey(d);
  }

  function defaults() {
    return {
      theme: 'dark',
      mode: 'exam', // 'exam' | 'guide'
      subject: 'math1a',
      profile: {
        track: 'rikei',        // rikei | bunkei | all
        curScore: 620,         // 現在の模試合計（1000点満点）
        targetScore: 780,      // 目標スコア（1000点満点）
        examKind: 'mock',      // 'mock' (明日の模試) | 'real' (共通テスト本番) | 'custom'
        examDate: tomorrowIso(),
        examTime: '09:00'
      },
      timer: { days: {}, bySubject: {} },
      attempts: [],
      todos: [],
      flashDone: {},
      customProblems: [],
      ui: { filters: {} }
    };
  }

  function merge(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (saved[k] !== undefined) {
        if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof saved[k] === 'object' && !Array.isArray(saved[k])) {
          base[k] = merge(base[k], saved[k]);
        } else {
          base[k] = saved[k];
        }
      }
    });
    return base;
  }

  var state = defaults();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) state = merge(defaults(), JSON.parse(raw));
  } catch (e) { /* ignore */ }

  var listeners = {};
  var saveTimer = null;

  function saveNow() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function save() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 250);
  }

  JK.store = {
    s: state,
    save: save,
    saveNow: saveNow,
    on: function (ev, fn) {
      (listeners[ev] = listeners[ev] || []).push(fn);
    },
    emit: function (ev, data) {
      (listeners[ev] || []).forEach(function (fn) { try { fn(data); } catch (e) { console.error(e); } });
    },
    exportJson: function () { return JSON.stringify(state, null, 2); },
    importJson: function (text) {
      var parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !parsed.profile) throw new Error('形式が正しくありません');
      state = merge(defaults(), parsed);
      JK.store.s = state;
      saveNow();
    },
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      state = defaults();
      JK.store.s = state;
    }
  };
})();
