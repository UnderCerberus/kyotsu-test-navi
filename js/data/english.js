/* KYOTSU NAVI — 英語（R 80分・100点 / L 60分・100点）出題傾向・予想問題・リスニング対応 */
(function () {
  'use strict';

  JK.registerTrend('english', {
    summary: '新課程リーディングは大問8問・マーク44個で2025/2026ともに完全固定。第4問「エッセイ推敲」や第8問「複数視点の意見整理」など情報処理＋批判的読解がカギ。リスニングは第3〜6問が1回読み！',
    stats: [
      { label: 'R 試験時間 / 大問', val: '80分 / 8問' },
      { label: 'R マーク数', val: '44個' },
      { label: 'L 試験時間 / 大問', val: '60分 / 6問' },
      { label: '資料依存度', val: '34.2%' }
    ],
    structure: [
      { no: 'R 第1〜3問', topic: '情報検索・日常資料・物語（Fact vs Opinion）', pts: '約24点', rank: 'S' },
      { no: 'R 第4問', topic: 'エッセイ推敲・段落改善（新課程）', pts: '約12点', rank: 'B' },
      { no: 'R 第5〜6問', topic: '複数資料の比較・表/ノート完成', pts: '約26点', rank: 'S' },
      { no: 'R 第7〜8問', topic: '論説文・複数人の立場整理と要旨', pts: '約38点', rank: 'S' },
      { no: 'L 第3〜6問', topic: '1回読み（ワークシート・図表・意見対比）', pts: '約65点', rank: 'S' }
    ],
    traps: [
      'Fact（事実）と Opinion（意見）の区別：数値・日時・実測は Fact、should / likely / best / seem / feel は Opinion！',
      '言い換え（パラフレーズ）の徹底：本文の単語をそのまま含む選択肢より、類義語で言い換えた選択肢が正解になりやすい。',
      'リスニング第3〜6問は「1回読み」。音声が流れる前の10秒で選択肢のキーワードと図表の軸を必ず先読みする。'
    ]
  });

  JK.registerFlashcards('english', [
    { q: 'Fact（事実）と Opinion（意見）を見分けるサイン語は？', a: 'Opinionのサイン：should, must, believe, suggest, seem, likely, unfair, effective, the best way など主観・評価・予測を含む表現。' },
    { q: '共通テスト頻出パラフレーズ：cut down on / run out of / put off', a: 'cut down on = reduce（減らす）／ run out of = have no ... left（使い果たす）／ put off = postpone / delay（延期する）。' },
    { q: '第4問エッセイ推敲で問われる「つなぎ語（Transition）」の定番4種は？', a: '逆接(However / On the other hand)、追加(Moreover / In addition)、例示(For instance)、因果(Therefore / Consequently)。前後文の論理関係だけで決まる。' },
    { q: '第8問「複数人の立場整理」の鉄則は？', a: '各話者の主張を「賛成(Pro) / 反対(Con) / 条件付き賛成(Conditional)」の3分類で余白にメモし、根拠のキーワードを丸で囲む。' },
    { q: 'リスニングで頻出の「訂正・最終決定」サイン表現は？', a: 'Actually, ... / Wait, ... / On second thought, ... / Let\'s go with ... の直後が正解！最初の提案はほぼダミー。' },
    { q: '共通テスト超頻出の重要語：affordable / sustainable / compulsory / reluctant', a: 'affordable(手頃な価格の) / sustainable(持続可能な) / compulsory(義務的な・必須の) / reluctant(気が進まない)。' }
  ]);

  JK.registerPassages({
    'e-p-fact': {
      title: '【R 第2問形式】City Bike-Sharing Program — User Reviews & Notice',
      serif: true,
      html:
        '<div class="p-box"><b>City Mobility Notice (Updated Oct 2026)</b><br>' +
        '• Total docking stations: 48 across downtown (expanded from 30 in 2024).<br>' +
        '• Fee: ¥160 per 30 minutes, or ¥1,800/month unlimited 30-min rides.<br>' +
        '• Free helmet rental is available only at the Central Station hub.</div>' +
        '<p><b>Review by Kenji (Student):</b> "I use the monthly plan to commute to school. Adding 18 stations last year cut my walking time by 10 minutes. However, the app sometimes freezes during rainy mornings, so the city should upgrade its servers immediately."</p>' +
        '<p><b>Review by Maya (Office worker):</b> "The monthly plan is much more affordable than taking the bus every day. Still, finding an empty dock near City Hall after 8:30 a.m. is nearly impossible. It seems that too many commuters park there at once."</p>'
    },
    'e-p-essay': {
      title: '【R 第4問 新課程形式】Student Essay Draft: Should Schools Ban Smartphones?',
      serif: true,
      html:
        '<p>(1) Many high schools are debating whether smartphones should be banned during school hours. Supporters of a ban argue that constant notifications distract students from lectures.</p>' +
        '<p>(2) <b>[ A ]</b>, critics point out that smartphones serve as valuable learning tools when students need to look up vocabulary or conduct quick research in class.</p>' +
        '<p>(3) A 2025 survey of 500 Japanese high schoolers showed that 68% felt more focused when phones were kept in lockers, yet 74% still wanted access during lunch breaks to coordinate club activities.</p>' +
        '<p>(4) <b>[ B ]</b> Rather than a total ban, schools could adopt a flexible policy that restricts phones during lessons while permitting them during breaks.</p>'
    },
    'e-p-opinion': {
      title: '【R 第8問形式】Forum: Extending Museum Opening Hours to 9:00 p.m.',
      serif: true,
      html:
        '<p><b>Dr. Sato (Curator):</b> "Opening until 9 p.m. on Fridays doubled young adult attendance in our pilot month. Evening visitors also spent 20% more at the museum shop, which covered half of the extra electricity costs."</p>' +
        '<p><b>Ms. Lin (Staff Union):</b> "We appreciate the higher attendance, but asking the same staff to work late shifts without hiring additional guards will lead to burnout. We can support Friday night hours only if the budget includes extra part-time staff."</p>' +
        '<p><b>Mr. Park (Local Cafe Owner):</b> "Most museums close at 5 p.m., right when office workers finish their jobs. Late hours would bring lively foot traffic to our quiet street and help nearby restaurants survive."</p>'
    }
  });

  JK.registerProblems([
    {
      id: 'e-fact-1',
      subject: 'english', unit: 'e-search', rank: 'S', time: 5,
      title: 'R 第2問：Fact（事実）と Opinion（意見）の正確な判別',
      source: '共通テスト英語R 第2問 頻出形式',
      why: 'Fact/Opinion判別は2021〜2026年まで毎年必出のSランク設問。評価語・推量語に気づけば確実に取れる。',
      passage: 'e-p-fact',
      body: 'Read the notice and reviews, then answer the following questions.',
      parts: [
        {
          label: 'Q1', type: 'choice',
          q: 'Which of the following is a FACT (not an opinion) stated in the text?',
          choices: [
            'The city needs to upgrade the bike-sharing app servers right away.',
            'The monthly pass is far more affordable than commuting by bus.',
            'The number of docking stations increased from 30 to 48.',
            'Too many commuters appear to park near City Hall at the same time.'
          ],
          answer: 2,
          explain: '①"should upgrade"＝意見、②"more affordable"＝主観的評価、④"It seems that"＝推測。数値で明記された③（30→48）のみが Fact。'
        },
        {
          label: 'Q2', type: 'choice',
          q: 'What is true about the bike-sharing program according to the notice?',
          choices: [
            'Helmets can be rented free of charge at any of the 48 stations.',
            'Monthly plan members pay ¥160 for every 30-minute ride.',
            'Free helmet rental is limited to one specific location.',
            'Maya uses the service mainly to commute to high school.'
          ],
          answer: 2,
          explain: 'Noticeに "available only at the Central Station hub" とあり、③（limited to one specific location）が正確なパラフレーズ。'
        }
      ],
      solution: [
        { t: 'Fact vs Opinion の見極め', n: 'only at Central Station → limited to one specific location のような言い換えに注目。should / seems / affordable などの主観語は即 Opinion と判定する。' }
      ]
    },
    {
      id: 'e-essay-1',
      subject: 'english', unit: 'e-essay', rank: 'B', time: 5,
      title: 'R 第4問（新課程）：エッセイ推敲・つなぎ語と結論の整合性',
      source: '2025/2026 新課程第4問 予想',
      why: '2025年から新設された「生徒のエッセイを推敲する」第4問は、論理接続語と段落の役割を問う形式が定着。',
      passage: 'e-p-essay',
      body: 'Read the student essay draft and choose the best edits for [ A ] and [ B ].',
      parts: [
        {
          label: 'Q1', type: 'choice',
          q: 'Which expression best fits [ A ] at the beginning of paragraph (2)?',
          choices: ['Therefore', 'On the other hand', 'For example', 'In addition'],
          answer: 1,
          explain: '段落(1)は禁止賛成派（Supporters）、段落(2)は批判派（critics）の対比なので、逆接・対比の "On the other hand" が正解。'
        },
        {
          label: 'Q2', type: 'choice',
          q: 'Which sentence best fits [ B ] to connect paragraph (3) to the final proposal?',
          choices: [
            'These results indicate that students completely oppose any form of phone restriction.',
            'This data suggests that a balanced compromise is needed to meet both academic and social needs.',
            'Consequently, lockers should be removed from all classrooms immediately.',
            'In short, smartphones have no educational value for Japanese high schoolers.'
          ],
          answer: 1,
          explain: '段落(3)では「授業中の集中にはロッカー保管が有効(68%)」と「昼休みの部活連絡には使いたい(74%)」の両面が出ているため、折衷案（balanced compromise）へつなぐ②が最適。'
        }
      ],
      solution: [
        { t: '推敲問題の攻略', n: '空所の「直前のデータ」と「直後の結論」の橋渡しになる文を選ぶ。両者の論点を1文でまとめている選択肢が正答。' }
      ]
    },
    {
      id: 'e-opinion-1',
      subject: 'english', unit: 'e-opinion', rank: 'S', time: 6,
      title: 'R 第8問：複数人の立場整理（賛成・条件付き賛成・根拠）',
      source: '2025/2026 共通テスト英語R 第8問 予想',
      why: '第8問は配点が高く、複数人の発言から「誰が条件付き賛成か」「誰と誰の主張が一致するか」を整理する力が直結。',
      passage: 'e-p-opinion',
      body: 'Read the three opinions about extending museum hours and answer the questions.',
      parts: [
        {
          label: 'Q1', type: 'choice',
          q: 'Which statement accurately describes Ms. Lin\'s position?',
          choices: [
            'She strongly opposes evening hours regardless of the museum budget.',
            'She agrees to Friday night hours provided that extra staff are funded.',
            'She believes shop revenue already covers all staffing costs.',
            'She wants museums to close earlier than 5 p.m. to prevent burnout.'
          ],
          answer: 1,
          explain: 'Ms. Linは "only if the budget includes extra part-time staff" と述べており、provided that（〜という条件で）と言い換えた②が正解。'
        },
        {
          label: 'Q2', type: 'choice',
          q: 'Both Dr. Sato and Mr. Park mention which benefit of late opening hours?',
          choices: [
            'Reducing electricity bills for the city',
            'Improving working conditions for museum guards',
            'Attracting more visitors during evening hours',
            'Supporting local cafes through museum shop discounts'
          ],
          answer: 2,
          explain: 'Dr. Satoは "doubled young adult attendance"、Mr. Parkは "bring lively foot traffic" と、ともに夕方の来訪者増加（attracting more visitors）に言及している。'
        }
      ],
      solution: [
        { t: '条件付き表現の言い換え', n: 'only if ＝ provided that / on condition that。共通テスト第8問で最もよく狙われるパラフレーズ。' }
      ]
    },
    {
      id: 'e-listen-1',
      subject: 'english', unit: 'e-listen', rank: 'S', time: 4,
      title: 'リスニング第3〜4問（1回読み・対話）：訂正表現と最終スケジュール確定',
      source: '共通テスト英語L 第3〜4問 頻出形式',
      why: '共通テストリスニングは「最初の案→訂正(Actually / Wait)→最終決定」の流れが定番。男女2話者の自然なニューラル音声で本番同様に練習可能！',
      audioSrc: 'audio/e-listen-1.mp3',
      audioMeta: '米国英語・男女対話（約29秒）',
      audioScript: 'Woman: Hi Tom, are we still meeting at the library at 2 p.m. to prepare our science presentation?\nMan: Actually, the library study room is booked until 3. How about meeting at the cafe near the station at 2:30 instead?\nWoman: Wait, I have a dentist appointment until 3:15. Could we just use the library at 3:30 when the study room opens up?\nMan: Good idea! Let\'s go with 3:30 at the library then.',
      body: '音声を再生して聞き取り、二人が最終的に決定した集合場所と時刻を選べ（本番の第3問以降は1回読みです）。',
      parts: [
        {
          label: 'Q1', type: 'choice',
          q: 'Where and when will they finally meet?',
          choices: [
            'At the library at 2:00 p.m.',
            'At the cafe near the station at 2:30 p.m.',
            'At the cafe near the station at 3:15 p.m.',
            'At the library at 3:30 p.m.'
          ],
          answer: 3,
          explain: '①2:00 library（満室で却下）→ ②2:30 cafe（歯医者で却下）→ ③"Let\'s go with 3:30 at the library" で最終決定！'
        }
      ],
      solution: [
        { t: 'リスニング訂正トラップ対策', n: 'Actually / Wait / Instead のあとで条件が書き換わり、最後の "Let\'s go with ..." が決定打になる。最初に出た数字に飛びつかない。' }
      ]
    },
    {
      id: 'e-listen-2',
      subject: 'english', unit: 'e-listen', rank: 'S', time: 5,
      title: 'リスニング第5問（1回読み・講義）：都市ヒートアイランドと屋上緑化',
      source: '共通テスト英語L 第5問 講義ワークシート形式',
      why: '第5問の講義（1回読み）は「利点（数値）→課題（However）→結論・提言（Because of this）」の3段構成が定番。イギリス英語話者の音声で実践対策！',
      audioSrc: 'audio/e-listen-2.mp3',
      audioMeta: '英国英語・講義（約43秒）',
      audioScript: 'Lecturer: Good afternoon, everyone. Today I want to talk about urban heat islands, and how green roofs can cool down major cities.\nIn a recent study in Osaka, researchers compared regular concrete roofs with roofs covered in native grasses.\nDuring August afternoons, the surface temperature of green roofs was up to 25 degrees Celsius lower than concrete ones.\nHowever, the initial installation cost is still about twice as high, and older buildings often need extra structural support before soil can be added.\nBecause of this, city planners now recommend starting with lightweight moss panels on public schools before expanding to private apartments.',
      body: '講義音声（1回読み）を聞き、大阪の調査結果と都市計画担当者の提言に関する設問に答えよ。',
      parts: [
        {
          label: 'Q1', type: 'choice',
          q: 'According to the lecture, what is one drawback of installing green roofs?',
          choices: [
            'They raise surface temperatures by 25 degrees in August.',
            'Native grasses cannot survive on concrete roofs in Osaka.',
            'Initial costs are roughly double, and older buildings may require structural reinforcement.',
            'Public schools are prohibited from adding soil to their roofs.'
          ],
          answer: 2,
          explain: '"However, the initial installation cost is still about twice as high, and older buildings often need extra structural support..." を言い換えた③が正解。'
        },
        {
          label: 'Q2', type: 'choice',
          q: 'What do city planners currently recommend as the first step?',
          choices: [
            'Replacing all concrete roofs on private apartments immediately',
            'Using lightweight moss panels on public schools first',
            'Lowering air-conditioning usage in Osaka during August',
            'Banning soil-based roofs across the entire city'
          ],
          answer: 1,
          explain: '"recommend starting with lightweight moss panels on public schools before expanding to private apartments" より②が正解。'
        }
      ],
      solution: [
        { t: '第5問 講義リスニングの聞き方', n: 'However（課題のサイン）と Because of this / recommend（結論のサイン）の直後に設問の答えが集中する。数値（25℃・twice）は即メモ！' }
      ]
    }
  ]);
})();
