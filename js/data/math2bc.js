/* KYOTSU NAVI — 数学Ⅱ・B・C（70分・100点・第1〜3必答＋第4〜7から3問選択） */
(function () {
  'use strict';

  JK.registerTrend('math2bc', {
    summary: '新課程から試験時間が60分→70分に延長。第1〜3問（三角・指数対数・微積）必答、第4〜7問（数列・統計的な推測・ベクトル・複素数平面/2次曲線）から3問選択。2025/2026では「統計的な推測」の選択者が急増し高得点源に！',
    stats: [
      { label: '試験時間', val: '70分' },
      { label: '構成', val: '必答3＋選択3' },
      { label: '解答記号数', val: '87〜94個' },
      { label: '選択配点', val: '各16点×3' }
    ],
    structure: [
      { no: '第1問（必答）', topic: '三角関数（合成・周期・方程式）', pts: '15点', rank: 'S' },
      { no: '第2問（必答）', topic: '指数関数・対数関数（常用対数・グラフ）', pts: '15点', rank: 'S' },
      { no: '第3問（必答）', topic: '微分法・積分法（極値・面積・1/6公式）', pts: '22点', rank: 'S' },
      { no: '第4問（選択）', topic: '数列（漸化式・Σ計算・日常モデル）', pts: '16点', rank: 'S' },
      { no: '第5問（選択）', topic: '統計的な推測（正規分布・95%信頼区間）', pts: '16点', rank: 'S' },
      { no: '第6問（選択）', topic: 'ベクトル（平面・空間・内積・交点）', pts: '16点', rank: 'S' },
      { no: '第7問（選択）', topic: '複素数平面・2次曲線（ド・モアブル）', pts: '16点', rank: 'B' }
    ],
    traps: [
      '対数方程式・不等式は解く前に「真数 > 0」「底 > 0, 底 ≠ 1」を必ず確認。',
      '微積の面積計算は展開して積分するより、交点 α, β を使った「1/6公式：|a|/6 · (β−α)³」で圧倒的に時短＆計算ミス防止。',
      '統計的な推測の95%信頼区間は「標本平均 ± 1.96 × (σ / √n)」。n が 4 倍になると幅は 1/2 になる！'
    ]
  });

  JK.registerFlashcards('math2bc', [
    { q: '三角関数の合成公式：a sinθ + b cosθ ＝ ？', a: '√(a² + b²) · sin(θ + α)（ただし cosα = a/r, sinα = b/r）。sinθ + √3 cosθ = 2 sin(θ + π/3) は即答レベル！' },
    { q: '放物線 y = ax² + ... と直線で囲まれた面積（1/6公式）は？', a: '交点の x 座標を α < β とすると S = (|a| / 6) · (β − α)³。' },
    { q: '特性方程式型漸化式 a_{n+1} = p a_n + q の解法は？', a: 'α = pα + q を解き、a_{n+1} − α = p(a_n − α) の等比数列に帰着させる。' },
    { q: '統計的な推測：母平均 m の信頼度 95% 信頼区間は？', a: 'X̄ − 1.96·(σ/√n) ≦ m ≦ X̄ + 1.96·(σ/√n)。二項分布 B(n, p) の平均は np、分散は np(1−p)。' },
    { q: '空間ベクトル：点Pが平面ABC上にある条件は？', a: 'OP = s·OA + t·OB + u·OC（s + t + u = 1）、または AP = s·AB + t·AC。' },
    { q: '複素数平面：ド・モアブルの定理と原点まわりの θ 回転は？', a: '(cosθ + i sinθ)^n = cos(nθ) + i sin(nθ)。点 z を原点中心に θ 回転 → z · (cosθ + i sinθ) を掛ける。' }
  ]);

  JK.registerProblems([
    {
      id: 'm2-calc-1',
      subject: 'math2bc', unit: 'm2-calc', rank: 'S', time: 5,
      title: '第3問（必答）微分・積分：3次関数の極値と1/6公式の面積',
      source: '2025/2026 共通テスト数学ⅡBC 第3問 必出',
      why: '配点22点の最大必答大問。極値と放物線・直線で囲まれた面積（1/6公式）は毎年必ず問われる。',
      body: String.raw`関数 $f(x) = x^3 - 3x^2 - 9x + 5$ と、放物線 $C : y = x^2 - 2x$ および直線 $\ell : y = 2x + 5$ を考える。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`$f(x)$ の極大値を求めよ。`,
          answer: 10, answerText: '10',
          explain: String.raw`$f'(x) = 3x^2 - 6x - 9 = 3(x+1)(x-3)$。$x = -1$ で極大なので、$f(-1) = -1 - 3 + 9 + 5 = 10$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`放物線 $C$ と直線 $\ell$ で囲まれた図形の面積 $S$ を求めよ。`,
          answer: 36, answerText: '36',
          explain: String.raw`交点は $x^2 - 2x = 2x + 5 \iff (x-5)(x+1) = 0$ より $x = -1, 5$。1/6公式より $S = \frac{1}{6}(5 - (-1))^3 = \frac{216}{6} = 36$。`
        }
      ],
      solution: [
        { t: '1/6公式で10秒計算', m: String.raw`S = \frac{|1|}{6}(5 - (-1))^3 = \frac{6^3}{6} = 36`, n: '共通テストの時間勝負では1/6公式の即適用が必須。' }
      ]
    },
    {
      id: 'm2-explog-1',
      subject: 'math2bc', unit: 'm2-explog', rank: 'S', time: 4,
      title: '第2問（必答）指数・対数：常用対数による桁数と真数条件',
      source: '共通テスト数学ⅡBC 第2問 頻出',
      why: '常用対数（log₁₀2 = 0.3010）を用いた桁数・最高位の数字・倍増時間モデルは実社会題材として超頻出。',
      body: String.raw`$\log_{10} 2 = 0.3010$、$\log_{10} 3 = 0.4771$ とする。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`$2^{30}$ は何桁の整数か。`,
          answer: 10, answerText: '10',
          explain: String.raw`$\log_{10} 2^{30} = 30 \times 0.3010 = 9.030$。$9 \le \log_{10} 2^{30} < 10$ より $10^9 \le 2^{30} < 10^{10}$ なので 10 桁。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`対数方程式 $\log_2 (x - 1) + \log_2 (x - 3) = 3$ の解 $x$ を求めよ。`,
          answer: 5, answerText: '5',
          explain: String.raw`真数条件より $x > 3$。$\log_2 (x-1)(x-3) = \log_2 8 \implies x^2 - 4x - 5 = 0 \implies (x-5)(x+1)=0$。$x > 3$ より $x = 5$。`
        }
      ],
      solution: [
        { t: '桁数と真数条件の注意点', n: '「9.030 なら 9+1 = 10 桁」。対数方程式は必ず真数条件（x > 3）で負の解 x = -1 を除外する。' }
      ]
    },
    {
      id: 'm2-seq-1',
      subject: 'math2bc', unit: 'm2-seq', rank: 'S', time: 5,
      title: '第4問（選択）数列：隣接2項間漸化式と和の計算',
      source: '2025/2026 共通テスト数学ⅡBC 第4問 頻出',
      why: '選択問題で最も選ばれる数列。特性方程式型の漸化式と等比数列の和は毎年必ず登場する。',
      body: String.raw`初項 $a_1 = 3$、漸化式 $a_{n+1} = 2a_n - 1$（$n = 1, 2, 3, \ldots$）で定められる数列 $\{a_n\}$ を考える。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`第 5 項 $a_5$ の値を求めよ。`,
          answer: 33, answerText: '33',
          explain: String.raw`特性方程式 $\alpha = 2\alpha - 1 \implies \alpha = 1$。$a_{n+1} - 1 = 2(a_n - 1)$ より $a_n - 1 = (3-1)\cdot 2^{n-1} = 2^n$、よって $a_n = 2^n + 1$。$a_5 = 32 + 1 = 33$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`初項から第 5 項までの和 $\sum_{k=1}^{5} a_k$ を求めよ。`,
          answer: 67, answerText: '67',
          explain: String.raw`$\sum_{k=1}^{5} (2^k + 1) = \frac{2(2^5 - 1)}{2 - 1} + 5 = 62 + 5 = 67$。`
        }
      ],
      solution: [
        { t: '一般項の導出', m: String.raw`a_n = 2^n + 1 \implies \sum_{k=1}^{5} a_k = (2+4+8+16+32) + 5 = 67`, n: '項数が小さいときは直接書き出して検算（3, 5, 9, 17, 33 → 計67）すると確実！' }
      ]
    },
    {
      id: 'm2-stat-1',
      subject: 'math2bc', unit: 'm2-stat', rank: 'S', time: 5,
      title: '第5問（選択・新課程）統計的な推測：二項分布の正規近似と95%信頼区間',
      source: '2025/2026 新課程 数学ⅡBC 第5問 超頻出',
      why: '新課程で最重要の選択大問。計算量が少なく公式を知っていれば短時間で高得点が狙える模試の狙い目！',
      body: String.raw`母標準偏差 $\sigma = 12$ の母集団から大きさ $n = 36$ の無作為標本を抽出したところ、標本平均は $\bar{X} = 70.0$ であった。標準正規分布 $N(0, 1)$ において $P(|Z| \le 1.96) = 0.95$ とする。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`母平均 $m$ に対する信頼度 $95\%$ の信頼区間 $[A, B]$ の上限 $B$ を求めよ（小数第2位まで）。`,
          answer: 73.92, answerText: '73.92',
          explain: String.raw`標準誤差は $\frac{\sigma}{\sqrt{n}} = \frac{12}{\sqrt{36}} = 2$。よって $B = 70.0 + 1.96 \times 2 = 73.92$。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`信頼度 $95\%$ のまま信頼区間の幅を現在の半分（$\frac{1}{2}$）にするには、標本の大きさ $n$ をいくつにすればよいか。`,
          choices: ['72', '108', '144', '288'],
          answer: 2,
          explain: String.raw`幅は $\frac{1}{\sqrt{n}}$ に比例するため、幅を $\frac{1}{2}$ にするには $n$ を $2^2 = 4$ 倍にする。$36 \times 4 = 144$。`
        }
      ],
      solution: [
        { t: '95%信頼区間の公式', m: String.raw`\bar{X} \pm 1.96 \frac{\sigma}{\sqrt{n}} = 70.0 \pm 1.96 \times 2 = [66.08, 73.92]`, n: '「幅を1/kにする → 標本サイズ n は k² 倍」は共通テストで何度も問われる定番知識。' }
      ]
    },
    {
      id: 'm2-vec-1',
      subject: 'math2bc', unit: 'm2-vec', rank: 'S', time: 5,
      title: '第6問（選択）ベクトル：内積・垂直条件と空間座標',
      source: '2025/2026 共通テスト数学ⅡBC 第6問 必出',
      why: '内積の計算・垂直条件（内積=0）・分点公式はベクトル大問の最初の6割を占める必須得点源。',
      body: String.raw`空間内の3点 $\mathrm{O}(0,0,0)$、$\mathrm{A}(2, 1, -2)$、$\mathrm{B}(1, t, 2)$ について考える。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`$\overrightarrow{\mathrm{OA}} \perp \overrightarrow{\mathrm{OB}}$ となるとき、実数 $t$ の値を求めよ。`,
          answer: 2, answerText: '2',
          explain: String.raw`内積 $\overrightarrow{\mathrm{OA}} \cdot \overrightarrow{\mathrm{OB}} = 2\cdot 1 + 1\cdot t + (-2)\cdot 2 = t - 2 = 0$ より $t = 2$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`$t = 2$ のとき、$\triangle \mathrm{OAB}$ の面積を求めよ（分数で入力可）。`,
          answer: 4.5, answerText: '9/2 (4.5)',
          explain: String.raw`$|\overrightarrow{\mathrm{OA}}| = \sqrt{4+1+4} = 3$、$|\overrightarrow{\mathrm{OB}}| = \sqrt{1+4+4} = 3$。直交しているので $S = \frac{1}{2} \times 3 \times 3 = \frac{9}{2}$。`
        }
      ],
      solution: [
        { t: '直交チェックで面積を即計算', m: String.raw`|\overrightarrow{\mathrm{OA}}|=3,\; |\overrightarrow{\mathrm{OB}}|=3,\; \overrightarrow{\mathrm{OA}}\perp\overrightarrow{\mathrm{OB}} \implies S = \frac{9}{2}`, n: '空間ベクトルは成分計算が最もミスが少ない。' }
      ]
    },
    {
      id: 'm2-cplane-b1',
      subject: 'math2bc', unit: 'm2-cplane', rank: 'B', time: 5,
      title: '第7問（新課程選択）複素数平面：極形式・回転とド・モアブルの定理',
      source: '2025/2026 新課程 数学ⅡBC 第7問（数学C新設）',
      why: '2025年新課程から数学C「平面上の曲線と複素数平面」が第7問（選択16点）として初登場。極形式と回転の幾何的意味は理系選択者の狙い目単元。',
      body: String.raw`複素数 $z = 1 + \sqrt{3}\,i$ について考える（$i$ は虚数単位）。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`絶対値 $|z|$ を求めよ。`,
          answer: 2, answerText: '2',
          explain: String.raw`$|z| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2$。極形式は $z = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`ド・モアブルの定理を用いて、$z^3$ の実部の値を求めよ。`,
          answer: -8, answerText: '-8',
          explain: String.raw`$z^3 = 2^3(\cos\pi + i\sin\pi) = 8(-1 + 0i) = -8$。よって実部は $-8$。`
        }
      ],
      solution: [
        { t: '極形式→累乗の定石', m: String.raw`z = 2\left(\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}\right) \implies z^3 = 8(\cos\pi + i\sin\pi) = -8`, n: '複素数の積は「絶対値の積・偏角の和」。点 $z$ を原点中心に $\frac{\pi}{3}$ 回転する操作と結びつけておくと図形問題にも即対応できる。' }
      ]
    }
  ]);
})();
