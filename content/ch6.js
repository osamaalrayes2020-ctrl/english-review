// Chapter 6 — Present tenses x4 (المضارع بأربعته)
window.ER_CH6 = {
  id: 'ch6',
  num: 'VI',
  title: 'PRESENT x4',
  ar: 'المضارع بأنواعه الأربعة',
  sub: 'بسيط · مستمر · تام · تام مستمر — بجدول واحد بتحفظهم',
  pool: null,
  intro: 'أربع أزمنة بيخلطوا بينها الطلاب. السر مش بالحفظ، السر بسؤال واحد: الحدث عادة؟ قاعدة؟ صار الآن؟ بدأ بالماضي ولسا مكمل؟ ولا شو المدة؟ كل جواب بياخدك لزمن واحد.',
  sections: [
    {
      id: 'c6s1', title: 'الخريطة الكاملة بعين واحدة',
      blocks: [
        { t: 'table', title: 'المضارع الأربعة', cols: ['الزمن', 'التركيب', 'متى؟', 'مثال'], rows: [
          ['Simple', 'V1 (+s)', 'عادة، حقيقة، جدول ثابت', 'She works every day'],
          ['Continuous', 'am/is/are + V-ing', 'قاعد بيصير الآن', 'She is working now'],
          ['Perfect', 'have/has + V3', 'بدأ بالماضي وأثره حاضر', 'She has worked here since 2020'],
          ['Perfect Continuous', 'have/has + been + V-ing', 'بدأ بالماضي ولسا مكمل + مدة', 'She has been working for 3 hours']
        ], note: 'احفظ التركيب كسلسلة: V1 — ing — have V3 — have been ing' },
        { t: 'card', tag: 'Present Simple', ar: 'عادات وحقائق وجداول. كلماته: always, usually, every day, on Mondays. مع المفرد الغائب تضيف s للفعل: He work**s**.', ex: ['I drink coffee every morning', 'The shop opens at 8:00'] },
        { t: 'card', tag: 'Present Continuous', ar: 'حدث قاعد بيصير **هاللحظة**. كلماته: now, at the moment, Look!, Listen!. تركيبه: am/is/are + فعل + ing.', ex: ['I am studying now', 'Look! It is raining'] },
        { t: 'card', tag: 'Present Perfect', ar: 'حدث بالماضي بس أثره موجود للآن، أو تجربة بحياتك، أو مدة لسا شغالة. كلماته: since, for, just, already, yet, ever, never.', ex: ['I have lived here since 2022', 'She has just finished'] },
        { t: 'card', tag: 'Present Perfect Continuous', ar: 'نفس التام + تأكيد إنه **لسا مستمر** ومدة الحدث. تركيبه: have/has been + ing.', ex: ['I have been studying for 3 hours', 'It has been raining all day'] }
      ],
      quiz: [
        { s: 'She ___ English every evening.', a: 'studies', pool: ['studies', 'is studying', 'has studied', 'has been studying'], why: 'every evening = عادة → بسيط' },
        { s: 'Listen! Someone ___ at the door.', a: 'is knocking', pool: ['is knocking', 'knocks', 'has knocked', 'knock'], why: 'Listen! = الآن → مستمر' },
        { s: 'I ___ here since 2020.', a: 'have lived', pool: ['have lived', 'live', 'am living', 'lived'], why: 'since = تام → have lived' },
        { s: 'We ___ for the bus for 20 minutes.', a: 'have been waiting', pool: ['have been waiting', 'wait', 'are waiting', 'have waited'], why: 'for + مدة + لسا مستمر → تام مستمر' },
        { s: 'The train ___ at 7:30 every morning.', a: 'arrives', pool: ['arrives', 'is arriving', 'has arrived', 'has been arriving'], why: 'جدول ثابت → بسيط' }
      ]
    },
    {
      id: 'c6s2', title: 'for و since — ثنائي التام',
      blocks: [
      { t: 'note', ar: 'من لوح المعلمة: **How long have you been studying law?** — من قديش صرت تدرس حقوق؟ مضارع تام مستمر لأن التركيز على **المدة المستمرة** لحد هلأ.' },
        { t: 'p', ar: 'أشهر سؤال بالامتحانات. القاعدة بلمحة: **since + نقطة بداية** (بداية العد)، **for + مدة** (طول العد). اسأل نفسك: الكلمة اللي بعدها رقم بداية ولا طول؟' },
        { t: 'compare', title: 'since = من نقطة البداية', rows: [
          { en: 'since 2022', ar: 'سنة = نقطة بداية' },
          { en: 'since Monday', ar: 'يوم = نقطة بداية' },
          { en: 'since 8 o\'clock', ar: 'ساعة = نقطة بداية' },
          { en: 'since I was a child', ar: 'حدث = نقطة بداية' }
        ]},
        { t: 'compare', title: 'for = لمدة', rows: [
          { en: 'for 3 years', ar: 'مدة' },
          { en: 'for two weeks', ar: 'مدة' },
          { en: 'for a long time', ar: 'مدة' },
          { en: 'for ages', ar: 'مدة' }
        ]},
        { t: 'note', ar: 'اختبر نفسك بسرعة: لو حذفت الكلمة وحطيت "كم المدة؟" ونفع السؤال → for. لو لازم "من متى؟" → since.' }
      ],
      quiz: [
        { s: 'I have lived here ___ 2022.', a: 'since', pool: ['since', 'for', 'from', 'at'], why: '2022 نقطة بداية → since' },
        { s: 'She has worked there ___ five years.', a: 'for', pool: ['for', 'since', 'from', 'in'], why: 'خمس سنين = مدة → for' },
        { s: 'They have been friends ___ childhood.', a: 'since', pool: ['since', 'for', 'from', 'by'], why: 'childhood نقطة بداية → since' },
        { s: 'He has been studying ___ two hours.', a: 'for', pool: ['for', 'since', 'from', 'at'], why: 'ساعتين = مدة → for' }
      ]
    },
    {
      id: 'c6s3', title: 'أسئلة المصايد على المضارع',
      blocks: [
        { t: 'p', ar: 'جمعتلك أشهر أخطاء الطلاب. كل سؤال فيه مصيدة واحدة، وكل مصيدة إلها سبب.' },
        { t: 'note', ar: 'تذكّر قاعدة أفعال الحالة من الفصل السابق: know, want, need, love — بترفض ING حتى لو الجملة فيها now.' },
        { t: 'compare', title: 'usually + مستمر = غلط دائماً', rows: [
          { en: 'The students are usually arriving late', ar: '❌ usually عادة → بسيط: usually arrive' },
          { en: 'The train is usually arriving at 7:30', ar: '❌ نفس المصيدة: usually arrives' }
        ]},
        { t: 'compare', title: 'doesn\'t + s = غلط', rows: [
          { en: "She doesn't studies English", ar: "❌ doesn't بتلغي الـ s: doesn't study" },
          { en: "He don't have time", ar: "❌ هو مفرد: doesn't have" }
        ]},
        { t: 'compare', title: 'next week بدون in', rows: [
          { en: 'They have an exam in next week', ar: '❌ next week جاهزة لحالها: next week' },
          { en: 'We have an exam in Monday', ar: '❌ مع الأيام on: on Monday' }
        ]}
      ],
      quiz: [
        { s: 'She ___ the answer, but she is shy.', a: 'knows', pool: ['knows', 'is knowing', 'has been knowing', 'know'], why: 'know فعل حالة → بسيط بدون ING' },
        { s: 'He ___ his homework at the moment.', a: 'is doing', pool: ['is doing', 'does', 'has done', 'do'], why: 'at the moment = الآن → مستمر' },
        { s: 'The shop ___ at 10:00 every night.', a: 'closes', pool: ['closes', 'is closing', 'has closed', 'close'], why: 'جدول ثابت → بسيط' },
        { s: 'We ___ an exam next week.', a: 'have', pool: ['have', 'are having in', 'has', 'having'], why: 'ترتيب ثابت → بسيط + next week بدون in' },
        { s: 'My father ___ a new car.', a: 'has got', pool: ['has got', 'is having', 'have got', 'having'], why: 'امتلاك = حالة → بسيط' }
      ,
        { s: 'She ___ here since 2021.', a: 'has lived', pool: ['has lived', 'lives', 'is living', 'lived'], why: 'since + نقطة بداية → مضارع تام' },
        { s: 'Look! It ___ .', a: 'is raining', pool: ['is raining', 'rains', 'has rained', 'rain'], why: 'حدث صاير هلأ → مستمر' },
        { s: 'How long ___ English?', a: 'have you been studying', pool: ['have you been studying', 'you study', 'did you study', 'are you study'], why: 'سؤال عن المدة المستمرة → مضارع تام مستمر' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH6.quiz = window.ER_CH6.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
