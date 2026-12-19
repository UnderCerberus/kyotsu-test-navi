/* KYOTSU NAVI — 理科（物理・化学・生物・地学 / 各60分・100点）出題傾向・予想問題 */
(function () {
  'use strict';

  JK.registerTrend('science', {
    summary: '物理・化学・生物・地学いずれも実験データやグラフの読み取りと定性的な理解（「もし条件を2倍にしたらどうなるか」）が重視される。化学の量的関係・酸化還元、物理の運動方程式/衝突・直流回路、生物の植物応答/集団遺伝、地学の地震/火成岩が最頻出。',
    stats: [
      { label: '試験時間', val: '各60分' },
      { label: '満点', val: '各100点' },
      { label: '物理/化学 大問', val: '4問 / 5問' },
      { label: '生物/地学 大問', val: '5問 / 5問' }
    ],
    structure: [
      { no: '物理（4問）', topic: '小問集合・力学（衝突/摩擦）・波動/熱・電磁気（回路）', pts: '100点', rank: 'S' },
      { no: '化学（5問）', topic: '物質の構成・量的関係/酸化還元/平衡・無機・有機・高分子', pts: '100点', rank: 'S' },
      { no: '生物（5問）', topic: '代謝/遺伝子・体内環境・植物の環境応答・生態系・進化/集団遺伝', pts: '100点', rank: 'S' },
      { no: '地学（5問）', topic: '地球内部/地震・火山/火成岩・地層・大気海洋・宇宙(HR図)', pts: '100点', rank: 'A' }
    ],
    traps: [
      '物理：運動量保存は「外力が0の方向」で成立、力学的エネルギー保存は「摩擦・非弾性衝突(e<1)がないとき」のみ成立。混同厳禁！',
      '化学：酸化還元滴定・中和滴定は「価数 × モル濃度 × 体積(L)」の等式で一発。気体の体積は標準状態 22.4 L/mol と状態方程式 PV=nRT を使い分け。',
      '生物：ハーディ・ワインベルグの法則では「潜性（劣性）ホモ q² の割合」から先に q を求め、p = 1 − q でヘテロ 2pq を出す。'
    ]
  });

  JK.registerFlashcards('science', [
    { q: '物理：反発係数 e の式と、弾性衝突(e=1)・完全非弾性衝突(e=0)の違いは？', a: 'e = −(v₁\' − v₂\') / (v₁ − v₂)。e=1 は力学的エネルギーも保存。e=0 は衝突後に合体（運動量のみ保存）。' },
    { q: '物理：コンデンサーの電気容量 C・電荷 Q・静電エネルギー U の公式は？', a: 'C = ε₀ S/d、Q = CV、U = (1/2)CV² = (1/2)QV = Q²/(2C)。電池を繋いだままなら V 一定、切り離したら Q 一定！' },
    { q: '化学：過マンガン酸カリウム KMnO₄（酸性）とシュウ酸 (COOH)₂ の電子のやり取りは？', a: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O（5価）、(COOH)₂ → 2CO₂ + 2H⁺ + 2e⁻（2価）。モル比は KMnO₄ : (COOH)₂ = 2 : 5！' },
    { q: '化学：ファラデーの法則（ファラデー定数 F = 9.65 × 10⁴ C/mol）の使い方は？', a: '流れた電子の物質量 n(e⁻) = (電流 I[A] × 時間 t[s]) / F。Cu²⁺ + 2e⁻ → Cu なら析出 Cu は n(e⁻)/2 mol。' },
    { q: '生物：植物ホルモン（オーキシン・ジベレリン・アブシシン酸・エチレン）の代表作用は？', a: 'オーキシン＝伸長・屈性・頂芽優勢／ジベレリン＝発芽促進・茎伸長／アブシシン酸＝気孔閉鎖・休眠維持／エチレン＝果実成熟・落葉。' },
    { q: '地学：火成岩の SiO₂ 含有量・粘性・噴火の激しさの関係は？', a: '玄武岩質(苦鉄質・黒) → 安山岩質 → 流紋岩質(珪長質・白) の順に SiO₂ が多く、粘性が高く、爆発的噴火（溶岩ドーム）になる。' }
  ]);

  JK.registerProblems([
    {
      id: 's-phys-1',
      subject: 'science', unit: 's-phys-mech', rank: 'S', time: 5,
      title: '【物理・力学】滑らかな水平面上の2物体衝突（運動量保存と反発係数）',
      source: '共通テスト物理 力学 超頻出',
      why: '過去22試験の物理で最頻出の「運動量保存＋衝突」。記号・数値どちらの形式でも必ず押さえておきたい。',
      body: String.raw`滑らかな水平面上で、質量 $m_1 = 2.0\,\mathrm{kg}$ の小球 A が速さ $v_1 = 6.0\,\mathrm{m/s}$ で右向きに進み、静止している質量 $m_2 = 4.0\,\mathrm{kg}$ の小球 B と正面衝突した。反発係数を $e = 0.5$ とする。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`衝突後の小球 B の速度 $v_2'$ は右向きに何 $\mathrm{m/s}$ か。`,
          answer: 3, answerText: '3.0', unit: 'm/s',
          explain: String.raw`運動量保存：$2(6) + 4(0) = 2v_1' + 4v_2' \implies v_1' + 2v_2' = 6$。反発係数：$0.5 = \frac{v_2' - v_1'}{6 - 0} \implies v_2' - v_1' = 3$。2式を足すと $3v_2' = 9 \implies v_2' = 3.0\,\mathrm{m/s}$（$v_1' = 0\,\mathrm{m/s}$）。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`この衝突によって失われた力学的エネルギーは何 $\mathrm{J}$ か。`,
          answer: 18, answerText: '18', unit: 'J',
          explain: String.raw`衝突前：$\frac{1}{2}\cdot 2\cdot 6^2 = 36\,\mathrm{J}$。衝突後：$\frac{1}{2}\cdot 2\cdot 0^2 + \frac{1}{2}\cdot 4\cdot 3^2 = 18\,\mathrm{J}$。失われたエネルギーは $36 - 18 = 18\,\mathrm{J}$。`
        }
      ],
      solution: [
        { t: '衝突の2本柱', m: String.raw`m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2', \quad e = -\frac{v_1' - v_2'}{v_1 - v_2}`, n: '連立1次方程式で必ず解ける。e < 1 なので運動エネルギーは必ず減少する。' }
      ]
    },
    {
      id: 's-phys-2',
      subject: 'science', unit: 's-phys-em', rank: 'S', time: 5,
      title: '【物理・電磁気】コンデンサーの極板間隔変更と静電エネルギー',
      source: '共通テスト物理 電磁気 頻出',
      why: '電池接続（V一定）vs 電池切断（Q一定）の対比は共通テスト電磁気の定番トラップ。',
      body: String.raw`電気容量 $C = 4.0\,\mu\mathrm{F}$ の平行板コンデンサーを $V = 10\,\mathrm{V}$ の電池につないで十分に充電した。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`充電後の蓄えられた静電エネルギーは何 $\mu\mathrm{J}$ か。`,
          answer: 200, answerText: '200', unit: 'μJ',
          explain: String.raw`$U = \frac{1}{2}CV^2 = \frac{1}{2} \times 4.0 \times 10^2 = 200\,\mu\mathrm{J}$。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`次に、電池を切り離した状態で極板間隔 $d$ を $2$ 倍に広げた。このとき極板間の電圧 $V'$ と静電エネルギー $U'$ はどう変化するか。`,
          choices: [
            '電圧は 2 倍、静電エネルギーは 2 倍になる',
            '電圧は 1/2 倍、静電エネルギーは 1/2 倍になる',
            '電圧は変わらず、静電エネルギーは 1/2 倍になる',
            '電圧は 2 倍、静電エネルギーは変わらない'
          ],
          answer: 0,
          explain: String.raw`電池切断なので電荷 $Q$ は一定。$d \to 2d$ より $C' = C/2$。$V' = Q/C' = 2V$（2倍）、$U' = \frac{Q^2}{2C'} = 2U$（2倍、外力の仕事分だけ増加）。`
        }
      ],
      solution: [
        { t: 'Q一定かV一定かを最初にマーク', n: '電池切断＝Q一定 → U = Q²/(2C) を使う。電池接続＝V一定 → U = (1/2)CV² を使うと迷わない！' }
      ]
    },
    {
      id: 's-chem-1',
      subject: 'science', unit: 's-chem-theo', rank: 'S', time: 5,
      title: '【化学・理論】酸化還元滴定（KMnO₄とシュウ酸）の量的関係',
      source: '共通テスト化学・化学基礎 最頻出',
      why: '過去22試験で出題数トップクラスの「化学反応の量的関係＋酸化還元」。計算を確実に仕留める1題。',
      body: String.raw`濃度不明のシュウ酸 $\mathrm{(COOH)_2}$ 水溶液 $20\,\mathrm{mL}$ に希硫酸を加えて酸性とし、$0.020\,\mathrm{mol/L}$ の過マンガン酸カリウム $\mathrm{KMnO_4}$ 水溶液で滴定したところ、$16\,\mathrm{mL}$ 加えたところで赤紫色が消えなくなった。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`このシュウ酸水溶液のモル濃度は何 $\mathrm{mol/L}$ か（小数で入力）。`,
          answer: 0.04, answerText: '0.040', unit: 'mol/L',
          explain: String.raw`電子の物質量の一致より $2 \times c \times \frac{20}{1000} = 5 \times 0.020 \times \frac{16}{1000}$。よって $40c = 1.6 \implies c = 0.040\,\mathrm{mol/L}$。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`この滴定で酸性にするために希硫酸ではなく塩酸（$\mathrm{HCl}$）を用いてはいけない理由として正しいものを選べ。`,
          choices: [
            '塩酸は弱酸であり、水素イオン濃度が不足するから。',
            '塩化物イオン $\\mathrm{Cl^-}$ が $\\mathrm{KMnO_4}$ に酸化されて塩素 $\\mathrm{Cl_2}$ を発生してしまうから。',
            'シュウ酸と塩酸が中和反応を起こして沈殿を生じるから。',
            '塩酸自身が赤紫色を呈し、終点が判定できなくなるから。'
          ],
          answer: 1,
          explain: 'KMnO₄は強い酸化剤なので、HCl中の Cl⁻ を酸化して Cl₂ を発生させ、滴定値が狂う。希硝酸も酸化剤なので不可。希硫酸を使うのが鉄則！'
        }
      ],
      solution: [
        { t: '酸化還元滴定の公式', m: String.raw`e^-(\text{還元剤}) = e^-(\text{酸化剤}) \implies 2 \cdot c \cdot 20 = 5 \cdot 0.020 \cdot 16`, n: '「KMnO₄は5価・希硫酸酸性・指示薬不要（自身の赤紫色）」は3点セットで必出。' }
      ]
    },
    {
      id: 's-bio-1',
      subject: 'science', unit: 's-bio-eco', rank: 'S', time: 4,
      title: '【生物・進化】ハーディ・ワインベルグの法則（集団遺伝）',
      source: '共通テスト生物 超頻出',
      why: '生物の頻出TOP3「集団遺伝」。潜性ホモの割合からヘテロ接合体の割合を求める計算は毎年のように出題。',
      body: String.raw`ある動物の大きな集団で、対立遺伝子 $A$（顕性）と $a$（潜性）についてハーディ・ワインベルグの法則が成り立っている。この集団において、潜性形質（遺伝子型 $aa$）を示す個体の割合が $9\%$ であった。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`対立遺伝子 $A$ の遺伝子頻度 $p$ を小数で求めよ。`,
          answer: 0.7, answerText: '0.7',
          explain: String.raw`$q^2 = 0.09$ より $q = 0.3$。$p + q = 1$ なので $p = 1 - 0.3 = 0.7$。`
        },
        {
          label: '(2)', type: 'num',
          q: String.raw`この集団の中で、ヘテロ接合体（遺伝子型 $Aa$）の個体が占める割合は何 $\%$ か。`,
          answer: 42, answerText: '42', unit: '%',
          explain: String.raw`$2pq = 2 \times 0.7 \times 0.3 = 0.42$、すなわち $42\%$。`
        }
      ],
      solution: [
        { t: '必ず q² からスタート', m: String.raw`q^2 = 0.09 \implies q = 0.3,\; p = 0.7 \implies 2pq = 0.42`, n: '顕性表現型は AA + Aa = p² + 2pq なので直接 p は出せない。必ず aa = q² から解く！' }
      ]
    },
    {
      id: 's-earth-1',
      subject: 'science', unit: 's-earth', rank: 'S', time: 4,
      title: '【地学・地学基礎】大森公式（地震）と火成岩の分類',
      source: '共通テスト地学・地学基礎 最頻出',
      why: '地学の過去問で最も出題回数が多い「地震・初期微動継続時間」と「火成岩・鉱物」の鉄板セット。',
      body: String.raw`ある地震で、P波の速さを $V_p = 6.0\,\mathrm{km/s}$、S波の速さを $V_s = 3.6\,\mathrm{km/s}$ とする。観測点 X で観測された初期微動継続時間（P-S時間）は $10\,\mathrm{s}$ であった。`,
      parts: [
        {
          label: '(1)', type: 'num',
          q: String.raw`観測点 X から震源までの距離 $D$ は何 $\mathrm{km}$ か。`,
          answer: 90, answerText: '90', unit: 'km',
          explain: String.raw`大森公式 $T = D\left(\frac{1}{V_s} - \frac{1}{V_p}\right)$ より $10 = D\left(\frac{1}{3.6} - \frac{1}{6.0}\right) = D \cdot \frac{2.4}{21.6} = \frac{D}{9}$。よって $D = 90\,\mathrm{km}$。`
        },
        {
          label: '(2)', type: 'choice',
          q: String.raw`深成岩（地下深部でゆっくり冷えて等粒状組織をもつ）かつ $\mathrm{SiO_2}$ 含有量が最も多い岩石はどれか。`,
          choices: ['玄武岩', '安山岩', '斑れい岩', '花こう岩'],
          answer: 3,
          explain: '「新幹線は刈り上げ（流紋・安山・玄武＝火山岩 ／ 花こう・閃緑・斑れい＝深成岩）」。SiO₂が最も多い深成岩は花こう岩。'
        }
      ],
      solution: [
        { t: '大森公式と火成岩ゴロ', m: String.raw`D = \frac{V_p V_s}{V_p - V_s} \cdot T = \frac{6.0 \times 3.6}{2.4} \times 10 = 90\,\mathrm{km}`, n: '火山岩（斑状組織）：流・安・玄 ／ 深成岩（等粒状組織）：花・閃・斑。' }
      ]
    }
  ]);
})();
