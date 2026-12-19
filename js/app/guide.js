/* KYOTSU NAVI — 頻出傾向・直前まとめ & インタラクティブ計算/変換ツール */
(function () {
  'use strict';
  var store = JK.store, esc = JK.util.esc;
  var root = null, subject = 'math1a';

  function renderTool(subj) {
    if (subj === 'math1a' || subj === 'math2bc') {
      return '<div class="tool-box">' +
        '<h4>共通テスト頻出：データ分析 即時計算シミュレーター（平均・分散・標準偏差・相関係数）</h4>' +
        '<div class="grid2">' +
        '<div class="field"><label>変量 X（カンマ区切り）</label><input id="tlX" class="inp mono" value="4, 6, 6, 8, 6"></div>' +
        '<div class="field"><label>変量 Y（任意・相関係数用）</label><input id="tlY" class="inp mono" value="3, 5, 6, 9, 7"></div></div>' +
        '<button type="button" class="btn primary sm" id="tlCalc">計算する</button>' +
        '<div class="tool-out" id="tlOut"></div></div>';
    }
    if (subj === 'info1') {
      return '<div class="tool-box">' +
        '<h4>情報Ⅰ 直前ツール：進数変換（2進・10進・16進）＆ 音声データ容量計算機</h4>' +
        '<div class="grid2">' +
        '<div class="field"><label>10進数を入力 → 2進・16進へ即変換</label><input id="tlDec" class="inp mono" type="number" min="0" max="65535" value="45"></div>' +
        '<div class="field"><label>音声条件（Hz, bit, ch, 秒 をカンマ区切り）</label><input id="tlPcm" class="inp mono" value="10000, 16, 2, 10"></div></div>' +
        '<div class="tool-out" id="tlInfoOut"></div></div>';
    }
    return '';
  }

  function wireTools(subj) {
    if (subj === 'math1a' || subj === 'math2bc') {
      var run = function () {
        var xs = root.querySelector('#tlX').value.split(/[\s,]+/).map(Number).filter(isFinite);
        var ys = root.querySelector('#tlY').value.split(/[\s,]+/).map(Number).filter(isFinite);
        if (!xs.length) return;
        var mx = xs.reduce(function (a, b) { return a + b; }, 0) / xs.length;
        var vx = xs.reduce(function (a, b) { return a + Math.pow(b - mx, 2); }, 0) / xs.length;
        var sx = Math.sqrt(vx);
        var out = 'n = ' + xs.length + ' ／ 平均 x̄ = ' + mx.toFixed(3) + ' ／ 分散 s_x² = ' + vx.toFixed(3) + ' ／ 標準偏差 s_x = ' + sx.toFixed(3);
        if (ys.length === xs.length && ys.length > 1) {
          var my = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length;
          var vy = ys.reduce(function (a, b) { return a + Math.pow(b - my, 2); }, 0) / ys.length;
          var sy = Math.sqrt(vy);
          var cov = xs.reduce(function (a, x, i) { return a + (x - mx) * (ys[i] - my); }, 0) / xs.length;
          var r = (sx && sy) ? cov / (sx * sy) : 0;
          out += '\n平均 ȳ = ' + my.toFixed(3) + ' ／ 共分散 s_xy = ' + cov.toFixed(3) + ' ／ 相関係数 r = ' + r.toFixed(3);
        }
        root.querySelector('#tlOut').textContent = out;
      };
      root.querySelector('#tlCalc').addEventListener('click', run);
      run();
    }
    if (subj === 'info1') {
      var runInfo = function () {
        var n = Math.max(0, parseInt(root.querySelector('#tlDec').value, 10) || 0);
        var p = root.querySelector('#tlPcm').value.split(/[\s,]+/).map(Number);
        var hz = p[0] || 0, bit = p[1] || 0, ch = p[2] || 1, sec = p[3] || 0;
        var bits = hz * bit * ch * sec;
        var bytes = bits / 8;
        root.querySelector('#tlInfoOut').textContent =
          '10進数 ' + n + '  =  2進数 ' + n.toString(2) + '  =  16進数 0x' + n.toString(16).toUpperCase() +
          '\nPCM音声容量: ' + bits.toLocaleString() + ' bit  =  ' + bytes.toLocaleString() + ' Byte  =  ' + (bytes / 1000).toFixed(1) + ' KB (1KB=1000B)';
      };
      root.querySelector('#tlDec').addEventListener('input', runInfo);
      root.querySelector('#tlPcm').addEventListener('input', runInfo);
      runInfo();
    }
  }

  function render() {
    if (!root) return;
    var sub = JK.subjectInfo(subject);
    var tr = JK.trends[subject];
    var cards = JK.flashcards[subject] || [];
    var doneMap = store.s.flashDone || {};

    var h = '<div class="row" style="margin-bottom:12px"><h3>' + esc(sub.name) + ' — 2025〜2026 新課程 共通テスト出題傾向 & 直前チェック</h3>' +
      '<span class="grow"></span><button type="button" class="btn primary sm" id="gdToExam">この教科の予想問題を解く →</button></div>';

    if (tr) {
      h += '<div class="note info" style="margin-bottom:14px">' + esc(tr.summary) + '</div>';
      h += '<div class="stat-strip">' + tr.stats.map(function (st) {
        return '<div class="stat-cell"><span>' + esc(st.label) + '</span><b>' + esc(st.val) + '</b></div>';
      }).join('') + '</div>';

      h += '<div class="trend-grid">';
      // 左: 大問構成 + 罠
      h += '<div class="col">';
      h += '<div class="t-panel"><h4>大問構成・頻出ランク</h4><table class="tbl"><thead><tr><th>大問</th><th>頻出テーマ</th><th>配点</th><th>重要度</th></tr></thead><tbody>';
      tr.structure.forEach(function (row) {
        h += '<tr><td class="mono"><b>' + esc(row.no) + '</b></td><td>' + esc(row.topic) + '</td><td class="mono">' + esc(row.pts) + '</td>' +
          '<td><span class="badge b-' + esc(row.rank) + '">' + esc(row.rank) + '</span></td></tr>';
      });
      h += '</tbody></table></div>';

      h += '<div class="t-panel"><h4>明日の模試で引っかかりやすい罠</h4><div class="col">';
      tr.traps.forEach(function (tp) {
        h += '<div class="note warn small">' + esc(tp) + '</div>';
      });
      h += '</div></div></div>';

      // 右: 直前フラッシュカード
      var doneCount = cards.filter(function (_, i) { return !!doneMap[subject + '-' + i]; }).length;
      h += '<div class="t-panel"><h4>直前フラッシュ暗記カード <span class="badge" style="margin-left:auto">' + doneCount + ' / ' + cards.length + ' 確認済</span></h4>' +
        '<div class="small dim" style="margin-bottom:8px">カードをクリックすると答えが開きます。確認できたらチェックを入れてください。</div>' +
        '<div class="flash-list">';
      cards.forEach(function (c, i) {
        var key = subject + '-' + i, isDone = !!doneMap[key];
        h += '<div class="flash-card' + (isDone ? ' done' : '') + '" data-fc="' + esc(key) + '">' +
          '<div class="fc-q"><span>' + esc(c.q) + '</span>' +
          '<button type="button" class="btn ghost sm" data-fcheck="' + esc(key) + '">' + (isDone ? '✔ 済' : '覚えた') + '</button></div>' +
          '<div class="fc-a">' + esc(c.a) + '</div></div>';
      });
      h += '</div></div></div>';
    }

    h += renderTool(subject);
    root.innerHTML = h;

    root.querySelector('#gdToExam').addEventListener('click', function () { JK.app.setMode('exam'); });
    root.querySelectorAll('.flash-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-fcheck]')) return;
        card.classList.toggle('open');
      });
    });
    root.querySelectorAll('[data-fcheck]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-fcheck');
        store.s.flashDone[k] = !store.s.flashDone[k];
        store.save();
        render();
      });
    });
    wireTools(subject);
  }

  JK.guide = {
    mount: function (el, subj) { root = el; subject = subj; render(); },
    unmount: function () { root = null; }
  };
})();
