/* KYOTSU NAVI — 共通名前空間・共通テスト（新課程 2025/2026）教科定義 */
(function (g) {
  'use strict';
  var JK = g.JK = {};

  JK.cfg = {
    subjects: [
      { id: 'kokugo',  name: '国語',     short: '国語',   time: 90, full: 200, color: '--s-kokugo',  mark: '国' },
      { id: 'english', name: '英語',     short: '英語',   time: 80, full: 200, color: '--s-english', mark: 'Aa' },
      { id: 'math1a',  name: '数学ⅠA',  short: '数ⅠA',  time: 70, full: 100, color: '--s-math1a',  mark: 'ⅠA' },
      { id: 'math2bc', name: '数学ⅡBC', short: '数ⅡBC', time: 70, full: 100, color: '--s-math2bc', mark: 'ⅡBC' },
      { id: 'science', name: '理科',     short: '理科',   time: 60, full: 200, color: '--s-science', mark: '理' },
      { id: 'social',  name: '地歴公民', short: '社',     time: 60, full: 100, color: '--s-social',  mark: '社' },
      { id: 'info1',   name: '情報Ⅰ',   short: '情報Ⅰ', time: 60, full: 100, color: '--s-info1',   mark: '01' }
    ],
    ranks: [
      { id: 'S', name: 'S 超頻出', short: 'S 超頻出', desc: '毎年必出・明日の模試で最優先' },
      { id: 'A', name: 'A 頻出',   short: 'A 頻出',   desc: '2025〜2026で高確率で出題' },
      { id: 'B', name: 'B 新課程注目', short: 'B 新課程', desc: '新課程で新設・強化された注目単元' }
    ],
    tracks: {
      rikei: { name: '理系（6教科8科目・1000点）', weights: { kokugo: 0.14, english: 0.18, math1a: 0.14, math2bc: 0.16, science: 0.20, social: 0.08, info1: 0.10 } },
      bunkei: { name: '文系（6教科8科目・1000点）', weights: { kokugo: 0.20, english: 0.22, math1a: 0.12, math2bc: 0.10, science: 0.08, social: 0.18, info1: 0.10 } },
      all: { name: '全教科バランス（1000点）', weights: { kokugo: 0.15, english: 0.16, math1a: 0.14, math2bc: 0.14, science: 0.15, social: 0.14, info1: 0.12 } }
    }
  };

  JK.subjectInfo = function (id) {
    for (var i = 0; i < JK.cfg.subjects.length; i++) {
      if (JK.cfg.subjects[i].id === id) return JK.cfg.subjects[i];
    }
    return JK.cfg.subjects[0];
  };

  JK.rankInfo = function (id) {
    for (var i = 0; i < JK.cfg.ranks.length; i++) {
      if (JK.cfg.ranks[i].id === id) return JK.cfg.ranks[i];
    }
    return JK.cfg.ranks[1];
  };

  JK.units = {};
  JK.unitList = [];
  JK.problems = [];
  JK.problemById = {};
  JK.passages = {};
  JK.trends = {};
  JK.flashcards = {};
  JK.hooks = {};

  JK.registerUnits = function (arr) {
    arr.forEach(function (u) {
      if (!JK.units[u.id]) JK.unitList.push(u);
      JK.units[u.id] = u;
    });
  };

  JK.registerPassages = function (map) {
    Object.keys(map).forEach(function (k) { JK.passages[k] = map[k]; });
  };

  JK.registerProblems = function (arr) {
    arr.forEach(function (p) {
      if (JK.problemById[p.id]) return;
      JK.problems.push(p);
      JK.problemById[p.id] = p;
    });
  };

  JK.registerTrend = function (subject, data) {
    JK.trends[subject] = data;
  };

  JK.registerFlashcards = function (subject, cards) {
    JK.flashcards[subject] = (JK.flashcards[subject] || []).concat(cards);
  };
})(window);
