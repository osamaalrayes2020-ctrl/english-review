// Chapter 8 — Phrasal verbs (العمود الفقري)
window.ER_CH8 = {
  id: 'ch8',
  num: 'VIII',
  title: 'PHRASAL VERBS',
  ar: 'الأفعال المركّبة — العمود الفقري',
  sub: 'طريقة العائلات: احفظ الجسيم مرة وافهم 30 فعل',
  pool: null,
  intro: 'الأفعال المركّبة كثيرة والحفظ الفردي بيفشل. الطريقة السحرية: الجسيم (up, down, off, on, out, back) له **صورة ثابتة** بالراس. افهم الصورة، وبتفهم أي فعل جديد حتى لو أول مرة تشوفه.',
  sections: [
    {
      id: 'c8s1', title: 'شو هو الفعل المركّب أصلاً؟',
      blocks: [
        { t: 'p', ar: 'الفعل المركّب = **verb + preposition** بيعطوا معنى جديد تماماً. put على حالها = يضع، بس put on = يلبس و put off = يؤجّل. الجسيم هو اللي بيقلب المعنى، عشان هيك منحفظ الجسيم مش الفعل.' },
        { t: 'map', title: 'صور الجسيمات الستة — الأساس كله', groups: [
          { label: 'UP', q: 'صورة: اكتمال أو رفع للأعلى', items: ['cheer up = يرفع معنويات', 'stay up = يسهر (فوق النوم)', 'bring up = يربّي (يرفع طفل)', 'set up = يؤسس (يرفع بناء)'] },
          { label: 'DOWN', q: 'صورة: نزول أو تهدئة', items: ['slow down = يبطئ', 'calm down = يهدأ', 'step down = يتنحّى', 'let down = يخذل (ينزّل توقعاتك)'] },
          { label: 'OFF', q: 'صورة: انفصال أو إيقاف', items: ['call off = يلغي', 'cut off = يقطع', 'put off = يؤجّل (يبعد عنك)', 'turn off = يطفئ'] },
          { label: 'ON', q: 'صورة: لبس أو استمرار', items: ['put on = يلبس', 'take on = يقبل مسؤولية (يلبسها)', 'carry on = يكمل', 'try on = يجرّب (لبس)'] },
          { label: 'OUT', q: 'صورة: نفاد أو ظهور', items: ['run out of = ينفذ', 'point out = يلفت الانتباه', 'work out = يتمرّن/ينجح', 'fall out = يتشاجر'] },
          { label: 'BACK', q: 'صورة: رجوع', items: ['pay back = يسدّد', 'get back to = يعاود الاتصال', 'hold back = يكبح نفسه', 'back up = يساند'] }
        ]}
      ],
      quiz: [
        { s: 'The meeting was ___ because of the storm.', a: 'called off', pool: ['called off', 'put on', 'brought up', 'run out of'], why: 'إلغاء = call off (صورة OFF انفصال)' },
        { s: 'We ___ water, so we stopped walking.', a: 'ran out of', pool: ['ran out of', 'put off', 'looked into', 'got across'], why: 'نفدت المية = run out of' },
        { s: 'Please ___ your homework before Friday.', a: 'hand in', pool: ['hand in', 'fill out of', 'call off', 'take over'], why: 'يسلّم الواجب = hand in' },
        { s: 'She ___ her children alone.', a: 'brought up', pool: ['brought up', 'set up', 'put off', 'cut off'], why: 'ربّت = bring up' },
        { s: 'Don\'t worry, I will ___ the money next week.', a: 'pay back', pool: ['pay back', 'hold back', 'back up', 'get back'], why: 'أسدّد = pay back' }
      ]
    },
    {
      id: 'c8s2', title: 'قائمة العمود الفقري كاملة',
      blocks: [
        { t: 'p', ar: 'هاي قائمة المعلم — كل فعل عليه سؤال محتمل. اقرأ كل مجموعة كقصة، واضغط على أي فعل لسماعه.' },
        { t: 'group', title: 'عائلة UP', items: [
          { en: 'cheer up', ar: 'يرفع المعنويات' }, { en: 'stay up', ar: 'يسهر' },
          { en: 'bring up', ar: 'يربّي (الأولاد)' }, { en: 'set up', ar: 'يؤسس / يبني' },
          { en: 'make up', ar: 'يختلق قصة / يتصالح' }, { en: 'make up with', ar: 'يتصالح مع' },
          { en: 'open up', ar: 'ينفتح / يفتح قلبه' }, { en: 'take up', ar: 'يبدأ نشاط جديد' },
          { en: 'back up', ar: 'يساند' }
        ]},
        { t: 'group', title: 'عائلة DOWN', items: [
          { en: 'slow down', ar: 'يبطئ' }, { en: 'step down', ar: 'يتنحّى عن منصب' },
          { en: 'let down', ar: 'يخذل' }, { en: 'calm down', ar: 'يهدأ' }
        ]},
        { t: 'group', title: 'عائلة OFF', items: [
          { en: 'call off', ar: 'يلغي' }, { en: 'put off', ar: 'يؤجّل' }, { en: 'cut off', ar: 'يقطع' }
        ]},
        { t: 'group', title: 'عائلة ON', items: [
          { en: 'put on', ar: 'يلبس' }, { en: 'take on', ar: 'يقبل مسؤولية' },
          { en: 'carry out', ar: 'ينفّذ' }, { en: 'get along with', ar: 'ينسجم مع' }
        ]},
        { t: 'group', title: 'عائلة OUT', items: [
          { en: 'run out of', ar: 'ينفذ منه' }, { en: 'point out', ar: 'يلفت الانتباه' },
          { en: 'work out', ar: 'يتمرّن / ينجح' }, { en: 'fall out with', ar: 'يتشاجر مع' }
        ]},
        { t: 'group', title: 'عائلة BACK + الباقي', items: [
          { en: 'pay back', ar: 'يسدّد المال' }, { en: 'get back to', ar: 'يعاود الاتصال بـ' },
          { en: 'hold back', ar: 'يكبح نفسه' }, { en: 'deal with', ar: 'يتعامل مع' },
          { en: 'look into', ar: 'يتحقّق من' }, { en: 'talk over', ar: 'يناقش' },
          { en: 'get across', ar: 'يوصّل فكرة' }, { en: 'talk into', ar: 'يُقنع' },
          { en: 'take over', ar: 'يتسلّم الإدارة' }, { en: 'hand in', ar: 'يسلّم الواجب' },
          { en: 'fill in', ar: 'يعبّي النموذج' }, { en: 'look up to', ar: 'يحترم ويُعجب بـ' },
          { en: 'put up with', ar: 'يتحمّل' }, { en: 'turn against', ar: 'ينقلب على' },
          { en: 'break up', ar: 'ينفصل' }
        ]},
        { t: 'note', ar: 'طريقة المذاكرة: غطّي المعنى العربي، اقرأ الفعل، وحاول تتخيّل **صورة الجسيم**. لو تخيّلت الصورة صح، المعنى بيطلع لحاله.' }
      ],
      quiz: [
        { s: 'The police will ___ the case.', a: 'look into', pool: ['look into', 'call off', 'run out of', 'step down'], why: 'يتحقّقون = look into' },
        { s: 'I can\'t ___ this noise any more!', a: 'put up with', pool: ['put up with', 'look up to', 'get across', 'fill in'], why: 'أتحمّل = put up with' },
        { s: 'He ___ smoking last year.', a: 'gave up', pool: ['gave up', 'put on', 'took over', 'held back'], why: 'أقلع عن = give up' },
        { s: 'They ___ after ten years together.', a: 'broke up', pool: ['broke up', 'made up', 'cheered up', 'set up'], why: 'انفصلوا = break up' },
        { s: 'She always ___ her little brother when he cries.', a: 'cheers up', pool: ['cheers up', 'slows down', 'cuts off', 'puts off'], why: 'ترفع معنوياته = cheer up' },
        { s: 'The manager will ___ the project next month.', a: 'take over', pool: ['take over', 'run out of', 'hold back', 'point out'], why: 'يتسلّم = take over' }
      ]
    }
    ,
    {
      id: 'c8s3', title: 'القصة السحرية: يوم واحد بحفظك 12 فعل',
      blocks: [
        { t: 'p', ar: 'أقوى طريقة للحفظ: **قصة واحدة بتربط الأفعال كلها**. اقرأ القصة، تخيّلها بعيونك، وبعدين احكيها لنفسك بصوت عالي. الدماغ بيحفظ القصص أسرع من القوائم بعشر مرات.' },
        { t: 'card', tag: 'قصة صباح أحمد', ar: 'أحمد **woke up** (صحي) متأخر، فـ **hurried up** (استعجل) و **put on** (لبس) تيابه بسرعة. بالطريق **ran into** (صادف) صاحبه و **picked him up** (أخذه بالسيارة). بالشغل **found out** (اكتشف) إنه الاجتماع **put off** (اتأجل)، فقرر **catch up on** (يلحق) شغله. بالليل **gave up** (استسلم لـ/أقلع عن) السهر، **turned off** (طفّى) التلفزيون، و **fell asleep** (نام) مبسوط لأنه **got over** (تجاوز) يوم طويل. وبكرة رح **look forward to** (يتشوق لـ) عطلة الأسبوع و **hang out** (يتسكع) مع أصحابه.' },
        { t: 'note', ar: 'طريقة الاستخدام: اليوم الأول اقرأ القصة 3 مرات. اليوم التاني غطّي الإنجليزي وحاول تحكيها من العربي. اليوم التالت احكيها لحدا. بعدها مستحيل تنساهم.' },
        { t: 'group', title: 'قصة ثانية: المشكلة والحل', items: [
          { en: 'My car broke down on the way.', ar: 'broke down = تعطّلت' },
          { en: 'I called my friend to help me out.', ar: 'help out = يساعد بموقف' },
          { en: 'We worked out the problem together.', ar: 'work out = حلّ / اكتشف الحل' },
          { en: 'I will never let you down.', ar: 'let down = يخيّب ظنك' }
        ]}
      ],
      quiz: [
        { s: 'The meeting was ___ until Friday. (اتأجل)', a: 'put off', pool: ['put off', 'put on', 'put out', 'put up'], why: 'put off = يأجّل (الـ off فيها إبعاد لوقت تاني)' },
        { s: 'I ___ my old friend in the market yesterday. (صادفت)', a: 'ran into', pool: ['ran into', 'ran out', 'ran over', 'ran away'], why: 'run into = يصادف بالصدفة' },
        { s: 'She ___ smoking last year. (أقلعت عن)', a: 'gave up', pool: ['gave up', 'gave in', 'gave out', 'gave back'], why: 'give up = يقلع عن عادة' },
        { s: 'I am really ___ the trip. (متشوق لها)', a: 'looking forward to', pool: ['looking forward to', 'looking after', 'looking up', 'looking out'], why: 'look forward to = يتشوّق، وبعدها ING' },
        { s: 'Can you ___ the music? It is too loud. (وطّي/اطفي)', a: 'turn down', pool: ['turn down', 'turn up', 'turn into', 'turn over'], why: 'turn down = يخفّض الصوت (down = نزول)' }
      ]
    }
    ,
    {
      id: 'c8s4', title: 'النوعان: حرفي x اصطلاحي + أفعال الوحدة 5 من الكتاب',
      blocks: [
        { t: 'p', ar: 'كتابك هو **New Headway Intermediate** (الطبعة الرابعة) — وهو منهج "المستوى الخامس" الفلسطيني. الوحدة الخامسة فيها مجموعة أفعال مركّبة مهمة. بس أولاً لازم تفرّق بين نوعين:' },
        { t: 'compare', title: 'النوع الأول: حرفي (المعنى واضح)', rows: [
          { en: 'Stand up and sit down.', ar: 'قف واقعد — المعنى حرفي من الكلمتين' },
          { en: 'Pick up the pen from the floor.', ar: 'ارفع القلم عن الأرض — حرفي' },
          { en: 'Turn off the TV.', ar: 'اطفي التلفزيون — حرفي تقريباً' }
        ]},
        { t: 'compare', title: 'النوع التاني: اصطلاحي (المعنى مختلف تماماً)', rows: [
          { en: 'I gave up smoking.', ar: 'أقلعت — ما في "أعطى" ولا "فوق" بالمعنى!' },
          { en: 'She looks after her grandmother.', ar: 'تعتني بجدتها — مش "تبصر بعد"!' },
          { en: 'I ran into an old friend.', ar: 'صادفت — مش "ركضت جوّا"!' }
        ]},
        { t: 'note', ar: 'القاعدة الذهبية: الحرفي بتحفظه بصورته، والاصطلاحي بتحفظه **بقصة أو جملة** — مستحيل تخمّنه من كلماته. هاد سبب إنه الطلاب بيخربطوا: بيعاملوا الكل كأنه حرفي.' },
        { t: 'group', title: 'أفعال الوحدة 5 من الكتاب (Headway)', items: [
          { en: 'bring up', ar: 'يربّي (الأهل بربّوا أولادهم)' },
          { en: 'take after', ar: 'يشبه أباه أو أمه بالشخصية' },
          { en: 'take off', ar: 'ينجح ويشتهر فجأة (وكمان: يقلع - طيارة / يشيل - تياب)' },
          { en: 'drop off', ar: 'يوصّل حدا وينزله' },
          { en: 'get over', ar: 'يتجاوز (مشكلة أو مرض)' },
          { en: 'get through', ar: 'يتحمّل ويعدّي فترة صعبة' },
          { en: 'fill out', ar: 'يعبّي (فورم أو استمارة)' },
          { en: 'try on', ar: 'يقيس (ملابس)' },
          { en: 'look up', ar: 'يبحث عن معلومة (قاموس/إنترنت)' },
          { en: 'look after', ar: 'يعتني بـ' },
          { en: 'go over', ar: 'يراجع بتمعّن' },
          { en: 'pick up', ar: 'يلتقط / ياخد حدا بالسيارة' },
          { en: 'die down', ar: 'يهدأ تدريجياً (عاصفة، ضحك، ضجة)' }
        ]},
        { t: 'group', title: 'تعابير الكتاب بنفس الوحدة', items: [
          { en: 'change my mind', ar: 'غيّرت رأيي' },
          { en: 'pay attention to', ar: 'ينتبه لـ' },
          { en: 'make sure', ar: 'يتأكد' },
          { en: 'keep an eye on', ar: 'يراقب / يخلي عينه على' },
          { en: 'do my bit', ar: 'أعمل واجبي / جزئي من المسؤولية' },
          { en: 'drive me crazy', ar: 'يجنّني' },
          { en: 'I have no idea', ar: 'ما عندي فكرة / ما بعرف' }
        ]}
      ],
      quiz: [
        { s: '"Give up" فعل...', a: 'اصطلاحي — معناه يستسلم/يقلع ومش واضح من كلماته', pool: ['اصطلاحي — معناه يستسلم/يقلع ومش واضح من كلماته', 'حرفي — يعطي شي لفوق', 'غلط لغوياً', 'حرفي — يتبرع'], why: 'المعنى مختلف تماماً عن الكلمتين = اصطلاحي' },
        { s: 'My grandparents helped ___ my younger sister. (يربّوا)', a: 'bring up', pool: ['bring up', 'take off', 'fill out', 'die down'], why: 'bring up = يربّي (من الوحدة 5)' },
        { s: 'Can you ___ this form, please? (تعبّي)', a: 'fill out', pool: ['fill out', 'try on', 'look up', 'drop off'], why: 'fill out = يعبّي استمارة' },
        { s: 'She ___ her mother — they are both so calm. (تشبهها)', a: 'takes after', pool: ['takes after', 'looks after', 'goes over', 'gets over'], why: 'take after = يشبه أحد الوالدين' },
        { s: 'The storm finally ___ at midnight. (هدأت)', a: 'died down', pool: ['died down', 'took off', 'got through', 'brought up'], why: 'die down = يهدأ تدريجياً' },
        { s: 'I ___ his number in my contacts but could not find it. (بحثت عنه)', a: 'looked up', pool: ['looked up', 'looked after', 'filled out', 'tried on'], why: 'look up = يبحث عن معلومة' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH8.quiz = window.ER_CH8.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
