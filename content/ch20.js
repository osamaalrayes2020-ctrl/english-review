/* Chapter 20: MY x MINE — possessives (whiteboard) */
window.ER_CH20 = {
  id: 'ch20',
  num: 'XX',
  title: 'MY · MINE · WHOSE',
  ar: 'صفات الملكية وضمائر الملكية: الفرق بسؤال واحد',
  sub: 'my x mine — بعد الكلمة في اسم ولا لأ؟',
  icon: '🤝',
  intro: 'صفات الملكية وضمائر الملكية بيتلخبطوا دايماً. السؤال الذهبي اللي بيحل كلشي: **بعد الكلمة في اسم ولا لأ؟** في اسم → صفة ملكية (my). مفيش اسم → ضمير ملكية (mine). خلصنا.',
  sections: [
    {
      id: 'c20s1', title: 'الخريطة: صفة ولا ضمير؟',
      blocks: [
        { t: 'note', ar: '**صفة الملكية** (adjective) زي أي صفة: **لازم اسم بعدها**، ما بتواقف لحالها أبداً. **ضمير الملكية** (pronoun) **بيستغني عن الاسم** وبيقف لحاله آخر الجملة.' },
        { t: 'table', cols: ['الشخص', 'صفة الملكية (+ اسم)', 'ضمير الملكية (لحاله)'], rows: [
          ['أنا', 'my', 'mine'],
          ['أنت / أنتم', 'your', 'yours'],
          ['هو', 'his', 'his'],
          ['هي', 'her', 'hers'],
          ['غير العاقل', 'its', '(its — نادر)'],
          ['نحنا', 'our', 'ours'],
          ['هم', 'their', 'theirs']
        ]},
        { t: 'compare', title: 'نفس الجملة بالطريقتين', rows: [
          { en: 'This is my book.', ar: 'my + اسم → صفة ملكية' },
          { en: 'This is mine.', ar: 'mine لحالها → ضمير ملكية' },
          { en: 'This is hers.', ar: 'الكتاب تبعها، والاسم مش مذكور → hers' },
          { en: "This is Adham's book.", ar: 'للأسماء منضيف \'s: كتاب أدهم' }
        ]},
        { t: 'note', ar: 'المصيدة الأشهر بالامتحان: **This is mine book ❌** غلط! mine ضمير وما بييجي قبل اسم. الصح: **This is my book** أو **This is mine**.' }
      ],
      quiz: [
        { s: 'This is ___ book. (كتابي)', a: 'my', pool: ['my', 'mine', 'me', 'I'], why: 'في اسم بعد الفراغ → صفة ملكية my' },
        { s: 'This book is ___.', a: 'mine', pool: ['mine', 'my', 'me', 'I'], why: 'مفيش اسم بعد الفراغ → ضمير ملكية mine' },
        { s: 'This is ___ book. (كتابها)', a: 'her', pool: ['her', 'hers', 'she', 'its'], why: 'قبل اسم → صفة ملكية her' },
        { s: 'The blue car is ___. (سيارتهم)', a: 'theirs', pool: ['theirs', 'their', 'them', 'they'], why: 'لحالها آخر الجملة → ضمير ملكية theirs' },
        { s: '___ is this pen? — It\'s mine.', a: 'Whose', pool: ['Whose', "Who's", 'Who', 'Which'], why: 'سؤال عن الملكية → Whose' },
        { s: 'This is ___ jacket. (جاكيت سامي)', a: "Sami's", pool: ["Sami's", 'Samis', 'of Sami', 'Sami'], why: 'للأسماء منضيف \'s' }
      ]
    },
    {
      id: 'c20s2', title: 'بونص: الضمائر كمفعول به (it is for me)',
      blocks: [
        { t: 'note', ar: 'بعد حروف الجر (for, to, with...) بنستخدم **ضمير المفعول**: me, you, him, her, it, us, them — مش ضمير الفاعل.' },
        { t: 'group', title: 'أمثلة اللوح', items: [
          { en: 'It is for me.', ar: 'إله / لأجلي — بعد for بييجي me مش I' },
          { en: 'This gift is for her.', ar: 'هدية لإلها' },
          { en: 'Come with us.', ar: 'تعال معنا' }
        ]}
      ],
      quiz: [
        { s: 'This present is for ___.', a: 'me', pool: ['me', 'I', 'my', 'mine'], why: 'بعد حرف الجر for → ضمير مفعول me' },
        { s: 'She came with ___ to the party.', a: 'us', pool: ['us', 'we', 'our', 'ours'], why: 'بعد with → ضمير مفعول us' }
      ]
    }
  ]
};
window.ER_CH20.quiz = window.ER_CH20.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
