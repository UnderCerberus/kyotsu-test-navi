/* KYOTSU NAVI — 共通テスト予想問題エンジン（フィルター・ランダム予想テスト・音声・自動採点・復習連動） */
(function () {
  'use strict';
  var store = JK.store, U = JK.util, esc = U.esc;
  var NUM = '①②③④⑤⑥⑦⑧⑨⑩';
  var root = null, subject = 'math1a';
  var state = { view: 'list', ctx: null };
  var clock = null;
  var activeAudio = null;

  function stopAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (e) { /* ignore */ }
      activeAudio = null;
    }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }

  function fmtSec(s) {
    if (!isFinite(s) || s < 0) return '00:00';
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return JK.time.pad(m) + ':' + JK.time.pad(r);
  }

  function rich(str) {
    if (!str) return '';
    return JK.rich ? JK.rich(str) : esc(str).replace(/\n/g, '<br>');
  }

  function filters() {
    var f = store.s.ui.filters;
    return f[subject] || (f[subject] = { area: '', rank: '', st: '' });
  }

  function stopClock() {
    if (clock) { clearInterval(clock); clock = null; }
    stopAudio();
  }

  function chip(key, val, label, cur) {
    return '<button type="button" class="chip' + (cur === val ? ' on' : '') + '" data-f="' + key + '" data-v="' + esc(val) + '">' + esc(label) + '</button>';
  }

  /* ================= 一覧 ================= */
  function renderList() {
    stopClock();
    var f = filters();
    var subInfo = JK.subjectInfo(subject);
    var all = JK.problems.filter(function (p) { return p.subject === subject; });
    var last = JK.analysis.lastByProblem();
    var areas = [];
    all.forEach(function (p) {
      var u = JK.units[p.unit];
      if (u && areas.indexOf(u.area) < 0) areas.push(u.area);
    });
    if (f.area && areas.indexOf(f.area) < 0) f.area = '';

    var list = all.filter(function (p) {
      var u = JK.units[p.unit];
      if (f.area && (!u || u.area !== f.area)) return false;
      if (f.rank && p.rank !== f.rank) return false;
      var la = last[p.id];
      if (f.st === 'new' && la) return false;
      if (f.st === 'ng' && !(la && !la.ok)) return false;
      if (f.st === 'ok' && !(la && la.ok)) return false;
      return true;
    });

    var h =
      '<div class="sprint-bar">' +
      '<div class="sb-text"><b>明日の模試 直前予想テスト（ランダム出題）</b>' +
      '<span>2025〜2026新課程共通テストの頻出S/A問題から自動で出題セットを組みます。</span></div>' +
      '<button type="button" class="btn primary sm" id="spSubj">' + esc(subInfo.name) + ' 予想セット</button>' +
      '<button type="button" class="btn accent-s sm" id="spAll">全教科ミックス 5問</button>' +
      '<button type="button" class="btn ghost sm" id="exAdd">＋ 問題を追加</button>' +
      '</div>';

    h += '<div class="filters"><span class="lbl">予測ランク</span>' +
      chip('rank', '', 'すべて', f.rank) +
      chip('rank', 'S', 'S 超頻出', f.rank) +
      chip('rank', 'A', 'A 頻出', f.rank) +
      chip('rank', 'B', 'B 新課程注目', f.rank) +
      '</div>';

    if (areas.length > 1) {
      h += '<div class="filters"><span class="lbl">分野・科目</span>' + chip('area', '', 'すべて', f.area) +
        areas.map(function (a) { return chip('area', a, a, f.area); }).join('') + '</div>';
    }

    h += '<div class="filters"><span class="lbl">状態</span>' +
      chip('st', '', 'すべて', f.st) +
      chip('st', 'new', '未挑戦', f.st) +
      chip('st', 'ng', '前回 ×', f.st) +
      chip('st', 'ok', '正解済み', f.st) +
      '<span class="dim small" style="margin-left:auto">' + list.length + ' / ' + all.length + ' 題</span></div>';

    if (!list.length) {
      h += '<div class="note">条件に一致する予想問題がありません。フィルターを「すべて」に戻してください。</div>';
    } else {
      h += '<div class="plist">';
      list.forEach(function (p) {
        var la = last[p.id], u = JK.units[p.unit] || { short: p.unit, name: p.unit };
        h += '<button type="button" class="pcard' + (la ? (la.ok ? ' st-ok' : ' st-ng') : '') + '" data-pid="' + esc(p.id) + '">' +
          '<span class="p-meta">' +
          '<span class="badge b-' + esc(p.rank || 'A') + '">' + esc(JK.rankInfo(p.rank).short) + '</span>' +
          '<span class="badge">' + esc(u.short || u.name) + '</span>' +
          (p.time ? '<span>目安 ' + p.time + '分</span>' : '') +
          '<span>' + p.parts.length + '設問</span>' +
          (la ? (la.ok ? '<span class="badge b-ok">○ 正解</span>' : '<span class="badge b-ng">× 要復習</span>') : '') +
          '</span>' +
          '<span class="p-title">' + esc(p.title) + '</span>' +
          (p.why ? '<span class="p-why">' + esc(p.why) + '</span>' : '') +
          '</button>';
      });
      h += '</div>';
    }

    root.innerHTML = h;

    root.querySelectorAll('[data-f]').forEach(function (b) {
      b.addEventListener('click', function () {
        f[b.getAttribute('data-f')] = b.getAttribute('data-v');
        store.save();
        renderList();
      });
    });
    root.querySelectorAll('[data-pid]').forEach(function (b) {
      b.addEventListener('click', function () {
        openProblem(JK.problemById[b.getAttribute('data-pid')], { kind: 'exam', queue: list.map(function (x) { return x.id; }) });
      });
    });
    root.querySelector('#spSubj').addEventListener('click', function () { startSprint(subject, 4); });
    root.querySelector('#spAll').addEventListener('click', function () { startSprint('all', 5); });
    root.querySelector('#exAdd').addEventListener('click', renderCustomForm);
  }

  /* ================= ランダム直前予想テスト / 復習ドリル ================= */
  function startSprint(scope, count) {
    var last = JK.analysis.lastByProblem();
    var pool = scope === 'all'
      ? JK.problems.slice()
      : JK.problems.filter(function (p) { return p.subject === scope; });
    if (!pool.length) return;
    // Sランクかつ未正解を優先しつつランダム抽出
    pool = U.shuffle(pool).sort(function (a, b) {
      var sa = (a.rank === 'S' ? 0 : 1) + (last[a.id] && last[a.id].ok ? 2 : 0);
      var sb = (b.rank === 'S' ? 0 : 1) + (last[b.id] && last[b.id].ok ? 2 : 0);
      return sa - sb;
    });
    var picked = pool.slice(0, Math.min(count, pool.length));
    var label = scope === 'all' ? '全教科ミックス 直前予想テスト' : JK.subjectInfo(scope).name + ' 直前予想テスト';
    runQueue(picked, { kind: 'sprint', label: label });
  }

  function startDrill(todoId) {
    var todo = JK.todo.list().filter(function (t) { return t.id === todoId; })[0];
    if (!todo) return;
    var unit = JK.units[todo.unit];
    if (!unit) return;
    subject = unit.subject;
    var pool = JK.problems.filter(function (p) { return p.unit === todo.unit; });
    if (!pool.length) pool = JK.problems.filter(function (p) { return p.subject === unit.subject; }).slice(0, 3);
    runQueue(U.shuffle(pool).slice(0, 3), { kind: 'drill', todoId: todoId, unit: todo.unit, label: todo.title });
  }

  function runQueue(problems, opts) {
    var session = { queue: problems, idx: 0, results: [], todoId: opts.todoId || null, label: opts.label || '連続演習' };
    openProblem(problems[0], { kind: opts.kind || 'exam', session: session });
  }

  /* ================= 解答画面 ================= */
  function openProblem(p, opts) {
    opts = opts || {};
    state = {
      view: 'solve',
      ctx: { p: p, kind: opts.kind || 'exam', session: opts.session || null, queue: opts.queue || null, t0: Date.now(), graded: false, order: {} }
    };
    render();
    if (root && root.scrollIntoView) {
      var top = root.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.55) root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function partHtml(part, i) {
    var h = '<div class="part" data-part="' + i + '"><div class="part-q">' +
      (part.label ? '<span class="part-l">' + esc(part.label) + '</span>' : '') +
      '<div>' + rich(part.q || '') + '</div></div>';
    var name = 'pc' + i;
    if (part.type === 'num' || part.type === 'text') {
      var ph = part.type === 'num' ? '数値（例: 1/2, 35√3/4, 0.04）' : '解答を入力';
      h += '<div class="ans-row"><input class="inp ans" data-i="' + i + '" autocomplete="off" spellcheck="false" placeholder="' + ph + '">' +
        (part.unit ? '<span class="dim">' + esc(part.unit) + '</span>' : '') + '</div>';
    } else if (part.type === 'choice' || part.type === 'multi') {
      h += '<div class="choices">';
      part.choices.forEach(function (c, k) {
        h += '<label class="choice" data-c="' + k + '"><input type="' + (part.type === 'choice' ? 'radio' : 'checkbox') + '" name="' + name + '" value="' + k + '">' +
          '<span class="c-no">' + NUM.charAt(k) + '</span><span>' + rich(c) + '</span></label>';
      });
      h += '</div>';
    } else if (part.type === 'order') {
      h += '<div class="order-line" data-line="' + i + '"></div><div class="order-pool" data-pool="' + i + '">';
      part.words.forEach(function (w, k) { h += '<button type="button" class="word" data-w="' + k + '">' + esc(w) + '</button>'; });
      h += '</div>';
    }
    return h + '<div class="pv" data-pv="' + i + '"></div></div>';
  }

  function speakScript(text, rate, btn) {
    if (!window.speechSynthesis) { window.alert('このブラウザでは音声合成に対応していません。'); return; }
    window.speechSynthesis.cancel();
    var utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'en-US';
    utt.rate = rate || 0.95;
    if (btn) btn.textContent = '再生中…';
    utt.onend = function () { if (btn) btn.textContent = '音声を再生（1回読み）'; };
    window.speechSynthesis.speak(utt);
  }

  function renderSolve() {
    stopClock();
    var ctx = state.ctx, p = ctx.p;
    var unit = JK.units[p.unit] || { name: p.unit };
    var subInfo = JK.subjectInfo(p.subject);
    var passage = p.passage ? JK.passages[p.passage] : null;
    var h = '';

    if (ctx.session) {
      var s = ctx.session;
      h += '<div class="drill-bar"><span class="badge b-S">' + (s.todoId ? '要復習ドリル' : '直前予想テスト') + '</span>' +
        '<b>' + esc(s.label) + '</b><div class="bar"><i style="width:' + Math.round((s.results.length / s.queue.length) * 100) + '%"></i></div>' +
        '<span class="mono">' + (s.idx + 1) + ' / ' + s.queue.length + '</span></div>';
    }

    h += '<div class="solve-head">' +
      '<button type="button" class="btn ghost sm" id="svBack">← 一覧へ</button>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<span class="badge b-' + esc(p.rank || 'A') + '">' + esc(JK.rankInfo(p.rank).short) + '</span>' +
      '<span class="badge">' + esc(subInfo.short) + '・' + esc(unit.short || unit.name) + '</span>' +
      '<span class="dim small">' + esc(p.source || '') + (p.time ? ' ／ 目安 ' + p.time + '分' : '') + '</span>' +
      '<span class="grow"></span><span class="mono dim" id="svClock">00:00</span></div>';

    if (p.why) {
      h += '<div class="note info small" style="margin-bottom:12px"><b>出題根拠：</b>' + esc(p.why) + '</div>';
    }

    h += '<div class="solve-grid' + (passage ? ' with-passage' : '') + '">';
    if (passage) {
      h += '<div class="passage' + (passage.serif ? ' en-serif' : '') + '"><h4>' + esc(passage.title) + '</h4>' + passage.html + '</div>';
    }
    h += '<div>';
    if (p.audioSrc || p.audioScript) {
      h += '<div class="audio-box">' +
        '<div class="audio-row">' +
          '<button type="button" class="btn primary sm" id="svPlay">音声を再生（1回読み）</button>' +
          '<button type="button" class="btn sm" id="svPlaySlow">ややゆっくり (0.85x)</button>' +
          '<button type="button" class="btn ghost sm" id="svStop">停止</button>' +
          (p.audioMeta ? '<span class="badge">' + esc(p.audioMeta) + '</span>' : '') +
          '<span class="grow"></span>' +
          '<span class="small dim">※ 採点後に英文スクリプトを表示</span>' +
        '</div>' +
        (p.audioSrc
          ? '<div class="audio-prog-wrap"><div class="audio-prog" id="svAudioProg"><i id="svAudioBar"></i></div><span class="mono small dim" id="svAudioTime">00:00 / --:--</span></div>'
          : '') +
        '</div>';
    }
    h += '<div class="pbody">' + rich(p.body) + '</div>';
    h += '<div id="svParts">';
    p.parts.forEach(function (part, i) { h += partHtml(part, i); });
    h += '</div><div id="svMsg"></div>' +
      '<div class="actions" id="svActions">' +
      '<button type="button" class="btn primary" id="svGrade">採点する</button>' +
      '<button type="button" class="btn" id="svGive">答えと解説を見る</button>' +
      '</div><div id="svAfter"></div></div></div>';

    root.innerHTML = h;

    root.querySelector('#svBack').addEventListener('click', function () { state = { view: 'list', ctx: null }; render(); });
    root.querySelector('#svGrade').addEventListener('click', function () { grade(false); });
    root.querySelector('#svGive').addEventListener('click', function () { grade(true); });
    root.querySelectorAll('input.ans').forEach(function (inp) {
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') grade(false); });
    });

    if (p.audioSrc || p.audioScript) {
      var pb = root.querySelector('#svPlay');
      var slowBtn = root.querySelector('#svPlaySlow');
      var stopBtn = root.querySelector('#svStop');

      if (p.audioSrc) {
        var audio = new Audio(p.audioSrc);
        audio.preload = 'metadata';
        activeAudio = audio;
        var bar = root.querySelector('#svAudioBar');
        var tm = root.querySelector('#svAudioTime');
        var prog = root.querySelector('#svAudioProg');

        var syncUI = function () {
          if (bar && audio.duration) bar.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
          if (tm) tm.textContent = fmtSec(audio.currentTime) + ' / ' + (audio.duration ? fmtSec(audio.duration) : '--:--');
          pb.textContent = audio.paused ? '音声を再生（1回読み）' : '一時停止';
        };
        audio.addEventListener('loadedmetadata', syncUI);
        audio.addEventListener('timeupdate', syncUI);
        audio.addEventListener('ended', function () {
          if (bar) bar.style.width = '100%';
          pb.textContent = 'もう一度再生';
        });
        audio.addEventListener('error', function () {
          if (p.audioScript) speakScript(p.audioScript, 0.96, pb);
        });

        pb.addEventListener('click', function () {
          if (audio.paused) {
            audio.playbackRate = 1.0;
            audio.play().then(syncUI).catch(function () {
              if (p.audioScript) speakScript(p.audioScript, 0.96, pb);
            });
          } else {
            audio.pause();
            syncUI();
          }
        });
        slowBtn.addEventListener('click', function () {
          audio.playbackRate = 0.85;
          if (audio.ended) audio.currentTime = 0;
          audio.play().then(syncUI).catch(function () {
            if (p.audioScript) speakScript(p.audioScript, 0.82, pb);
          });
        });
        stopBtn.addEventListener('click', function () {
          audio.pause();
          audio.currentTime = 0;
          if (bar) bar.style.width = '0%';
          syncUI();
        });
        if (prog) {
          prog.addEventListener('click', function (ev) {
            if (!audio.duration) return;
            var rect = prog.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
            audio.currentTime = ratio * audio.duration;
            syncUI();
          });
        }
      } else {
        pb.addEventListener('click', function () { speakScript(p.audioScript, 0.98, pb); });
        slowBtn.addEventListener('click', function () { speakScript(p.audioScript, 0.82, pb); });
        stopBtn.addEventListener('click', function () {
          if (window.speechSynthesis) window.speechSynthesis.cancel();
          pb.textContent = '音声を再生（1回読み）';
        });
      }
    }

    var ck = root.querySelector('#svClock');
    clock = setInterval(function () {
      if (!document.body.contains(ck)) { stopClock(); return; }
      if (!ctx.graded) {
        var sec = Math.floor((Date.now() - ctx.t0) / 1000);
        ck.textContent = JK.time.pad(Math.floor(sec / 60)) + ':' + JK.time.pad(sec % 60);
      }
    }, 1000);
  }

  function collect(p) {
    return p.parts.map(function (part, i) {
      if (part.type === 'num' || part.type === 'text') return root.querySelector('input.ans[data-i="' + i + '"]').value;
      if (part.type === 'choice') {
        var c = root.querySelector('input[name="pc' + i + '"]:checked');
        return c ? Number(c.value) : null;
      }
      if (part.type === 'multi') {
        return Array.prototype.map.call(root.querySelectorAll('input[name="pc' + i + '"]:checked'), function (x) { return Number(x.value); });
      }
      return null;
    });
  }

  function grade(giveUp) {
    var ctx = state.ctx, p = ctx.p;
    if (ctx.graded) return;
    var inputs = collect(p);
    var results = p.parts.map(function (part, i) { return giveUp ? { ok: false, blank: true } : JK.check.part(part, inputs[i]); });
    var msg = root.querySelector('#svMsg');
    msg.innerHTML = '';

    if (!giveUp) {
      if (results.every(function (r) { return r.blank; })) {
        msg.innerHTML = '<div class="note warn">解答が未選択・未入力です。分からない場合は「答えと解説を見る」を押してください。</div>';
        return;
      }
      for (var k = 0; k < results.length; k++) {
        if (results[k].invalid) {
          msg.innerHTML = '<div class="note warn">' + esc(p.parts[k].label || '設問' + (k + 1)) + ' の数値書式を確認してください（例: 1/2, 35√3/4, 0.04）。</div>';
          return;
        }
      }
    }

    ctx.graded = true;
    var okAll = results.every(function (r) { return r.ok; });
    var sec = Math.round((Date.now() - ctx.t0) / 1000);
    var logged = JK.analysis.log(p, {
      pid: p.id, subject: p.subject, unit: p.unit, rank: p.rank, kind: ctx.kind, ok: okAll, gaveUp: giveUp,
      parts: results.map(function (r) { return r.ok; }), sec: sec
    });
    ctx.attempt = logged.attempt;
    if (ctx.session) ctx.session.results.push({ title: p.title, subject: p.subject, ok: okAll });

    root.querySelectorAll('#svParts input').forEach(function (x) { x.disabled = true; });
    p.parts.forEach(function (part, i) {
      var r = results[i], pv = root.querySelector('[data-pv="' + i + '"]');
      if (part.type === 'choice' || part.type === 'multi') {
        var ans = part.type === 'choice' ? [part.answer] : part.answer;
        root.querySelectorAll('[data-part="' + i + '"] .choice').forEach(function (lab) {
          var c = Number(lab.getAttribute('data-c')), checked = lab.querySelector('input').checked;
          if (ans.indexOf(c) >= 0) lab.classList.add('is-ans');
          else if (checked) lab.classList.add('is-wrong');
        });
      }
      pv.innerHTML = '<div class="verdict ' + (r.ok ? 'ok' : 'ng') + '">' +
        '<span class="mark">' + (r.ok ? '○' : '×') + '</span>' +
        '<div><b>' + (r.ok ? '正解！' : '正解：' + rich(JK.check.displayAnswer(part))) + '</b>' +
        (part.explain ? '<div class="small" style="margin-top:4px;color:var(--fg-2)">' + rich(part.explain) + '</div>' : '') +
        '</div></div>';
    });

    root.querySelector('#svActions').innerHTML = '';
    var after = '<div class="sol-box">';
    after += '<h4>' + (okAll ? '<span class="badge b-ok">全問正解</span>' : '<span class="badge b-ng">復習ポイントを確認</span>') + ' 解法のまとめ</h4>';
    if (p.audioScript) {
      after += '<div class="note small" style="margin-bottom:8px"><b>リスニング英文スクリプト：</b><br>' + esc(p.audioScript).replace(/\n/g, '<br>') + '</div>';
    }
    if (p.solution && p.solution.length) {
      after += '<ol class="steps">';
      p.solution.forEach(function (st) {
        after += '<li class="step">' +
          (st.t ? '<div class="step-t">' + esc(st.t) + '</div>' : '') +
          (st.m ? '<div class="step-m">' + (JK.tex ? JK.tex.render(st.m, true) : esc(st.m)) + '</div>' : '') +
          (st.n ? '<div class="step-n">' + rich(st.n) + '</div>' : '') +
          '</li>';
      });
      after += '</ol>';
    }

    if (!okAll) {
      after += '<div style="margin-top:12px"><div class="small dim">ミスの原因を記録（ToDoの要復習・弱点分析に連動）：</div><div class="cause-row">';
      JK.analysis.CAUSES.forEach(function (c) {
        after += '<button type="button" class="chip' + (ctx.attempt.cause === c.id ? ' on' : '') + '" data-cause="' + esc(c.id) + '">' + esc(c.name) + '</button>';
      });
      after += '</div></div>';
      if (logged.created && logged.created.length) {
        after += '<div class="note warn small" style="margin-top:10px">ToDo に <b>「' + esc(logged.created[0].title) + '」</b> を自動追加しました。</div>';
      }
    }

    after += '<div class="actions">';
    if (ctx.session) {
      var lastQ = ctx.session.idx + 1 >= ctx.session.queue.length;
      after += '<button type="button" class="btn primary" id="svNext">' + (lastQ ? '結果まとめを見る →' : '次の問題へ →') + '</button>';
    } else if (ctx.queue) {
      var idx = ctx.queue.indexOf(p.id);
      if (idx >= 0 && idx + 1 < ctx.queue.length) {
        after += '<button type="button" class="btn primary" id="svNextQ">この教科の次の予想問題 →</button>';
      }
      after += '<button type="button" class="btn" id="svList">一覧に戻る</button>';
    } else {
      after += '<button type="button" class="btn" id="svList">一覧に戻る</button>';
    }
    after += '</div></div>';

    var el = root.querySelector('#svAfter');
    el.innerHTML = after;

    el.querySelectorAll('[data-cause]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cid = b.getAttribute('data-cause');
        JK.analysis.setCause(p, ctx.attempt.id, cid);
        el.querySelectorAll('[data-cause]').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });

    var nxt = el.querySelector('#svNext');
    if (nxt) {
      nxt.addEventListener('click', function () {
        var s = ctx.session;
        s.idx++;
        if (s.idx < s.queue.length) openProblem(s.queue[s.idx], { kind: ctx.kind, session: s });
        else renderSummary(s);
      });
    }
    var nxtQ = el.querySelector('#svNextQ');
    if (nxtQ) {
      nxtQ.addEventListener('click', function () {
        var ni = ctx.queue.indexOf(p.id) + 1;
        openProblem(JK.problemById[ctx.queue[ni]], { kind: 'exam', queue: ctx.queue });
      });
    }
    var lst = el.querySelector('#svList');
    if (lst) lst.addEventListener('click', function () { state = { view: 'list', ctx: null }; render(); });
  }

  function renderSummary(s) {
    stopClock();
    var ok = s.results.filter(function (r) { return r.ok; }).length;
    var pct = Math.round((ok / s.results.length) * 100);
    var passed = s.todoId ? JK.todo.finishReview(s.todoId, ok, s.results.length) : pct >= 70;
    var h = '<div class="solve-head"><button type="button" class="btn ghost sm" id="smBack">← 一覧へ</button><h3>' + esc(s.label) + ' — 結果まとめ</h3></div>' +
      '<div class="note ' + (passed ? 'good' : 'warn') + '" style="margin-bottom:14px">' +
      '<div class="hero">' + ok + ' / ' + s.results.length + ' 問正解 <small>(' + pct + '%)</small></div>' +
      '<div class="small" style="margin-top:4px">' + (passed ? '良い仕上がりです！この調子で明日の模試に臨めます。' : '間違えた単元がToDoに「要復習」として登録されました。もう一度復習しましょう。') + '</div></div>' +
      '<table class="tbl"><thead><tr><th>#</th><th>教科</th><th>問題</th><th>判定</th></tr></thead><tbody>';
    s.results.forEach(function (r, i) {
      h += '<tr><td class="mono">' + (i + 1) + '</td><td>' + esc(JK.subjectInfo(r.subject).short) + '</td><td>' + esc(r.title) + '</td>' +
        '<td>' + (r.ok ? '<span class="badge b-ok">○ 正解</span>' : '<span class="badge b-ng">× 誤答</span>') + '</td></tr>';
    });
    h += '</tbody></table><div class="actions"><button type="button" class="btn primary" id="smAgain">もう1セット解く</button><button type="button" class="btn" id="smList">問題一覧へ</button></div>';
    root.innerHTML = h;
    root.querySelector('#smBack').addEventListener('click', function () { state = { view: 'list', ctx: null }; render(); });
    root.querySelector('#smList').addEventListener('click', function () { state = { view: 'list', ctx: null }; render(); });
    root.querySelector('#smAgain').addEventListener('click', function () { startSprint(s.label.indexOf('全教科') >= 0 ? 'all' : subject, s.results.length); });
  }

  /* ================= 自分で問題を追加 ================= */
  function renderCustomForm() {
    var units = JK.unitList.filter(function (u) { return u.subject === subject; });
    root.innerHTML =
      '<div class="solve-head"><button type="button" class="btn ghost sm" id="cfBack">← 一覧へ</button><h3>予想問題・過去問メモを自分で追加</h3></div>' +
      '<div class="grid2">' +
      '<div class="field"><label>タイトル</label><input id="cfTitle" class="inp" placeholder="例：2025追試 ベクトル内積"></div>' +
      '<div class="field"><label>単元</label><select id="cfUnit" class="sel">' +
      units.map(function (u) { return '<option value="' + esc(u.id) + '">' + esc(u.name) + '</option>'; }).join('') +
      '</select></div></div>' +
      '<div class="field"><label>問題文</label><textarea id="cfBody" class="inp" placeholder="問題文を入力（$x^2$ のようにTeXも使えます）"></textarea></div>' +
      '<div class="grid2">' +
      '<div class="field"><label>正解（数値または語句）</label><input id="cfAns" class="inp" placeholder="例: 12 または 3/4"></div>' +
      '<div class="field"><label>解説メモ</label><input id="cfExp" class="inp" placeholder="解き方のポイント"></div></div>' +
      '<div class="actions"><button type="button" class="btn primary" id="cfSave">登録する</button></div>';
    root.querySelector('#cfBack').addEventListener('click', renderList);
    root.querySelector('#cfSave').addEventListener('click', function () {
      var title = root.querySelector('#cfTitle').value.trim();
      var body = root.querySelector('#cfBody').value.trim();
      var ans = root.querySelector('#cfAns').value.trim();
      if (!title || !body || !ans) { window.alert('タイトル・問題文・正解を入力してください。'); return; }
      var isNum = !JK.check.parseNum(ans).invalid;
      var prob = {
        id: 'custom-' + Date.now().toString(36),
        subject: subject,
        unit: root.querySelector('#cfUnit').value,
        rank: 'S', time: 5, title: title, source: '自分で追加',
        why: '自分で登録した直前確認問題',
        body: body,
        parts: [{ label: '問1', type: isNum ? 'num' : 'text', q: '解答を入力せよ。', answer: isNum ? ans : [ans], answerText: ans, explain: root.querySelector('#cfExp').value.trim() }],
        solution: [{ t: 'メモ', n: root.querySelector('#cfExp').value.trim() || '登録済みの正解を確認。' }]
      };
      store.s.customProblems.push(prob);
      store.saveNow();
      JK.registerProblems([prob]);
      state = { view: 'list', ctx: null };
      render();
    });
  }

  function render() {
    if (!root) return;
    if (state.view === 'solve') renderSolve();
    else renderList();
  }

  JK.exam = {
    loadCustom: function () {
      if (store.s.customProblems && store.s.customProblems.length) JK.registerProblems(store.s.customProblems);
    },
    mount: function (el, subj) {
      root = el;
      subject = subj;
      state = { view: 'list', ctx: null };
      render();
    },
    unmount: function () { stopClock(); root = null; },
    startDrill: startDrill,
    startSprint: startSprint
  };
})();
