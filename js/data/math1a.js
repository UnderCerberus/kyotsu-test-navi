/* KYOTSU NAVI — 数学Ⅰ・A（70分・100点・全4問必答）出題傾向・予想問題 */
(function () {
  'use strict';

  JK.registerTrend('math1a', {
    summary: '新課程から全4問必答（30/30/20/20点）に完全移行。2026年は第1問〔1〕で「集合と命題」が共通テスト初の単独出題、第3問「図形の性質」で2年連続の空間図形が出題された。資料依存度は62.6%と極めて高い。',
    stats: [
      { label: '試験時間', val: '70分' },
      { label: '構成', val: '全4問必答' },
      { label: 'マーク数(2026)', val: '88個' },
      { label: '資料依存度', val: '62.6%' }
    ],
    structure: [
      { no: '第1問〔1〕', topic: '集合と命題・数と式（2026単独出題）', pts: '約15点', rank: 'S' },
      { no: '第1問〔2〕', topic: '図形と計量（正弦・余弦定理・面積）', pts: '約15点', rank: 'S' },
      { no: '第2問〔1〕', topic: '2次関数（最大最小・移動・実社会モデル）', pts: '約15点', rank: 'S' },
      { no: '第2問〔2〕', topic: 'データの分析（箱ひげ・相関係数・仮説検定）', pts: '約15点', rank: 'S' },
      { no: '第3問', topic: '図形の性質（平面・空間図形・方べきの定理）', pts: '20点', rank: 'A' },
      { no: '第4問', topic: '場合の数と確率（期待値・条件付き確率）', pts: '20点', rank: 'S' }
    ],
    traps: [
      '必要条件・十分条件は「P ⇒ Q（十分）」「Q ⇒ P（必要）」を矢印で必ず書き、反例を1つ探す。',
      'データの分析の「仮説検定の考え方」（新課程追加）は、有意水準5%（0.05）未満なら「偶然とは言えない（帰無仮説を棄却）」。',
      '数学ⅠAは前半の誘導が後半のヒントになっている。詰まったら直前の設問で求めた式を見直す。'
    ]
  });

  JK.registerFlashcards('math1a', [
    { q: '必要条件・十分条件の即断ルール（PはQであるための…）', a: 'P ⇒ Q が真なら「十分」、Q ⇒ P が真なら「必要」。両方真なら「必要十分」。矢印の先が「必要（ヒツヨウ＝矢先）」。' },
    { q: '正弦定理と余弦定理・三角形の面積公式は？', a: '正弦：a/sinA = 2R ／ 余弦：a² = b² + c² − 2bc cosA ／ 面積：S = (1/2)bc sinA = (1/2)r(a+b+c)。' },
    { q: 'データの分析：分散 s² と相関係数 r の定義式は？', a: '分散 s² = (2乗の平均) − (平均の2乗)。相関係数 r = 共分散 s_xy ÷ (s_x · s_y)。常に −1 ≦ r ≦ 1。' },
    { q: '変量変換 y = ax + b のとき、平均・標準偏差・相関係数はどう変わる？', a: '平均：a·x̄ + b ／ 標準偏差：|a|·s_x（+bは無関係！）／ 相関係数：a>0なら不変、a<0なら符号反転。' },
    { q: '方べきの定理・角の二等分線の定理は？', a: '方べき：PA·PB = PC·PD（接線なら PT² = PA·PB）。角の二等分線：AB : AC = BD : DC。' },
    { q: '条件付き確率 P_A(B) と期待値 E(X) の公式は？', a: 'P_A(B) = P(A∩B) / P(A)。期待値 E(X) = Σ x_i · P(X = x_i)。' }
  ]);

  JK.registerProblems([
    {
      id: 'm1-set-1',
      subject: 'math1a', unit: 'm1-set', rank: 'S', time: 4,
      title: '第1問〔1〕集合と命題：必要条件・十分条件と反例',
      source: '2026年 共通テスト数学ⅠA 第1問〔1〕傾向予想',
      why: '2026年本試験で共通テスト初の単独出題となった「集合と命題」。模試でも最優先で出題されるSランク単元。',
      body: String.raw`実数 $x, y$ に関する条件 $p, q, r$ を次のように定める。
$p : x^2 - 5x + 6 = 0$、$q : x = 2$、$r : xy = 6$ かつ $x + y = 5$。`,
      parts: [
        {
          label: '(1)', type: 'choice',
          q: String.raw`$p$ は $q$ であるための何条件か。`,
          choices: [
            '必要条件であるが、十分条件ではない',
            '十分条件であるが、必要条件ではない',
            '必要十分条件である',
            '必要条件でも十分条件でもない'
          ],
          answer: 0,
          explain: String.raw`$p \iff (x=2 \text{ または } x=3)$。$p \Rightarrow q$ は偽（反例 $x=3$）、$q \Rightarrow p$ は真。よって必要条件だが十分条件ではない。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`「$r$ ならば $p$」の真偽と、$r$ は $p$ であるための何条件かの組合せとして正しいものを選べ。`,
          choices: [
            '真 ／ 十分条件であるが、必要条件ではない',
            '真 ／ 必要十分条件である',
            '偽 ／ 必要条件であるが、十分条件ではない',
            '偽 ／ 必要条件でも十分条件でもない'
          ],
          answer: 0,
          explain: String.raw`$r$ を解くと $(x, y) = (2, 3)$ または $(3, 2)$ なので、常に $x=2$ または $x=3$（つまり $p$）が成り立つ。逆 $p \Rightarrow r$ は $y$ が定まらない（例：$x=2, y=0$）ので偽。`
        }
      ],
      solution: [
        { t: '真理集合の包含関係で確認', m: String.raw`P = \{2, 3\}, \quad Q = \{2\} \implies Q \subset P`, n: '小さい集合 ⇒ 大きい集合 が真。Q ⊂ P なので Q は十分、P は必要。' }
      ]
    },
    {
      id: 'm1-trig-1',
      subject: 'math1a', unit: 'm1-trig', rank: 'S', time: 5,
      title: '第1問〔2〕図形と計量：余弦定理・正弦定理と外接円半径',
      source: '2025/2026 共通テスト数学ⅠA 第1問〔2〕必出',
      why: '余弦定理で cos → sin → 面積・外接円半径 R を求める一連の流れは毎年必ず出題される鉄板ルート。',
      body: String.raw`$\triangle \mathrm{ABC}$ において、$\mathrm{AB} = 5$、$\mathrm{AC} = 7$、$\mathrm{BC} = 8$ とする。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`$\cos A$ の値を求めよ（分数で入力可）。`,
          answer: 0.5, answerText: '1/2',
          explain: String.raw`余弦定理より $\cos A = \frac{5^2 + 7^2 - 8^2}{2 \cdot 5 \cdot 7} = \frac{25 + 49 - 64}{70} = \frac{10}{70} = \frac{1}{2}$。よって $A = 60^\circ$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`$\triangle \mathrm{ABC}$ の面積 $S$ を求めよ（例: 35√3/4）。`,
          answer: '35*√3/4', answerText: '35√3/4',
          explain: String.raw`$\sin A = \frac{\sqrt{3}}{2}$ なので、$S = \frac{1}{2} \cdot 5 \cdot 7 \cdot \frac{\sqrt{3}}{2} = \frac{35\sqrt{3}}{4}$。`
        },
        {
          label: '(3)', type: 'num',
          q: String.raw`$\triangle \mathrm{ABC}$ の外接円の半径 $R$ を求めよ（例: 8√3/3）。`,
          answer: '8*√3/3', answerText: '8√3/3',
          explain: String.raw`正弦定理 $2R = \frac{\mathrm{BC}}{\sin A} = \frac{8}{\sqrt{3}/2} = \frac{16}{\sqrt{3}}$ より、$R = \frac{8}{\sqrt{3}} = \frac{8\sqrt{3}}{3}$。`
        }
      ],
      solution: [
        { t: '3辺から一気に求める手順', m: String.raw`\cos A = \frac{5^2+7^2-8^2}{2\cdot 5\cdot 7} = \frac{1}{2} \implies \sin A = \frac{\sqrt{3}}{2}`, n: '3辺が与えられたら「余弦定理 → sin → 面積・正弦定理」が王道。' }
      ]
    },
    {
      id: 'm1-quad-1',
      subject: 'math1a', unit: 'm1-quad', rank: 'S', time: 5,
      title: '第2問〔1〕2次関数：動く軸に対する区間での最小値・最大値',
      source: '2026年 共通テスト数学ⅠA 第2問〔1〕傾向予想',
      why: '区間での2次関数の最大・最小（軸の位置で場合分け）は共通テスト・模試の超頻出テーマ。',
      body: String.raw`$a$ を実数の定数とし、2次関数 $f(x) = x^2 - 2ax + 2a + 3$ の $0 \le x \le 4$ における最小値 $m(a)$ を考える。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`$a = 3$ のときの最小値 $m(3)$ を求めよ。`,
          answer: 0, answerText: '0',
          explain: String.raw`平方完成すると $f(x) = (x - a)^2 - a^2 + 2a + 3$。軸 $x = a = 3$ は区間 $[0, 4]$ 内にあるので、最小値は頂点の $y$ 座標 $-3^2 + 6 + 3 = 0$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`$a = 5$ のときの最小値 $m(5)$ を求めよ。`,
          answer: -11, answerText: '-11',
          explain: String.raw`軸 $x = 5$ は区間の右外（$5 > 4$）なので、右端 $x = 4$ で最小。$f(4) = 16 - 40 + 10 + 3 = -11$。`
        }
      ],
      solution: [
        { t: '平方完成と軸の3分類', m: String.raw`f(x) = (x-a)^2 - a^2 + 2a + 3`, n: '最小値（下に凸）は「軸が左外(a<0) → 左端」「区間内(0≦a≦4) → 頂点」「右外(a>4) → 右端」の3つに必ず分かれる。' }
      ]
    },
    {
      id: 'm1-data-1',
      subject: 'math1a', unit: 'm1-data', rank: 'S', time: 5,
      title: '第2問〔2〕データの分析：分散・相関係数と仮説検定の考え方',
      source: '2025/2026 新課程 数学ⅠA 第2問〔2〕予想',
      why: '散布図・相関係数の計算に加え、新課程で加わった「仮説検定の考え方」は模試で狙われやすい超頻出領域。',
      body: String.raw`5人の小テストの点数（10点満点）が $x : 4, 6, 6, 8, 6$ であった。また、あるコインを10回投げて表が9回出たとき、「このコインは表が出やすいのではないか」を有意水準 $5\%$ で検定することを考える（公正なコインで表が9回以上出る確率は $\frac{11}{1024} \approx 0.0107$）。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`データ $x$ の分散 $s_x^2$ を求めよ（小数または分数で入力）。`,
          answer: 1.6, answerText: '1.6 (8/5)',
          explain: String.raw`平均 $\bar{x} = \frac{4+6+6+8+6}{5} = 6$。偏差は $-2, 0, 0, 2, 0$。2乗和は $4+0+0+4+0 = 8$。よって分散 $s_x^2 = \frac{8}{5} = 1.6$。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`上記のコインの仮説検定（有意水準 $5\%$）の結論として正しいものを選べ。`,
          choices: [
            '0.0107 < 0.05 なので、「公正なコインである」という仮説を棄却し、表が出やすいと判断できる。',
            '0.0107 < 0.05 なので、「公正なコインである」という仮説は棄却できず、表が出やすいとは言えない。',
            '10回中9回は90%なので、有意水準に関係なく常に偶然と判断する。',
            '公正なコインでも9回以上出る確率は0ではないため、仮説検定は適用できない。'
          ],
          answer: 0,
          explain: '帰無仮説（公正なコイン）のもとで起きる確率 p = 0.0107 が有意水準 0.05 より小さいため、「偶然とは言えない」として帰無仮説を棄却し、主張（表が出やすい）を採択する。'
        }
      ],
      solution: [
        { t: '分散と仮説検定の鉄則', n: '分散は「偏差の2乗の平均」。仮説検定は「起こりにくさ p < 有意水準 0.05 → 仮説を棄却（偶然ではない！）」。' }
      ]
    },
    {
      id: 'm1-prob-1',
      subject: 'math1a', unit: 'm1-prob', rank: 'S', time: 5,
      title: '第4問 場合の数と確率：条件付き確率と期待値',
      source: '2025/2026 新課程 数学ⅠA 第4問 必出',
      why: '新課程で数学Aに復活した「期待値」と、毎年のように出る「条件付き確率」のセットは明日の模試でも大本命。',
      body: String.raw`赤玉 3 個、白玉 2 個が入った袋から、玉を同時に 2 個取り出す。取り出した赤玉 1 個につき 100 円、白玉 1 個につき 0 円を受け取るゲームを考える。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`受け取る金額の期待値は何円か。`,
          answer: 120, answerText: '120',
          explain: String.raw`全事象 $ {}_{5}\mathrm{C}_{2} = 10$ 通り。赤2個(200円): $\frac{3}{10}$、赤1白1(100円): $\frac{6}{10}$、白2個(0円): $\frac{1}{10}$。期待値 $= 200\cdot\frac{3}{10} + 100\cdot\frac{6}{10} = 60 + 60 = 120$ 円。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`取り出した 2 個のうち少なくとも 1 個が赤玉であったとき、2 個とも赤玉である条件付き確率を求めよ（分数で入力）。`,
          answer: '1/3', answerText: '1/3',
          explain: String.raw`少なくとも1個が赤玉の確率は $1 - \frac{1}{10} = \frac{9}{10}$。2個とも赤玉の確率は $\frac{3}{10}$。よって条件付き確率は $\frac{3/10}{9/10} = \frac{1}{3}$。`
        }
      ],
      solution: [
        { t: '期待値の検算テク', m: String.raw`E(X) = 2 \times \frac{3}{5} \times 100 = 120`, n: '1個あたりの赤玉確率 3/5 × 2個 × 100円 ＝ 120円。期待値の線形性で一瞬で検算できる！' }
      ]
    },
    {
      id: 'm1-geo-b1',
      subject: 'math1a', unit: 'm1-geo', rank: 'B', time: 5,
      title: '第3問 図形の性質（新課程注目）：方べきの定理と空間図形の断面',
      source: '2025/2026 数学ⅠA 第3問 2年連続「空間図形」出題傾向',
      why: '2025年・2026年と2年連続で第3問（必答20点）に空間図形が登場（東進2026分析）。平面の方べきの定理・メネラウスの定理を空間の断面に落とす処理がカギ。',
      body: String.raw`円の外部の点 $\mathrm{P}$ から円に引いた接線の接点を $\mathrm{T}$ とし、$\mathrm{P}$ を通る直線が円と 2 点 $\mathrm{A}, \mathrm{B}$ で交わっている（$\mathrm{P}, \mathrm{A}, \mathrm{B}$ はこの順に並ぶ）。$\mathrm{PA} = 4$、$\mathrm{AB} = 5$ とする。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`方べきの定理を用いて、線分 $\mathrm{PT}$ の長さを求めよ。`,
          answer: 6, answerText: '6',
          explain: String.raw`$\mathrm{PB} = \mathrm{PA} + \mathrm{AB} = 4 + 5 = 9$。方べきの定理より $\mathrm{PT}^2 = \mathrm{PA} \cdot \mathrm{PB} = 4 \times 9 = 36$。よって $\mathrm{PT} = 6$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`この円を半径 $r = 5$ の球面の断面（中心 $\mathrm{O}$ から平面までの距離 $d = 3$）とみなすとき、断面円の半径はいくらか。`,
          answer: 4, answerText: '4',
          explain: String.raw`球の半径 $r=5$、中心から平面までの距離 $d=3$ より、三平方の定理から断面円の半径は $\sqrt{r^2 - d^2} = \sqrt{25 - 9} = 4$。`
        }
      ],
      solution: [
        { t: '空間図形は「断面」に切り出す', m: String.raw`\mathrm{PT}^2 = \mathrm{PA}\cdot\mathrm{PB} = 36,\quad r_{\text{断面}} = \sqrt{5^2 - 3^2} = 4`, n: '2025/2026の第3問は球面・多面体の断面を平面図形に帰着させる構成が連続出題されている。' }
      ]
    }
  ]);
})();
