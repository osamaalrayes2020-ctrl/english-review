// Chapter 17 — Mock exam: 50 questions (امتحان تجريبي B1)
window.ER_CH17 = {
  id: 'ch17',
  num: 'XVII',
  title: 'MOCK EXAM 50',
  ar: 'الامتحان التجريبي — 50 سؤال مستوى B1',
  sub: 'بيجمع كل الفصول: جر، أدوات، أزمنة، مطابقة، مفردات',
  pool: null,
  intro: 'امتحان تجريبي كامل من 50 سؤال بمستوى B1، موزّع على كل الفصول. النتيجة بتظهر بعد ما تسلّم كل الأسئلة، مع شرح لكل سؤال غلطت فيه. 90٪ وفوق = جاهز للامتحان الحقيقي.',
  sections: [
    {
      id: 'c17s1', title: 'الأسئلة 1-50',
      blocks: [
        { t: 'note', ar: 'اقرأ كل سؤال بهدوء. الأسئلة مرتبة: جر (1-10)، أدوات (11-15)، أفعال حالة ومطابقة (16-24)، أزمنة (25-32)، أفعال مركبة (33-37)، ترتيب وأسئلة (38-42)، ساعة وتاريخ (43-45)، مفردات (46-50).' },
        { t: 'group', title: 'ملاحظة قبل الاختبار: المحارم بالإنجليزية', items: [
          { en: 'tissue', ar: 'محرمة/منشفة ورقية (a box of tissues). وكمان بمعنى "نسيج" بالسياق العلمي: body tissue = نسيج الجسم. المعنى حسب السياق!' },
          { en: 'napkin', ar: 'منديل المائدة أو منديل ورقي للأكل — بتحطه على حضنك أو تمسح فيه إيدك وانت بتاكل' },
          { en: 'paper', ar: 'الورق العادي (للكتابة والطباعة) — مادة عامة' },
          { en: 'toilet paper', ar: 'ورق التواليت — استخدامه واضح من اسمه' }
        ]},
        { t: 'note', ar: 'الفرق بسرعة: **tissue** للمنادييل الناعمة (عطاس، دموع)، **napkin** على الطاولة مع الأكل، **toilet paper** بالحمّام، و **paper** عادي للكتابة. ولا تخلط: tissue بالمختبر = نسيج حيوي، مش محرمة!' }
      ],
      quiz: [
        // 1-10 prepositions
        { s: 'I live ___ a small village near the city.', a: 'in', pool: ['in', 'on', 'at', 'from'], why: 'in + مكان عام' },
        { s: 'The bus stop is ___ the corner of the street.', a: 'at', pool: ['at', 'in', 'on', 'by'], why: 'نقطة محددة = at' },
        { s: 'There is a picture ___ the wall.', a: 'on', pool: ['on', 'in', 'at', 'over'], why: 'على سطح = on' },
        { s: 'She is afraid ___ spiders.', a: 'of', pool: ['of', 'from', 'at', 'with'], why: 'afraid of ثابتة' },
        { s: 'He is interested ___ learning English.', a: 'in', pool: ['in', 'on', 'at', 'about'], why: 'interested in ثابتة' },
        { s: 'We arrived ___ the airport on time.', a: 'at', pool: ['at', 'in', 'to', 'on'], why: 'arrive at + مكان صغير/نقطة' },
        { s: 'I am married ___ John.', a: 'to', pool: ['to', 'with', 'from', 'of'], why: 'married to ثابتة' },
        { s: 'He is very good ___ playing the piano.', a: 'at', pool: ['at', 'in', 'on', 'for'], why: 'good at ثابتة' },
        { s: 'I got this jumper ___ my sister ___ my birthday.', a: 'from / for', pool: ['from / for', 'of / in', 'to / on', 'from / on'], why: 'هدية من شخص from، بمناسبة for' },
        { s: 'She travelled ___ the tunnel.', a: 'through', pool: ['through', 'across', 'over', 'along'], why: 'عبر نفق من الداخل = through' },
        // 11-15 articles
        { s: 'She is ___ honest person.', a: 'an', pool: ['an', 'a', 'the', 'Ø'], why: 'honest الـ h ساكتة → an' },
        { s: 'He wants to become ___ university professor.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'university صوتها "يو" → a' },
        { s: 'It was ___ honor to meet you.', a: 'an', pool: ['an', 'a', 'the', 'Ø'], why: 'honor h ساكتة → an' },
        { s: 'She has ___ MBA degree.', a: 'an', pool: ['an', 'a', 'the', 'Ø'], why: 'M صوتها "إم" → an' },
        { s: 'My brother is ___ heir to a large fortune.', a: 'an', pool: ['an', 'a', 'the', 'Ø'], why: 'heir الـ h ساكتة → an' },
        // 16-20 state verbs
        { s: 'I ___ what you mean.', a: 'understand', pool: ['understand', 'am understanding', 'understanding', 'understood'], why: 'understand فعل حالة → بسيط' },
        { s: 'She ___ a new phone.', a: 'wants', pool: ['wants', 'is wanting', 'wanting', 'want to'], why: 'want فعل حالة' },
        { s: 'You ___ sad today. What happened?', a: 'look', pool: ['look', 'are looking', 'looking', 'looks'], why: 'تبدو = حالة → بسيط' },
        { s: 'This soup ___ delicious.', a: 'tastes', pool: ['tastes', 'is tasting', 'tasting', 'taste'], why: 'طعمه = حالة → بسيط' },
        { s: 'He ___ two houses.', a: 'owns', pool: ['owns', 'is owning', 'owning', 'own'], why: 'own فعل حالة' },
        // 21-24 agreement
        { s: 'The number of students ___ increasing.', a: 'is', pool: ['is', 'are', 'have', 'were'], why: 'The number = مفرد' },
        { s: 'A number of students ___ absent.', a: 'are', pool: ['are', 'is', 'was', 'has'], why: 'A number of = some = جمع' },
        { s: 'Each of the boys ___ a laptop.', a: 'has got', pool: ['has got', 'have got', 'are having', 'having'], why: 'Each of = مفرد' },
        { s: 'Neither my sister nor my brothers ___ a passport.', a: 'have', pool: ['have', 'has', 'is', 'was'], why: 'قاعدة القرب: brothers جمع → have' },
        // 25-32 tenses
        { s: 'She ___ English every evening.', a: 'studies', pool: ['studies', 'is studying', 'has studied', 'study'], why: 'عادة → بسيط' },
        { s: 'Look! It ___.', a: 'is raining', pool: ['is raining', 'rains', 'has rained', 'rain'], why: 'Look! = الآن → مستمر' },
        { s: 'I ___ here since 2022.', a: 'have lived', pool: ['have lived', 'live', 'am living', 'lived'], why: 'since → تام' },
        { s: 'We ___ for the bus for 20 minutes.', a: 'have been waiting', pool: ['have been waiting', 'wait', 'are waiting', 'waited'], why: 'for + مدة ولسا → تام مستمر' },
        { s: 'While I ___, the phone rang.', a: 'was sleeping', pool: ['was sleeping', 'slept', 'had slept', 'sleep'], why: 'while + حدث طويل → مستمر ماضي' },
        { s: 'When I arrived, the film ___.', a: 'had started', pool: ['had started', 'started', 'was starting', 'starts'], why: 'الأقدم = تام ماضي' },
        { s: 'He ___ his keys yesterday.', a: 'lost', pool: ['lost', 'was losing', 'had lost', 'loses'], why: 'yesterday = ماضي بسيط' },
        { s: 'She has worked there ___ five years.', a: 'for', pool: ['for', 'since', 'from', 'at'], why: 'مدة = for' },
        // 33-37 phrasal verbs
        { s: 'The meeting was ___ because of the storm.', a: 'called off', pool: ['called off', 'put on', 'brought up', 'held back'], why: 'أُلغي = call off' },
        { s: 'We ___ water, so we stopped.', a: 'ran out of', pool: ['ran out of', 'put off', 'looked into', 'got across'], why: 'نفد = run out of' },
        { s: 'Please ___ your homework before Friday.', a: 'hand in', pool: ['hand in', 'fill out', 'call off', 'take over'], why: 'يسلّم = hand in' },
        { s: 'The police will ___ the case.', a: 'look into', pool: ['look into', 'call off', 'run out', 'step down'], why: 'يتحقّق = look into' },
        { s: 'She always ___ her little brother when he cries.', a: 'cheers up', pool: ['cheers up', 'slows down', 'cuts off', 'puts off'], why: 'ترفع معنوياته = cheer up' },
        // 38-42 word order & questions
        { type: 'order', words: ['a', 'beautiful', 'black', 'leather', 'bag'], a: 'a beautiful black leather bag', why: 'رأي → لون → مادة' },
        { type: 'order', words: ['He', 'studied', 'carefully', 'at home', 'yesterday'], a: 'He studied carefully at home yesterday', why: 'كيف → أين → متى' },
        { s: '___ she live near the school?', a: 'Does', pool: ['Does', 'Do', 'Is', 'Are'], why: 'she → Does' },
        { s: 'Could you tell me where ___?', a: 'she lives', pool: ['she lives', 'does she live', 'she live', 'is she living'], why: 'سؤال غير مباشر → جملة عادية' },
        { s: 'صحح: She doesn\'t studies English.', a: "She doesn't study English.", pool: ["She doesn't study English.", "She doesn't studies English.", "She don't study English.", 'She not study English.'], why: "doesn't بتلغي الـ s" },
        // 43-45 time & dates
        { s: 'كيف بتقرأ 5:45؟', a: 'quarter to six', pool: ['quarter to six', 'quarter past five', 'quarter to five', 'six forty-five'], why: '45 = quarter to + الساعة الجاية' },
        { s: 'التاريخ 05/04/2024 بالبريطاني:', a: 'the fifth of April', pool: ['the fifth of April', 'the fourth of May', 'May the fifth', 'April the fourth'], why: 'بريطاني: اليوم أول' },
        { s: 'My birthday is ___ the 16th of January.', a: 'on', pool: ['on', 'in', 'at', 'of'], why: 'التواريخ = on' },
        // 46-50 vocab
        { s: 'The news ___ very surprising.', a: 'is', pool: ['is', 'are', 'were', 'have'], why: 'news مفرد' },
        { s: 'I ___ too many mistakes in English.', a: 'make', pool: ['make', 'do', 'say', 'speak'], why: 'make mistakes' },
        { s: 'Can you ___ me the time, please?', a: 'tell', pool: ['tell', 'say', 'speak', 'talk'], why: 'tell + me' },
        { s: 'He always ___ his homework until the last minute.', a: 'procrastinates', pool: ['procrastinates', 'discovers', 'survives', 'witnesses'], why: 'يماطل = procrastinate' },
        { s: 'This T-shirt is too ___. I need a bigger size.', a: 'tight', pool: ['tight', 'loose', 'cheap', 'short'], why: 'ضيّق = tight' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH17.quiz = window.ER_CH17.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
