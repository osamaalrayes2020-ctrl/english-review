// Chapter 4 — State verbs (أفعال الحالة) + Idioms corner
window.ER_CH4 = {
  id: 'ch4',
  num: 'IV',
  title: 'STATE VERBS',
  ar: 'أفعال الحالة — اللي ما بتاخد ING',
  sub: 'قاعدة واحدة بتحسم كل سؤال: حالة ولا حركة؟',
  pool: null,
  intro: 'في أفعال إنجليزية ما بتوصف حركة، بتوصف حالة جوّا راسك أو جسمك. هدول الأفعال برفضوا الـ ING رفض تام. الطالب اللي بيحفظ القائمة بس بيغلط، الطالب اللي بيفهم الفكرة بيحل كل سؤال.',
  sections: [
    {
      id: 'c4s1', title: 'الفكرة: حالة ولا حركة؟',
      blocks: [
        { t: 'p', ar: 'افرق بين جملتين: I **run** every morning — ركض حركة، بتاخد ING عادي. لكن I **love** you — الحب مش حركة بتعملها بهاللحظة، هو حالة موجودة بقلبك. أفعال الحالة بتعيش بالمضارع البسيط (Present Simple) وبس.' },
        { t: 'note', ar: 'القاعدة الذهبية: أفعال الحالة = **بدون ING أبداً**. بتيجي مع Present Simple (مع s أو بدونها). إذا شفت ING عليها، الجملة غلط.' },
        { t: 'group', title: 'عائلة أفعال الحالة (احفظهم كقصيدة)', items: [
          { en: 'love', ar: 'يحب' }, { en: 'hate', ar: 'يكره' }, { en: 'like', ar: 'يحب/يستحسن' },
          { en: 'want', ar: 'يريد' }, { en: 'need', ar: 'يحتاج' }, { en: 'prefer', ar: 'يفضّل' },
          { en: 'know', ar: 'يعرف' }, { en: 'believe', ar: 'يصدّق' }, { en: 'understand', ar: 'يفهم' },
          { en: 'think', ar: 'يعتقد' }, { en: 'seem', ar: 'يبدو' }, { en: 'remember', ar: 'يتذكر' },
          { en: 'forget', ar: 'ينسى' }, { en: 'mean', ar: 'يعني' }, { en: 'own', ar: 'يمتلك' },
          { en: 'belong', ar: 'ينتمي' }, { en: 'cost', ar: 'يكلّف' }, { en: 'weigh', ar: 'يزن' }
        ]},
        { t: 'card', tag: 'I love you', ar: 'صح ✓ — حالة قلبية، بسيط دائماً. ❌ I am loving you غلط.' },
        { t: 'card', tag: 'I hate bananas', ar: 'صح ✓ — حالة. ❌ I am hating bananas غلط.' },
        { t: 'card', tag: 'She needs help', ar: 'صح ✓ — حاجة مستمرة كحالة. ❌ She is needing غلط.' }
      ],
      quiz: [
        { s: 'She ___ a new phone.', a: 'wants', pool: ['wants', 'is wanting', 'want to', 'wanting'], why: 'want فعل حالة → بسيط بدون ING' },
        { s: 'I ___ what you mean.', a: 'understand', pool: ['understand', 'am understanding', 'understood', 'understanding'], why: 'understand فعل حالة → بسيط' },
        { s: 'This bag ___ a lot of money.', a: 'costs', pool: ['costs', 'is costing', 'cost to', 'costing'], why: 'cost فعل حالة → بسيط + s مع مفرد' },
        { s: 'We ___ the teacher.', a: 'believe', pool: ['believe', 'are believing', 'believing', 'believe to'], why: 'believe فعل حالة → بسيط' },
        { s: 'He ___ very tired today.', a: 'seems', pool: ['seems', 'is seeming', 'seeming', 'seem'], why: 'seem فعل حالة → بسيط' }
      ]
    },
    {
      id: 'c4s2', title: 'الأفعال المزدوجة: نفس الفعل معنيين',
      blocks: [
        { t: 'p', ar: 'أخطر جزء بالامتحان: في أفعال ليها وجهين. إذا معناها حالة → بدون ING. إذا معناها حركة → بتاخد ING. اسأل نفسك: بتحصل حركة ولا مجرد حالة؟' },
        { t: 'compare', title: 'HAVE — امتلاك ولا نشاط؟', rows: [
          { en: 'I have a car.', ar: 'امتلاك = حالة → بسيط ✓ (❌ I am having a car)' },
          { en: 'I am having lunch.', ar: 'ياكل = حركة → ING ✓' },
          { en: 'I am having a shower.', ar: 'بيستحمى = حركة → ING ✓' },
          { en: 'We are having a great time.', ar: 'منستمتع = حركة → ING ✓' }
        ]},
        { t: 'compare', title: 'THINK — يعتقد ولا يفكر؟', rows: [
          { en: 'I think it is great.', ar: 'رأي/اعتقاد = حالة → بسيط ✓' },
          { en: 'I am thinking, so be calm.', ar: 'يفكّر الآن = حركة بالراس → ING ✓' }
        ]},
        { t: 'compare', title: 'LOOK — يبدو ولا ينظر؟', rows: [
          { en: 'You look sad.', ar: 'تبدو = حالة (مثل seem) → بسيط ✓' },
          { en: 'He is looking at me.', ar: 'ينظر = حركة بالعين → ING ✓' }
        ]},
        { t: 'compare', title: 'الحواس — taste / smell / feel', rows: [
          { en: 'The soup tastes good.', ar: 'طعمه = حالة → بسيط ✓' },
          { en: 'I am tasting the soup.', ar: 'يتذوّق الآن = حركة → ING ✓' },
          { en: 'The flower smells nice.', ar: 'ريحته = حالة → بسيط ✓' },
          { en: 'She is smelling the flower.', ar: 'تشم الآن = حركة → ING ✓' }
        ]},
        { t: 'note', ar: 'طريقة الحل السحرية: جرّب تحكي بالعربي "عم بيعمل" قبل الفعل. إذا الجملة ضلّت منطقية (عم بياكل، عم بينظر) → حركة وخذ ING. إذا الجملة انكسرت (عم بيمتلك؟ عم بيحب؟) → حالة والبسيط.' }
      ],
      quiz: [
        { s: 'Look! She ___ the baby.', a: 'is having', pool: ['is having', 'has', 'have', 'having'], why: 'ترعى الطفل = نشاط → ING. هون have مش امتلاك' },
        { s: 'He ___ two houses in the city.', a: 'owns', pool: ['owns', 'is owning', 'owning', 'own'], why: 'امتلاك = حالة → بسيط' },
        { s: 'You ___ like your father.', a: 'look', pool: ['look', 'are looking', 'looking', 'looks'], why: 'تبدو/تشبه = حالة → بسيط' },
        { s: 'Why are you ___ at me like that?', a: 'looking', pool: ['looking', 'look', 'looks', 'looked'], why: 'ينظر = حركة → ING' },
        { s: 'I ___ that this plan will work.', a: 'think', pool: ['think', 'am thinking', 'thinking', 'thinks'], why: 'رأي = حالة → بسيط' },
        { s: 'Be quiet! I ___ of a solution.', a: 'am thinking', pool: ['am thinking', 'think', 'thinks', 'thought'], why: 'يفكّر الآن = حركة → ING' }
      ]
    },
    {
      id: 'c4s3', title: 'ركن التعابير: قصة الموظف اللي فقد أعصابه',
      blocks: [
        { t: 'p', ar: 'وحدة What is in the news? فيها قصة Steven Slater — مضيف طيران فقد أعصابه بشكل مشهور. من القصة طلع معانا عائلة كاملة من تعابير الأعصاب، وكلها بتحفظها كسلسلة واحدة.' },
        { t: 'group', title: 'عائلة "فقدان الأعصاب" (كلهم نفس المعنى)', items: [
          { en: 'lose my cool', ar: 'فقدت أعصابي' },
          { en: 'lose my temper', ar: 'فقدت أعصابي' },
          { en: 'fly off the handle', ar: 'فقدت أعصابي (تعبير اصطلاحي)' },
          { en: 'blow up', ar: 'انفجرت غضباً' },
          { en: 'I almost lost my temper', ar: 'كدت أفقد أعصابي' },
          { en: 'I kept my temper', ar: 'حافظت على أعصابي (العكس تماماً)' },
          { en: 'be quiet', ar: 'اسكت / اهدأ' }
        ]},
        { t: 'group', title: 'عائلة "الاستفزاز والتحمّل"', items: [
          { en: "Don't provoke me", ar: 'لا تستفزني' },
          { en: "Don't push my buttons", ar: 'لا تستفزني (تعبير اصطلاحي)' },
          { en: 'He drives me crazy', ar: 'يجنّني' },
          { en: "I can't take any more", ar: 'مش قادر أتحمّل أكثر' },
          { en: 'Enough is enough', ar: 'كفاية يعني كفاية' }
        ]},
        { t: 'group', title: 'عائلة "التهدئة" — العكس تماماً', items: [
          { en: 'hold your temper', ar: 'حافظ على أعصابك' },
          { en: 'control my temper', ar: 'أسيطر على أعصابي' },
          { en: 'calm down', ar: 'اهدأ' },
          { en: 'chill down', ar: 'اهدأ/برد أعصابك' }
        ]},
        { t: 'group', title: 'تعابير منوّعة من الدفتر', items: [
          { en: 'I feel at home', ar: 'أحس حالي كأني ببيتي' },
          { en: 'burst your bubble', ar: 'يعكّر مزاجك / يخيّب حماسك' },
          { en: 'dearly love', ar: 'يحب بكل حب' },
          { en: 'Is everything well on your end?', ar: 'هل كل شيء تمام من طرفك؟' }
        ]},
        { t: 'note', ar: 'طريقة حفظ العائلات: لا تحفظ التعبير لحاله. احفظ **المشهد**: موظف غضبان → lose my cool → صاح يحكي provoke → الناس حكتلوه calm down. قصة واحدة = عشر تعابير.' }
      ],
      quiz: [
        { s: 'When they broke his phone, he ___ and started shouting.', a: 'lost his cool', pool: ['lost his cool', 'felt at home', 'held his temper', 'calmed down'], why: 'فقد أعصابه = lose my cool' },
        { s: '"___!" she said, "or I will call the manager."', a: "Don't provoke me", pool: ["Don't provoke me", 'Blow up', 'Burst your bubble', 'Feel at home'], why: 'لا تستفزني = don\'t provoke me' },
        { s: 'The hotel was so comfortable — we really ___.', a: 'felt at home', pool: ['felt at home', 'drove crazy', 'blew up', 'pushed buttons'], why: 'حسّينا كأننا ببيتنا = feel at home' },
        { s: 'I ___, I need a break right now.', a: "can't take any more", pool: ["can't take any more", 'hold my temper', 'dearly love', 'burst my bubble'], why: 'مش قادر أتحمّل = can\'t take any more' }
      ]
    }
    ,
    {
      id: 'c4s4', title: 'عائلة الغضب الكاملة + جمل المعلم',
      blocks: [
        { t: 'group', title: 'تعابير جديدة من عائلة الأعصاب', items: [
          { en: 'a short fuse', ar: 'فتيل قصير = بيعصب بسرعة' },
          { en: 'a long fuse', ar: 'فتيل طويل = صبور، صعب يعصب' },
          { en: 'get under my skin', ar: 'يضايقني ويستفزني بعمق' },
          { en: 'pet peeve', ar: 'الشي اللي بيستفزك أكثر من غيره' },
          { en: 'bubbling with rage', ar: 'بيغلي من الغضب (جوّاته)' },
          { en: 'blow my mind', ar: 'يفجّر ذهني / يبهرني تماماً' },
          { en: 'easy-going', ar: 'سهل المعشر، مرتاح الأعصاب' }
        ]},
        { t: 'note', ar: 'ملاحظة القواعد: happy صفة، وبتوصف الاسم. لما توصف **الفعل** بتصير حال: happily. القاعدة: الصفة + ly، والـ y بتقلب i. he is happy لكن he sang happily.' },
        { t: 'group', title: 'جمل المعلم مع الشرح', items: [
          { en: 'They lived happily ever after.', ar: 'عاشوا بسعادة للأبد — happily حال بتوصف الفعل lived' },
          { en: 'He sang happily.', ar: 'غنّى بسعادة — نفس القاعدة: happy → happily' },
          { en: 'I hate to burst your bubble, but the exam is tomorrow, not next week.', ar: 'آسف أخيّب حماسك، بس الامتحان بكرة مش الأسبوع الجاي — burst your bubble = تخيّب ظنه الحلو' },
          { en: 'He looked calm on the outside, but he was bubbling with rage on the inside.', ar: 'طلع هادي من برّا، بس كان بيغلي غضب من جوّا — التقابل بين outside و inside هو سر الجملة' },
          { en: 'I consider myself pretty easy-going with a long fuse, so not much gets under my skin. However, people who interrupt others while speaking really push my buttons — that is definitely my biggest pet peeve.', ar: 'أنا سهل المعشر وفتيلي طويل، فقليل اللي بيستفزني. بس اللي بيقاطعوا الناس وهي بتحكي بيوقعوا عصبيتي — هاي أكثر حاجة بتستفزني' },
          { en: 'Something that truly blew my mind in my field of study is how tiny details can completely alter the final outcome. It really burst my bubble about how simple I thought the subject was at first.', ar: 'اللي فجّر ذهني بتخصصي إنه تفاصيل صغيرة بتغيّر النتيجة كلياً. وهاد كسّر صورتي عن إنه الموضوع سهل' }
        ]},
        { t: 'note', ar: 'طريقة الحفظ: خد جملة المعلم الكاملة واحفظها زي ما هي. التعبير المحفوظ جوّا جملة بيثبت أضعاف التعبير المحفوظ لحاله.' }
      ],
      quiz: [
        { s: 'He has ___, so he gets angry very fast.', a: 'a short fuse', pool: ['a short fuse', 'a long fuse', 'a pet peeve', 'an easy-going'], why: 'فتيل قصير = بيعصب بسرعة' },
        { s: 'Slow internet really ___. (بيستفزني بعمق)', a: 'gets under my skin', pool: ['gets under my skin', 'blows my mind', 'bursts my bubble', 'holds my temper'], why: 'get under my skin = يستفز بعمق' },
        { s: 'My biggest ___ is people talking loudly on the phone.', a: 'pet peeve', pool: ['pet peeve', 'long fuse', 'rage', 'handle'], why: 'pet peeve = أكثر شي بيستفزك' },
        { s: 'She looked calm, but she was ___ with rage inside.', a: 'bubbling', pool: ['bubbling', 'blowing', 'bursting', 'flying'], why: 'bubbling with rage = تغلي غضب' },
        { s: 'They lived happily ever ___.', a: 'after', pool: ['after', 'later', 'more', 'long'], why: 'تعبير ثابت: happily ever after' },
        { s: 'He sang ___. (بسعادة)', a: 'happily', pool: ['happily', 'happy', 'happyness', 'happier'], why: 'حال بتوصف الفعل: happy → happily' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH4.quiz = window.ER_CH4.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
