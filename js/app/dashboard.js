/* KYOTSU NAVI — 共通テスト模試・本番 逆算ダッシュボード */
(function () {
  'use strict';
  var store = JK.store, T = JK.time, esc = JK.util.esc;
  function $(id) { return document.getElementById(id); }

  function nextRealKyotsu(now) {
    var y = now.getMonth() >= 1 ? now.getFullYear() + 1 : now.getFullYear();
    var d = new Date(y, 0, 13, 9, 30, 0, 0);
    while (d.getDay() !== 6) d.setDate(d.getDate() + 1);
    if (d <= now) {
      d = new Date(y + 1, 0, 13, 9, 30, 0, 0);
      while (d.getDay() !== 6) d.setDate(d.getDate() + 1);
    }
    return d;
  }

  function resolveExam(profile, now) {
    now = now || new Date();
    var real = nextRealKyotsu(now);
    if (profile.examKind === 'real') {
      return { date: real, label: '大学入学共通テスト 本番（1日目）', basis: '1月13日以降の最初の土曜日 09:30 開始として計算', real: real };
    }
    if (profile.examDate && /^\d{4}-\d{2}-\d{2}$/.test(profile.examDate)) {
      var parts = profile.examDate.split('-').map(Number);
      var hm = (profile.examTime || '09:00').split(':').map(Number);
      var d = new Date(parts[0], parts[1] - 1, parts[2], hm[0] || 9, hm[1] || 0, 0, 0);
      if (d > now) {
        return {
          date: d,
          label: profile.examKind === 'mock' ? '明日の共通テスト模試' : '指定した試験日',
          basis: '設定日時（' + T.dateJa(d) + ' ' + T.pad(d.getHours()) + ':' + T.pad(d.getMinutes()) + ' 開始）までのカウントダウン',
          real: real
        };
      }
    }
    var tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0, 0, 0);
    return { date: tom, label: '明日の共通テスト模試', basis: '明日 09:00 開始として自動設定', real: real };
  }

  var lastExam = null;

  function renderProfile() {
    var p = store.s.profile;
    $('dProfile').innerHTML =
      '<div class="card-h">模試・目標スコア設定<span class="sp">変更するとカウントダウンと教科別ノルマが即時更新されます</span></div>' +
      '<div class="pf-grid">' +
      '<div class="field"><label for="fKind">ターゲット試験</label><select id="fKind" class="sel">' +
      '<option value="mock"' + (p.examKind === 'mock' ? ' selected' : '') + '>明日の共通テスト模試</option>' +
      '<option value="real"' + (p.examKind === 'real' ? ' selected' : '') + '>共通テスト本番（1月）</option>' +
      '<option value="custom"' + (p.examKind === 'custom' ? ' selected' : '') + '>任意の日付を指定</option>' +
      '</select></div>' +
      '<div class="field"><label for="fTrack">文理・受験型</label><select id="fTrack" class="sel">' +
      Object.keys(JK.cfg.tracks).map(function (k) {
        return '<option value="' + k + '"' + (p.track === k ? ' selected' : '') + '>' + esc(JK.cfg.tracks[k].name) + '</option>';
      }).join('') +
      '</select></div>' +
      '<div class="field"><label for="fCur">現在の模試スコア（/1000点）</label><input id="fCur" class="inp" type="number" min="0" max="1000" step="10" value="' + esc(p.curScore) + '"></div>' +
      '<div class="field"><label for="fTarget">目標スコア（/1000点）</label><input id="fTarget" class="inp" type="number" min="0" max="1000" step="10" value="' + esc(p.targetScore) + '"></div>' +
      '<div class="field"><label for="fDate">模試・試験日</label><input id="fDate" class="inp" type="date" value="' + esc(p.examDate || '') + '"></div>' +
      '</div>' +
      '<div class="pf-foot">' +
      '<span class="dim small">学習記録（このブラウザの localStorage に自動保存）</span>' +
      '<span class="grow"></span>' +
      '<button class="btn ghost sm" id="dExport" type="button">JSON書き出し</button>' +
      '<button class="btn ghost sm" id="dImport" type="button">読み込み</button>' +
      '<button class="btn ghost sm danger" id="dWipe" type="button">全削除</button>' +
      '<input id="dImportFile" type="file" accept=".json,application/json" hidden></div>';

    function upd() {
      p.examKind = $('fKind').value;
      p.track = $('fTrack').value;
      var c = parseInt($('fCur').value, 10), t = parseInt($('fTarget').value, 10);
      if (isFinite(c)) p.curScore = Math.max(0, Math.min(1000, c));
      if (isFinite(t)) p.targetScore = Math.max(0, Math.min(1000, t));
      p.examDate = $('fDate').value || p.examDate;
      store.save();
      refresh();
      store.emit('profile');
    }
    ['fKind', 'fTrack', 'fCur', 'fTarget', 'fDate'].forEach(function (id) {
      $(id).addEventListener('change', upd);
      if (id === 'fCur' || id === 'fTarget') $(id).addEventListener('input', upd);
    });

    $('dExport').addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([store.exportJson()], { type: 'application/json' }));
      a.download = 'kyotsu-navi-' + T.dayKey() + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    });
    $('dImport').addEventListener('click', function () { $('dImportFile').click(); });
    $('dImportFile').addEventListener('change', function () {
      var f = this.files && this.files[0], inp = this;
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        inp.value = '';
        if (!window.confirm('学習記録を「' + f.name + '」で置き換えますか？')) return;
        try { store.importJson(String(r.result)); window.location.reload(); }
        catch (e) { window.alert('読み込みに失敗しました: ' + e.message); }
      };
      r.readAsText(f);
    });
    $('dWipe').addEventListener('click', function () {
      if (!window.confirm('学習記録をすべて初期化しますか？')) return;
      store.reset(); window.location.reload();
    });
  }

  function renderCountdownShell() {
    $('dCount').innerHTML =
      '<div class="card-h">試験開始までのカウントダウン<span class="sp" id="cdBadge"></span></div>' +
      '<div class="cd-title" id="cdTitle"></div>' +
      '<div class="cd-main" aria-live="off">' +
      '<span><span class="cd-num" id="cdD">–</span><span class="cd-unit">日</span></span>' +
      '<span><span class="cd-num" id="cdH">–</span><span class="cd-unit">時間</span></span>' +
      '<span><span class="cd-num" id="cdM">–</span><span class="cd-unit">分</span></span>' +
      '<span class="cd-sec"><span id="cdS">–</span> 秒</span></div>' +
      '<div class="cd-date" id="cdDate"></div><div class="cd-basis" id="cdBasis"></div>';
  }

  function tick() {
    var now = new Date();
    if (!lastExam) return;
    var ms = Math.max(0, lastExam.date - now), s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
    $('cdD').textContent = d;
    $('cdH').textContent = T.pad(h);
    $('cdM').textContent = T.pad(m);
    $('cdS').textContent = T.pad(s % 60);
    var mini = $('miniCd');
    if (mini) {
      mini.innerHTML = (d > 0 ? '試験まで <b>' + d + '</b>日 ' : '開始まで ') + '<b>' + T.pad(h) + '</b>:<b>' + T.pad(m) + '</b>';
    }
  }

  function refresh() {
    var p = store.s.profile, now = new Date();
    var exam = lastExam = resolveExam(p, now);

    $('cdBadge').innerHTML = '<span class="badge b-S">' + (p.examKind === 'real' ? '本番モード' : '模試直前モード') + '</span>';
    $('cdTitle').textContent = exam.label + ' まで あと';
    var realDays = Math.max(0, Math.ceil((exam.real - now) / 864e5));
    $('cdDate').innerHTML =
      '<span>目標日時 <b>' + esc(T.dateJa(exam.date)) + '</b></span>' +
      (p.examKind !== 'real' ? '<span class="dim">共通テスト本番まで あと ' + realDays + ' 日</span>' : '');
    $('cdBasis').textContent = exam.basis;
    tick();

    // スコアギャップ
    var cur = Number(p.curScore) || 0, tar = Number(p.targetScore) || 0;
    var gap = tar - cur;
    var solvedTotal = store.s.attempts.length;
    var okTotal = store.s.attempts.filter(function (a) { return a.ok; }).length;
    var accPct = solvedTotal ? Math.round((okTotal / solvedTotal) * 100) : null;
    $('dGap').innerHTML =
      '<div class="card-h">目標スコアギャップ & 直前戦略</div>' +
      '<div class="gap-row">' +
      '<div class="gap-box"><b>' + cur + '</b><span>現在 (' + Math.round(cur / 10) + '%)</span></div>' +
      '<div class="gap-arrow">→</div>' +
      '<div class="gap-box"><b>' + tar + '</b><span>目標 (' + Math.round(tar / 10) + '%)</span></div></div>' +
      '<div class="hero">' + (gap > 0 ? '+' + gap : gap) + ' 点<small>' + (gap > 0 ? '目標まであと' : '目標クリア圏内') + '</small></div>' +
      '<div style="margin-top:8px">' +
      '<div class="kv"><span>収録予想問題（全7教科）</span><b>' + JK.problems.length + ' 題</b></div>' +
      '<div class="kv"><span>累計演習 / 正答率</span><b>' + solvedTotal + ' 問 / ' + (accPct === null ? '—' : accPct + '%') + '</b></div>' +
      '<div class="kv"><span>未完了の要復習カード</span><b>' + JK.todo.openReviews().length + ' 件</b></div>' +
      '</div>' +
      '<div class="note info small" style="margin-top:9px">明日の模試で即効性が高いのは <b>S 超頻出</b>（情報Ⅰ・データ分析・実用文・統計的推測・Fact/Opinion）の最終確認です。</div>';

    // 教科別 直前ノルマ
    var tr = JK.cfg.tracks[p.track] || JK.cfg.tracks.rikei;
    var doneSum = 0, targetSum = 0;
    var rows = JK.cfg.subjects.map(function (sub) {
      var w = tr.weights[sub.id] || 0.14;
      var target = Math.max(1, Math.round(w * 14));
      var done = JK.analysis.subjectTodayCount(sub.id);
      doneSum += Math.min(done, target);
      targetSum += target;
      var pct = Math.min(100, Math.round((done / target) * 100));
      return '<div class="norma-row" style="--sc:var(' + sub.color + ')">' +
        '<span class="n-sub"><i class="n-dot"></i>' + esc(sub.short) + '</span>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<span class="mono small">' + done + ' / ' + target + ' 問</span></div>';
    }).join('');
    var totalPct = targetSum ? Math.round((doneSum / targetSum) * 100) : 0;
    $('dNorma').innerHTML =
      '<div class="card-h">今日の直前ノルマ（教科別）<span class="sp">達成率 <b>' + totalPct + '%</b></span></div>' +
      '<div class="small dim">文理設定に応じて各教科の目標演習数を配分しています。</div>' +
      '<div class="norma-list">' + rows + '</div>' +
      (JK.todo.openReviews().length ? '<div class="note warn small" style="margin-top:9px">要復習カードが <b>' + JK.todo.openReviews().length + ' 件</b> あります。右のToDoから優先消化しましょう。</div>' : '');

    renderStats();
  }

  function renderTodo() {
    var list = JK.todo.list();
    var open = list.filter(function (t) { return !t.done; });
    var done = list.filter(function (t) { return t.done; }).slice(0, 5);
    var h = '<div class="card-h">ToDo & 自動「要復習」リスト<span class="sp">未完了 ' + open.length + ' 件</span></div><div class="todo-list">';
    if (!open.length && !done.length) {
      h += '<div class="dim small">問題を間違えると、該当単元の「要復習」カードが自動で追加されます。自分の確認タスクも下から追加できます。</div>';
    }
    open.concat(done).forEach(function (t) {
      var rev = t.kind === 'review';
      h += '<div class="todo' + (rev ? ' review' : '') + (t.done ? ' done' : '') + '">' +
        (rev ? '<span class="badge b-warn">要復習</span>' : '<input type="checkbox" data-toggle="' + esc(t.id) + '"' + (t.done ? ' checked' : '') + ' aria-label="完了">') +
        '<span class="t-title">' + esc(t.title) + (t.done ? ' <span class="badge b-ok">完了</span>' : '') + '</span>' +
        (rev && !t.done
          ? '<button class="btn primary sm" data-drill="' + esc(t.id) + '">復習する</button>'
          : '<button class="btn ghost sm" data-del="' + esc(t.id) + '" aria-label="削除">✕</button>') +
        (t.reason ? '<span class="t-why">' + esc(t.reason) + (t.last ? ' ／ 前回 ' + t.last.ok + '/' + t.last.total + ' 問正解' : '') + '</span>' : '') +
        '</div>';
    });
    h += '</div><div class="todo-add"><input id="todoNew" class="inp" placeholder="直前確認メモを追加（例：古文助動詞の接続）" maxlength="80"><button class="btn sm" id="todoAdd" type="button">追加</button></div>';

    var el = $('dTodo');
    el.innerHTML = h;
    el.querySelectorAll('[data-drill]').forEach(function (b) {
      b.addEventListener('click', function () { JK.app.startDrill(b.getAttribute('data-drill')); });
    });
    el.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { JK.todo.remove(b.getAttribute('data-del')); });
    });
    el.querySelectorAll('[data-toggle]').forEach(function (b) {
      b.addEventListener('change', function () { JK.todo.toggle(b.getAttribute('data-toggle')); });
    });
    function add() {
      var v = $('todoNew').value.trim();
      if (v) JK.todo.addManual(v);
    }
    $('todoAdd').addEventListener('click', add);
    $('todoNew').addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); });
  }

  function renderStats() {
    var days = store.s.timer.days, ws = T.weekStart(), todayKey = T.dayKey();
    var max = 1800, vals = [], d = new Date(ws);
    for (var i = 0; i < 7; i++) {
      var k = T.dayKey(d), v = days[k] || 0;
      vals.push({ k: k, v: v, label: '月火水木金土日'.charAt(i) });
      if (v > max) max = v;
      d.setDate(d.getDate() + 1);
    }
    var weekTotal = vals.reduce(function (a, b) { return a + b.v; }, 0);
    var h = '<div class="card-h">学習時間 & 弱点分析</div>' +
      '<div class="row" style="gap:18px">' +
      '<div><div class="dim small">今日</div><div class="hero" style="font-size:1.4rem">' + esc(T.hm(days[todayKey] || 0)) + '</div></div>' +
      '<div><div class="dim small">今週の合計</div><div class="hero" style="font-size:1.4rem">' + esc(T.hm(weekTotal)) + '</div></div></div>' +
      '<div class="week-chart" role="img" aria-label="今週の学習時間">';
    vals.forEach(function (x) {
      h += '<div class="wc' + (x.k === todayKey ? ' today' : '') + '" title="' + x.label + '曜: ' + esc(T.hm(x.v)) + '"><i style="height:' +
        Math.max(4, (x.v / max * 100)).toFixed(1) + '%"></i><span>' + x.label + '</span></div>';
    });
    h += '</div>';

    var weak = JK.analysis.weakUnits(4);
    h += '<div class="sec-h">正答率の低い単元</div>';
    if (!weak.length) {
      h += '<div class="dim small">予想問題を解くと、弱点単元とミスの傾向がここに自動集計されます。</div>';
    } else {
      h += '<div class="weak">';
      weak.forEach(function (m) {
        var u = JK.units[m.unit];
        var sub = JK.subjectInfo(u.subject);
        h += '<div class="weak-row" style="--sc:var(' + sub.color + ')">' +
          '<span>' + esc(u.short || u.name) + ' <span class="dim">' + esc(sub.short) + '</span></span>' +
          '<div class="bar"><i style="width:' + Math.round(m.acc * 100) + '%"></i></div>' +
          '<b class="mono">' + Math.round(m.acc * 100) + '%</b></div>';
      });
      h += '</div>';
    }

    var cs = JK.analysis.causeStats(30);
    if (cs.total) {
      h += '<div class="sec-h">ミスの原因</div><div class="row" style="gap:6px">';
      JK.analysis.CAUSES.forEach(function (c) {
        if (cs.by[c.id]) h += '<span class="badge">' + esc(c.name) + ' ' + cs.by[c.id] + '</span>';
      });
      h += '</div>';
    }
    $('dStats').innerHTML = h;
  }

  JK.dash = {
    refresh: refresh,
    init: function () {
      renderProfile();
      renderCountdownShell();
      refresh();
      renderTodo();
      setInterval(tick, 1000);
      store.on('attempt', refresh);
      store.on('todo', function () { renderTodo(); refresh(); });
      store.on('timer', renderStats);
    }
  };
})();
