// Chapter 7 — Past tenses + time conjunctions
window.ER_CH7 = {
  id: 'ch7',
  num: 'VII',
  title: 'PAST + LINKS',
  ar: 'الماضي بأنواعه وأدوات الربط',
  sub: 'بسيط · مستمر · تام + while · when · after · before · as soon as',
  pool: null,
  intro: 'بالماضي في ثلاثة أزمنة وخمس أدوات ربط. بس إذا فهمت صورة واحدة — حدث طويل بالخلفية وحدث قصير بيقطعه — بتحل كل سؤال.',
  sections: [
    {
      id: 'c7s1', title: 'الماضي الثلاثة',
      blocks: [
        { t: 'table', title: 'أزمنة الماضي', cols: ['الزمن', 'التركيب', 'متى؟', 'مثال'], rows: [
          ['Past Simple', 'V2', 'حدث خلص بوقت معلوم', 'I visited Gaza in 2019'],
          ['Past Continuous', 'was/were + V-ing', 'حدث طويل كان شغال بلحظة معينة', 'I was sleeping at 10'],
          ['Past Perfect', 'had + V3', 'الأقدم من حدثين ماضيين', 'The train had left before I arrived']
        ], note: 'التسلسل الذهبي: had V3 صار أول، بعدين V2.' },
        { t: 'card', tag: 'Past Simple', ar: 'الحكاية الأساسية. كلماته: yesterday, last week, ago, in 2019.', ex: ['She travelled yesterday', 'They won the match last week'] },
        { t: 'card', tag: 'Past Continuous', ar: 'خلفية المشهد: شو كان قاعد بيصير لما صار الحدث. تركيبه was/were + ing.', ex: ['I was walking home', 'They were playing football'] },
        { t: 'card', tag: 'Past Perfect', ar: 'لما يكون في حدثين بالماضي: اللي صار **أول** ياخد had + V3. هيك القارئ بيعرف الترتيب بدون ما تحكيله.', ex: ['When I arrived, the film had started', 'She had finished her work before noon'] }
      ],
      quiz: [
        { s: 'I ___ my keys yesterday.', a: 'lost', pool: ['lost', 'was losing', 'had lost', 'lose'], why: 'yesterday = ماضي بسيط' },
        { s: 'At 9 o\'clock last night, we ___ TV.', a: 'were watching', pool: ['were watching', 'watched', 'had watched', 'watch'], why: 'لحظة محددة بالماضي = مستمر' },
        { s: 'When I got home, my family ___ dinner.', a: 'had eaten', pool: ['had eaten', 'ate', 'were eating', 'eat'], why: 'الأكل صار قبل وصولي = تام' },
        { s: 'They ___ football when it started to rain.', a: 'were playing', pool: ['were playing', 'played', 'had played', 'play'], why: 'حدث طويل انقطع = مستمر' },
        { s: 'She ___ never ___ snow before she visited Canada.', a: 'had seen', pool: ['had seen', 'saw', 'was seeing', 'see'], why: 'قبل زيارتها = تام ماضي' }
      ]
    },
    {
      id: 'c7s2', title: 'while و when — صورة الحدثين',
      blocks: [
        { t: 'p', ar: 'تخيّل المشهد هيك: أنا **كنت أمشي** بالشارع (حدث طويل بالخلفية) وفجأة **شفت** صديقي (حدث قصير قطع المشهد). القاعدة: while + الطويل المستمر، when + القصير البسيط. ولما تبدأ الجملة بـ when ممكن تيجي قبل أي منهم.' },
        { t: 'compare', title: 'القاعدة الذهبية', rows: [
          { en: 'While I was walking, I saw my friend', ar: 'while + مستمر (الطويل)' },
          { en: 'I was walking when I saw my friend', ar: 'when + بسيط (القصير)' },
          { en: 'When I saw him, I waved', ar: 'when + بسيط + بسيط = تسلسل عادي' },
          { en: 'While she was cooking, he was studying', ar: 'while + مستمرين متوازيين' }
        ]},
        { t: 'note', ar: 'حيلة الحفظ: **while كلمة طويلة → مع الحدث الطويل**. when كلمة قصيرة → مع الحدث القصير.' },
        { t: 'group', title: 'باقي أدوات الربط الزمنية', items: [
          { en: 'after', ar: 'بعد — After I finished, I slept' },
          { en: 'before', ar: 'قبل — Before I slept, I finished' },
          { en: 'as soon as', ar: 'فور أن — As soon as he arrived, we left' },
          { en: 'until', ar: 'حتى — I waited until he came' },
          { en: 'by the time', ar: 'بحلول الوقت الذي — By the time I arrived, they had left' }
        ]},
        { t: 'compare', title: 'مع التام: before / after / as soon as', rows: [
          { en: 'After she had finished, she went out', ar: 'الأولى had + V3، التانية بسيط' },
          { en: 'Before he slept, he had done his homework', ar: 'نفس الترتيب' },
          { en: 'As soon as the rain had stopped, we left', ar: 'فور ما وقفت (تام) طلعنا (بسيط)' }
        ]}
      ],
      quiz: [
        { s: '___ I was driving, my phone rang.', a: 'While', pool: ['While', 'When', 'Until', 'Before'], why: 'حدث طويل مستمر → While' },
        { s: 'I was sleeping ___ the earthquake happened.', a: 'when', pool: ['when', 'while', 'as soon as', 'until'], why: 'حدث قصير قطع المشهد → when' },
        { s: 'She went to bed after she ___ her homework.', a: 'had finished', pool: ['had finished', 'finished', 'was finishing', 'finishes'], why: 'الواجب صار قبل النوم → تام' },
        { s: '___ he saw the police, he ran away.', a: 'As soon as', pool: ['As soon as', 'While', 'Until', 'During'], why: 'فور أن = as soon as' },
        { s: 'We waited ___ the bus arrived.', a: 'until', pool: ['until', 'while', 'when', 'as soon as'], why: 'حتى = until' }
      ]
    },
    {
      id: 'c7s3', title: 'نطق -ed بالماضي: تلات أصوات',
      blocks: [
        { t: 'p', ar: 'كل أفعال الماضي المنتظمة بتخلص بـ -ed مكتوبة، بس بالنطق في **تلات أصوات بس**. القاعدة على آخر صوت بالفعل، مش آخر حرف.' },
        { t: 'compare', title: 'القاعدة بثلاث حالات', rows: [
          { en: '/t/ — played بدون رعشة؟ لا: cleaned → /d/', ar: 'آخر صوت رنان (b g v z l m n r + متحركات) → /d/: played, cleaned, lived' },
          { en: '/t/ — آخر صوت غير رنان', ar: 'p k s sh ch f → /t/: stopped, worked, missed, watched' },
          { en: '/ɪd/ — آخر صوت t أو d', ar: 'بتضيف مقطع كامل: wanted, needed, started, decided' }
        ]},
        { t: 'group', title: 'تدريب سريع — اسمع وكرر', items: [
          { en: 'played', ar: '/d/ — بلايد' },
          { en: 'stopped', ar: '/t/ — ستوبت' },
          { en: 'wanted', ar: '/ɪd/ — ونتد' },
          { en: 'worked', ar: '/t/ — وركت' },
          { en: 'needed', ar: '/ɪd/ — نيدد' },
          { en: 'cleaned', ar: '/d/ — كليند' }
        ]},
        { t: 'note', ar: 'القاعدة السحرية: إذا الفعل بينتهي بصوت t أو d، لازم تسمع مقطع زيادة (-ɪd). غير هيك، الـ -ed ما بتنسمع كمقطع لحالها أبداً.' }
      ],
      quiz: [
        { s: 'كيف بتنطق wanted؟', a: '/ɪd/', pool: ['/ɪd/', '/t/', '/d/', 'won'], why: 'بينتهي بصوت t → مقطع كامل /ɪd/' },
        { s: 'كيف بتنطق worked؟', a: '/t/', pool: ['/t/', '/d/', '/ɪd/', 'work'], why: 'صوت k غير رنان → /t/' },
        { s: 'كيف بتنطق played؟', a: '/d/', pool: ['/d/', '/t/', '/ɪd/', 'play'], why: 'آخر صوت متحرك رنان → /d/' },
        { s: 'كيف بتنطق decided؟', a: '/ɪd/', pool: ['/ɪd/', '/t/', '/d/', 'decide'], why: 'بينتهي بصوت d → /ɪd/' }
      ,
    ,
    { s: 'While I ___ home, it started to rain.', a: 'was walking', pool: ['was walking', 'walked', 'walk', 'am walking'], why: 'حدث طويل بالخلفية → ماضي مستمر' },
    { s: 'She ___ her keys, so she could not open the door.', a: 'had lost', pool: ['had lost', 'has lost', 'loses', 'is losing'], why: 'فقدان صار قبل الوصول → ماضي تام' },
    { s: 'The film ___ before we arrived.', a: 'had started', pool: ['had started', 'has started', 'starts', 'is starting'], why: 'حدثان بالماضي: الأقدم ماضي تام' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH7.quiz = window.ER_CH7.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
