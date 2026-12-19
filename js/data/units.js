/* KYOTSU NAVI — 新課程 大学入学共通テスト 単元マスタ（前提単元リンクつき） */
(function () {
  'use strict';
  JK.registerUnits([
    // 国語
    { id: 'k-ronri',   subject: 'kokugo',  area: '現代文', name: '第1問 論理的な文章', short: '論理的文章', prereq: [] },
    { id: 'k-bungaku', subject: 'kokugo',  area: '現代文', name: '第2問 文学的な文章', short: '文学的文章', prereq: ['k-ronri'] },
    { id: 'k-jitsuyo', subject: 'kokugo',  area: '現代文', name: '第3問 実用的な文章（新課程）', short: '実用的文章', prereq: ['k-ronri'] },
    { id: 'k-kobun',   subject: 'kokugo',  area: '古文',   name: '第4問 古文（助動詞・敬語・読解）', short: '古文', prereq: [] },
    { id: 'k-kanbun',  subject: 'kokugo',  area: '漢文',   name: '第5問 漢文（句法・返り点・読解）', short: '漢文', prereq: [] },

    // 英語
    { id: 'e-search',  subject: 'english', area: 'リーディング', name: '第1〜3問 情報検索・Fact/Opinion', short: '情報検索', prereq: [] },
    { id: 'e-essay',   subject: 'english', area: 'リーディング', name: '第4問 エッセイ推敲（新課程）', short: 'エッセイ推敲', prereq: ['e-search'] },
    { id: 'e-multi',   subject: 'english', area: 'リーディング', name: '第5〜6問 複数資料比較・表完成', short: '複数資料', prereq: ['e-search'] },
    { id: 'e-opinion', subject: 'english', area: 'リーディング', name: '第7〜8問 論説・複数視点の整理', short: '論説・意見整理', prereq: ['e-multi'] },
    { id: 'e-listen',  subject: 'english', area: 'リスニング',   name: 'リスニング ワークシート・意見対比', short: 'リスニング', prereq: [] },

    // 数学IA
    { id: 'm1-set',    subject: 'math1a',  area: '数Ⅰ', name: '第1問〔1〕集合と命題・数と式', short: '集合と命題', prereq: [] },
    { id: 'm1-trig',   subject: 'math1a',  area: '数Ⅰ', name: '第1問〔2〕図形と計量（三角比）', short: '図形と計量', prereq: ['m1-set'] },
    { id: 'm1-quad',   subject: 'math1a',  area: '数Ⅰ', name: '第2問〔1〕2次関数', short: '2次関数', prereq: ['m1-set'] },
    { id: 'm1-data',   subject: 'math1a',  area: '数Ⅰ', name: '第2問〔2〕データの分析・仮説検定', short: 'データ分析', prereq: [] },
    { id: 'm1-geo',    subject: 'math1a',  area: '数A', name: '第3問 図形の性質（平面・空間）', short: '図形の性質', prereq: ['m1-trig'] },
    { id: 'm1-prob',   subject: 'math1a',  area: '数A', name: '第4問 場合の数と確率・期待値', short: '確率・期待値', prereq: [] },

    // 数学IIBC
    { id: 'm2-trig',   subject: 'math2bc', area: '数Ⅱ（必答）', name: '第1問 三角関数', short: '三角関数', prereq: ['m1-trig'] },
    { id: 'm2-explog', subject: 'math2bc', area: '数Ⅱ（必答）', name: '第2問 指数関数・対数関数', short: '指数・対数', prereq: [] },
    { id: 'm2-calc',   subject: 'math2bc', area: '数Ⅱ（必答）', name: '第3問 微分法・積分法', short: '微積', prereq: ['m1-quad'] },
    { id: 'm2-seq',    subject: 'math2bc', area: '数B（選択）', name: '第4問 数列・漸化式', short: '数列', prereq: [] },
    { id: 'm2-stat',   subject: 'math2bc', area: '数B（選択）', name: '第5問 統計的な推測', short: '統計的推測', prereq: ['m1-data'] },
    { id: 'm2-vec',    subject: 'math2bc', area: '数C（選択）', name: '第6問 ベクトル（平面・空間）', short: 'ベクトル', prereq: ['m1-trig'] },
    { id: 'm2-cplane', subject: 'math2bc', area: '数C（選択）', name: '第7問 複素数平面・2次曲線', short: '複素数平面', prereq: ['m2-trig'] },

    // 理科
    { id: 's-phys-mech', subject: 'science', area: '物理', name: '物理：力学（運動方程式・運動量・衝突）', short: '物理・力学', prereq: [] },
    { id: 's-phys-em',   subject: 'science', area: '物理', name: '物理：電磁気・波動・熱', short: '物理・電磁気/波', prereq: ['s-phys-mech'] },
    { id: 's-chem-theo', subject: 'science', area: '化学', name: '化学：理論（量的関係・酸化還元・平衡）', short: '化学・理論', prereq: [] },
    { id: 's-chem-org',  subject: 'science', area: '化学', name: '化学：無機・有機・高分子', short: '化学・無機有機', prereq: ['s-chem-theo'] },
    { id: 's-bio-gene',  subject: 'science', area: '生物', name: '生物：遺伝子・体内環境・植物応答', short: '生物・分子/応答', prereq: [] },
    { id: 's-bio-eco',   subject: 'science', area: '生物', name: '生物：生態系・進化・集団遺伝', short: '生物・生態/進化', prereq: ['s-bio-gene'] },
    { id: 's-earth',     subject: 'science', area: '地学', name: '地学：地震・火山・鉱物・宇宙', short: '地学', prereq: [] },

    // 地歴公民
    { id: 'h-geo',       subject: 'social',  area: '地理', name: '地理総合・地理探究（気候・農牧業・都市）', short: '地理', prereq: [] },
    { id: 'h-jp',        subject: 'social',  area: '日本史', name: '歴史総合・日本史探究（政治・社会経済・史料）', short: '日本史', prereq: [] },
    { id: 'h-world',     subject: 'social',  area: '世界史', name: '歴史総合・世界史探究（東アジア・イスラーム・帝国主義）', short: '世界史', prereq: [] },
    { id: 'h-pol',       subject: 'social',  area: '公共・政経', name: '公共・政治経済（人権・地方自治・金融・SDGs）', short: '公共・政経', prereq: [] },
    { id: 'h-eth',       subject: 'social',  area: '公共・倫理', name: '公共・倫理（西洋思想・日本思想・心理認知）', short: '公共・倫理', prereq: [] },

    // 情報I
    { id: 'i-info',      subject: 'info1',   area: '情報社会・デジタル', name: '第1問 2進数・情報量・論理回路・法規', short: 'デジタル・法規', prereq: [] },
    { id: 'i-net',       subject: 'info1',   area: 'ネットワーク・DB',   name: '第2問 ネットワーク・暗号・SQL/DB', short: 'ネット・DB', prereq: ['i-info'] },
    { id: 'i-prog',      subject: 'info1',   area: 'プログラミング',     name: '第3問 DNCLアルゴリズム・配列トレース', short: 'DNCLトレース', prereq: [] },
    { id: 'i-data',      subject: 'info1',   area: 'データの活用',       name: '第4問 表計算関数・散布図・相関係数', short: 'データ活用', prereq: [] }
  ]);
})();
