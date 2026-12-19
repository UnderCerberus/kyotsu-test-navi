/* KYOTSU NAVI — 誤答分析・要復習カード自動連動・ToDo 管理 */
(function () {
  'use strict';
  var store = JK.store;
  var DAY = 864e5;

  var CAUSES = [
    { id: 'knowledge', name: '公式・知識があいまい', w: 1.3 },
    { id: 'blank',     name: '方針が立たなかった',   w: 1.5 },
    { id: 'data',      name: '図表・資料の読み違い', w: 1.0 },
    { id: 'calc',      name: '計算・トレースミス',   w: 0.8 },
    { id: 'time',      name: '時間が足りなかった',   w: 0.6 }
  ];

  function causeWeight(id) {
    for (var i = 0; i < CAUSES.length; i++) if (CAUSES[i].id === id) return CAUSES[i].w;
    return 1.0;
  }

  function attempts() { return store.s.attempts; }
  function todos() { return store.s.todos; }
  function uid(prefix) { return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); }

  function unitStats(unit, days) {
    var since = days ? Date.now() - days * DAY : 0, n = 0, ok = 0, miss = 0;
    attempts().forEach(function (a) {
      if (a.unit !== unit || a.ts < since) return;
      n++;
      if (a.ok) ok++; else miss++;
    });
    return { n: n, ok: ok, miss: miss, acc: n ? ok / n : null };
  }

  function subjectAcc(subject) {
    var list = attempts().filter(function (a) { return a.subject === subject; }).slice(-30);
    if (!list.length) return null;
    return list.filter(function (a) { return a.ok; }).length / list.length;
  }

  function subjectTodayCount(subject) {
    var today = JK.time.dayKey();
    var since = new Date(today + 'T00:00:00').getTime();
    return attempts().filter(function (a) { return a.subject === subject && a.ts >= since; }).length;
  }

  function weakUnits(limit) {
    var map = {};
    attempts().slice(-500).forEach(function (a) {
      var m = map[a.unit] || (map[a.unit] = { unit: a.unit, n: 0, ok: 0 });
      m.n++;
      if (a.ok) m.ok++;
    });
    var arr = Object.keys(map).map(function (k) { var m = map[k]; m.acc = m.ok / m.n; return m; })
      .filter(function (m) { return JK.units[m.unit]; });
    arr.sort(function (x, y) { return (x.acc - y.acc) || (y.n - x.n); });
    return arr.slice(0, limit || 5);
  }

  function causeStats(days) {
    var since = Date.now() - (days || 30) * DAY, out = {}, total = 0;
    attempts().forEach(function (a) {
      if (a.ok || a.ts < since || !a.cause) return;
      out[a.cause] = (out[a.cause] || 0) + 1;
      total++;
    });
    return { total: total, by: out };
  }

  function openReview(unit) {
    return todos().filter(function (t) { return t.kind === 'review' && t.unit === unit && !t.done; })[0] || null;
  }

  JK.todo = {
    list: todos,
    openReview: openReview,
    openReviews: function () { return todos().filter(function (t) { return t.kind === 'review' && !t.done; }); },
    add: function (t) {
      t.id = t.id || uid('t');
      t.created = t.created || Date.now();
      t.done = t.done || null;
      todos().unshift(t);
      store.save();
      store.emit('todo');
      return t;
    },
    addManual: function (title) {
      return JK.todo.add({ kind: 'manual', title: title });
    },
    toggle: function (id) {
      todos().forEach(function (t) { if (t.id === id) t.done = t.done ? null : Date.now(); });
      store.save();
      store.emit('todo');
    },
    remove: function (id) {
      store.s.todos = todos().filter(function (t) { return t.id !== id; });
      store.save();
      store.emit('todo');
    },
    finishReview: function (id, okCount, total) {
      var passed = total > 0 && okCount / total >= 0.7;
      todos().forEach(function (t) {
        if (t.id !== id) return;
        t.tries = (t.tries || 0) + 1;
        t.last = { ok: okCount, total: total, ts: Date.now() };
        if (passed) t.done = Date.now();
      });
      store.save();
      store.emit('todo');
      return passed;
    }
  };

  function reconcile(problem, attempt) {
    if (attempt.ok) return { created: [] };
    var unit = JK.units[attempt.unit];
    if (!unit) return { created: [] };
    var w = attempt.gaveUp ? 1.5 : causeWeight(attempt.cause);
    var created = [];
    var targetUnit = (unit.prereq && unit.prereq.length && w >= 1.2 && JK.units[unit.prereq[0]]) ? unit.prereq[0] : unit.id;
    if (w >= 0.8 && !openReview(targetUnit)) {
      var tu = JK.units[targetUnit];
      var reason = targetUnit === unit.id
        ? '「' + (problem ? problem.title : unit.name) + '」で誤答。模試前に同単元の頻出問題を再確認します'
        : '「' + unit.name + '」の誤答から自動生成。前提となる「' + tu.name + '」を優先復習します';
      created.push(JK.todo.add({
        kind: 'review',
        unit: targetUnit,
        title: '要復習：' + tu.name,
        reason: reason,
        fromPid: attempt.pid,
        fromAttempt: attempt.id
      }));
    }
    return { created: created };
  }

  JK.analysis = {
    CAUSES: CAUSES,
    unitStats: unitStats,
    subjectAcc: subjectAcc,
    subjectTodayCount: subjectTodayCount,
    weakUnits: weakUnits,
    causeStats: causeStats,
    lastByProblem: function () {
      var map = {};
      attempts().forEach(function (a) { map[a.pid] = a; });
      return map;
    },
    log: function (problem, data) {
      var a = {
        id: uid('a'),
        pid: data.pid,
        subject: data.subject,
        unit: data.unit,
        rank: data.rank || 'A',
        kind: data.kind || 'exam',
        ok: !!data.ok,
        gaveUp: !!data.gaveUp,
        parts: data.parts || [],
        cause: data.gaveUp ? 'blank' : null,
        ts: Date.now(),
        sec: data.sec || 0
      };
      attempts().push(a);
      if (attempts().length > 3000) attempts().splice(0, attempts().length - 3000);
      var r = reconcile(problem, a);
      store.save();
      store.emit('attempt', a);
      return { attempt: a, created: r.created };
    },
    setCause: function (problem, attemptId, cause) {
      var a = attempts().filter(function (x) { return x.id === attemptId; })[0];
      if (!a) return { created: [] };
      a.cause = cause;
      var r = reconcile(problem, a);
      store.save();
      store.emit('attempt', a);
      return r;
    }
  };
})();
