/* KYOTSU NAVI — 起動・モード切替・勉強タイマー・共通テスト全教科タブ */
(function () {
  'use strict';
  var store = JK.store, T = JK.time, esc = JK.util.esc;
  function $(id) { return document.getElementById(id); }

  var tm = { paused: false, session: 0, last: Date.now(), sinceSave: 0 };
  function running() { return store.s.mode === 'exam' && !tm.paused; }

  function drawTimer() {
    var on = store.s.mode === 'exam';
    $('timerBox').classList.toggle('hidden', !on);
    $('timerBox').classList.toggle('paused', tm.paused);
    $('tClock').textContent = T.hms(tm.session);
    $('tState').textContent = tm.paused ? '一時停止中' : '演習中';
    $('tPause').textContent = tm.paused ? '再開' : '一時停止';
    $('tToday').textContent = '今日の合計 ' + T.hm(store.s.timer.days[T.dayKey()] || 0);
    $('miniTimer').classList.toggle('on', on);
    $('miniClock').textContent = T.hms(tm.session);
  }

  function tickTimer() {
    var now = Date.now();
    if (running()) {
      var dt = Math.min(5, (now - tm.last) / 1000);
      if (dt > 0) {
        var key = T.dayKey(), days = store.s.timer.days, bs = store.s.timer.bySubject;
        tm.session += dt;
        days[key] = (days[key] || 0) + dt;
        bs[store.s.subject] = (bs[store.s.subject] || 0) + dt;
        tm.sinceSave += dt;
        if (tm.sinceSave >= 15) { tm.sinceSave = 0; store.save(); store.emit('timer'); }
      }
    }
    tm.last = now;
    drawTimer();
  }

  function renderTabs() {
    var wrap = $('subjectTabs');
    var cur = store.s.subject;
    wrap.innerHTML = JK.cfg.subjects.map(function (s) {
      var cnt = JK.problems.filter(function (p) { return p.subject === s.id; }).length;
      return '<button type="button" class="tab' + (cur === s.id ? ' on' : '') + '" role="tab" aria-selected="' + (cur === s.id) + '" data-subject="' + esc(s.id) + '" style="--sc:var(' + s.color + ')">' +
        '<i class="t-dot"></i>' + esc(s.name) + '<span class="t-cnt">' + cnt + '</span></button>';
    }).join('');
    wrap.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { app.setSubject(b.getAttribute('data-subject')); });
    });
  }

  function renderStage() {
    var mode = store.s.mode, subj = store.s.subject;
    $('modeExam').classList.toggle('on', mode === 'exam');
    $('modeGuide').classList.toggle('on', mode === 'guide');
    $('modeExam').setAttribute('aria-pressed', mode === 'exam');
    $('modeGuide').setAttribute('aria-pressed', mode === 'guide');
    $('modeHint').textContent = mode === 'exam'
      ? '予想問題モード：解いて採点 → 誤答単元が自動でToDo「要復習」に入ります。'
      : '頻出傾向・直前まとめ：2025/2026分析・フラッシュ暗記カード・計算補助（タイマー停止中）。';

    renderTabs();
    JK.exam.unmount();
    JK.guide.unmount();

    var el = $('stage');
    var subInfo = JK.subjectInfo(subj);
    el.style.setProperty('--sc', 'var(' + subInfo.color + ')');
    if (mode === 'exam') JK.exam.mount(el, subj);
    else JK.guide.mount(el, subj);
    drawTimer();
  }

  var app = JK.app = {
    setMode: function (mode) {
      if (store.s.mode !== mode) {
        store.s.mode = mode;
        tm.last = Date.now();
        if (mode === 'exam') tm.paused = false;
        else store.emit('timer');
        store.saveNow();
      }
      renderStage();
    },
    setSubject: function (subj) {
      store.s.subject = subj;
      store.save();
      renderStage();
    },
    startDrill: function (todoId) {
      var todo = JK.todo.list().filter(function (t) { return t.id === todoId; })[0];
      if (!todo || !JK.units[todo.unit]) return;
      store.s.subject = JK.units[todo.unit].subject;
      store.s.mode = 'exam';
      tm.paused = false;
      store.saveNow();
      renderStage();
      JK.exam.startDrill(todoId);
      $('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    setTheme: function (t) {
      store.s.theme = t;
      document.documentElement.setAttribute('data-theme', t);
      $('themeBtn').textContent = t === 'dark' ? 'ライト表示' : 'ダーク表示';
      store.save();
    }
  };

  function boot() {
    app.setTheme(store.s.theme === 'light' ? 'light' : 'dark');
    JK.exam.loadCustom();
    JK.dash.init();

    $('modeExam').addEventListener('click', function () { app.setMode('exam'); });
    $('modeGuide').addEventListener('click', function () { app.setMode('guide'); });
    $('themeBtn').addEventListener('click', function () { app.setTheme(store.s.theme === 'dark' ? 'light' : 'dark'); });
    $('tPause').addEventListener('click', function () {
      tm.paused = !tm.paused;
      tm.last = Date.now();
      store.save();
      store.emit('timer');
      drawTimer();
    });
    $('tReset').addEventListener('click', function () { tm.session = 0; drawTimer(); });
    document.addEventListener('visibilitychange', function () { tm.last = Date.now(); if (document.hidden) store.saveNow(); });

    renderStage();
    setInterval(tickTimer, 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
