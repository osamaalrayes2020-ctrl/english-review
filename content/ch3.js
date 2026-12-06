// Chapter 3 — Articles: a / an / the / no article (شرح سحري)
window.ER_CH3 = {
  id: 'ch3',
  num: 'III',
  title: 'A · AN · THE · Ø',
  ar: 'الأدوات: a و an و the وبدون أداة',
  sub: 'قاعدة الصوت السحرية — راح تحل أي سؤال',
  pool: ['a', 'an', 'the', 'Ø'],
  intro: 'أغلب الطلاب بحفظوا "an قبل حرف متحرك" وبعدها بيغلطوا بكل سؤال فيه hour أو university. السر: القاعدة على الصوت، مش على الحرف. اسمع أول صوت بالكلمة، وانسَ أول حرف.',
  sections: [
    {
      id: 'c3s1', title: 'القاعدة السحرية: اسمع ولا تقرأ',
      blocks: [
        { t: 'p', ar: 'انطق الكلمة بصوتك. إذا أول صوت متحرك (a e i o u بالصوت) خذ an. إذا أول صوت ساكن خذ a. الحرف المكتوب ما بيهم، الصوت هو اللي بيحكم.' },
        { t: 'compare', title: 'مصيدة الصوت "يو" — حرفها متحرك وصوتها ساكن', rows: [
          { en: 'a university', ar: 'بتنطق "يونيفيرستي" — أول صوت Y ساكن → a' },
          { en: 'a European', ar: 'بتنطق "يوروبيان" — نفس الصوت → a' },
          { en: 'a useful thing', ar: '"يوسفل" → a' },
          { en: 'a unique way', ar: '"يونيك" → a' },
          { en: 'a one-year-old child', ar: '"وان" — أول صوت W ساكن → a' },
          { en: 'a once-in-a-lifetime chance', ar: '"وانس" → a' }
        ]},
        { t: 'compare', title: 'مصيدة الـ h الساكتة — حرفها ساكن وصوتها متحرك', rows: [
          { en: 'an hour', ar: 'الـ h ساكتة، بتنطق "أور" → an' },
          { en: 'an honest man', ar: '"أونست" → an' },
          { en: 'an honor', ar: '"أونر" → an' },
          { en: 'an heir', ar: '"إير" → an' }
        ]},
        { t: 'note', ar: 'اختبر نفسك: historical فيها h منطوقة "هيستوريكال" → a historical event. هي الوحيدة اللي الـ h فيها بتنطق من عائلة المصايد.' },
        { t: 'compare', title: 'مصيدة الاختصارات — احكم على صوت أول حرف منطوق', rows: [
          { en: 'an MBA', ar: '"إم بي إيه" — صوت M "إم" متحرك → an' },
          { en: 'an FBI agent', ar: '"إف بي آي" → an' },
          { en: 'an MP', ar: '"إم بي" → an' },
          { en: 'an X-ray', ar: '"إكس راي" → an' },
          { en: 'an NGO', ar: '"إن جي أو" — صوت N "إن" متحرك → an' },
          { en: 'a PhD', ar: '"بي إتش دي" — صوت B "بي" ساكن → a' },
          { en: 'a URL', ar: 'بالنطق الشائع "يو أر إل" — صوت يو ساكن → a' },
          { en: 'a NASA scientist', ar: 'NASA بتنطق كلمة واحدة "ناسا" — صوت N ساكن → a' }
        ]},
        { t: 'note', ar: 'قاعدة الاختصارات بجملة: **اقرأ الاختصار بصوتك حرف حرف**. إذا أول حرف منطوق صوته متحرك (F إف، M إم، N إن، X إكس، S إس، H إيتش، L إل، R آر) خذ an. ولو الاختصار بينطق ككلمة (NASA ناسا) احكم على صوت الكلمة.' },
        { t: 'group', title: 'استخدامات a الأربعة (من A2 لـ C1)', items: [
          { en: 'a = one', ar: 'واحد: I have a car — سيارة واحدة' },
          { en: 'a = per', ar: 'لكل: twice a week — مرتين بالأسبوع' },
          { en: 'a = classification', ar: 'تصنيف: She is a teacher — من فئة المعلمين' },
          { en: 'a = generalization', ar: 'تعميم: A dog needs exercise — الكلاب بشكل عام' }
        ]},
        { t: 'note', ar: 'الأرقام نفس القاعدة: an 18-year-old (إيتين صوتها إي) لكن a 7-year-old (سيفن صوتها س).' }
      ]
    },
    {
      id: 'c3s1b', title: 'استخدامات a/an المتقدمة (من لوح المعلمة)',
      blocks: [
        { t: 'group', title: 'not a single = ولا واحد', items: [
          { en: 'Not a single person complained.', ar: 'ولا شخص اشتكى = not even one' },
          { en: "There isn't a single reason to justify his behavior.", ar: 'ولا سبب واحد يبرّر تصرفه' },
          { en: 'Not a single student failed the exam.', ar: 'ولا طالب رسب' },
          { en: "He didn't make a single mistake.", ar: 'ولا غلطة واحدة عمل' }
        ]},
        { t: 'group', title: 'a/an + صفات الشخصية (وصف الناس)', items: [
          { en: 'He is a very ambitious person.', ar: 'شخص طموح جداً' },
          { en: 'She is a responsible employee.', ar: 'موظفة مسؤولة' },
          { en: 'He is an independent thinker.', ar: 'مفكر مستقل' }
        ]},
        { t: 'compare', title: 'الأسماء المجرّدة: عام ولا محدد؟', rows: [
          { en: 'Experience is important.', ar: 'الخبرة بشكل عام → بدون أداة' },
          { en: 'It was a valuable experience.', ar: 'تجربة واحدة محددة → a' },
          { en: 'Beauty is subjective.', ar: 'الجمال كمفهوم → بدون أداة' },
          { en: 'She has a natural beauty.', ar: 'جمال محدد موصوف → a' }
        ]},
        { t: 'note', ar: 'القاعدة: الاسم المجرّد (experience, beauty, life) لما نحكي عنه **كمفهوم عام** بدون أداة. لما نوصف **حالة واحدة منه** ياخد a/an.' },
        { t: 'group', title: 'تعابير اصطلاحية فيها a (احفظها قطعة واحدة)', items: [
          { en: 'have a good time', ar: 'يقضي وقت حلو' },
          { en: 'take a break', ar: 'ياخد استراحة' },
          { en: 'make a difference', ar: 'يحدث فرق' },
          { en: 'give it a try', ar: 'جرّبها / اعطها محاولة' }
        ]},
        { t: 'group', title: 'تعابير الكمية + a (مع أسماء ما بتنعد)', items: [
          { en: 'a piece of advice / information', ar: 'نصيحة / معلومة (قطعة من)' },
          { en: 'a loaf of bread', ar: 'رغيف خبز' },
          { en: 'a glass of water', ar: 'كاسة مي' },
          { en: 'a bit of luck', ar: 'شوية حظ' },
          { en: 'a great deal of money', ar: 'مبلغ كبير من المصاري' }
        ]}
      ],
      quiz: [
        { s: '___ student passed the test. (ولا واحد)', a: 'Not a single', pool: ['Not a single', 'Not one of', 'No a', 'Not any single'], why: 'not a single = ولا واحد، تعبير ثابت' },
        { s: 'She is ___ ambitious person.', a: 'a very', pool: ['a very', 'an very', 'very', 'the very'], why: 'a + very (صوت V ساكن) + صفة + اسم' },
        { s: '___ is important for any job.', a: 'Experience', pool: ['Experience', 'An experience', 'The experience', 'A experience'], why: 'مفهوم عام → بدون أداة' },
        { s: "Let's ___ and continue later.", a: 'take a break', pool: ['take a break', 'take break', 'make a break', 'do a break'], why: 'تعبير ثابت: take a break' },
        { s: 'Can I give you ___?', a: 'a piece of advice', pool: ['a piece of advice', 'an advice', 'advices', 'a advice'], why: 'advice ما بينعد → a piece of advice' }
      ]
    },
    {
      id: 'c3s2', title: 'متى نستخدم the؟',
      blocks: [
        { t: 'p', ar: 'the تعني: إحنا الاثنين عارفانين عن أي واحد منحكي. أول مرة تذكر الشيء خذ a، وثاني مرة خذ the لأنه صار معروف بيناتنا.' },
        { t: 'compare', title: 'أول مرة a — ثاني مرة the', rows: [
          { en: 'I saw a dog. The dog was black.', ar: 'أول ذكر: كلب أي. ثاني ذكر: الكلب اللي شفناه = the' }
        ]},
        { t: 'group', title: 'the مع الأشياء الفريدة (في منها واحدة بس):', items: [
          { en: 'the sun', ar: 'الشمس' }, { en: 'the moon', ar: 'القمر' },
          { en: 'the internet', ar: '' }, { en: 'the world', ar: 'العالم' }
        ]},
        { t: 'group', title: 'the مع المحدد والمعروف:', items: [
          { en: 'the best', ar: 'مع الصفات الأعلى (الأفضل، الأكبر)' },
          { en: 'the first / the second', ar: 'الأرقام الترتيبية' },
          { en: 'the book on the table', ar: 'كتاب محدد: اللي عالطاولة' }
        ]}
      ]
    },
    {
      id: 'c3s3', title: 'متى بدون أداة؟ (Ø)',
      blocks: [
        { t: 'p', ar: 'لما تحكي عن شيء بشكل عام، مش عن واحد محدد: ما في أداة. تذكّر: عام = بدون.' },
        { t: 'group', title: 'العام بدون أداة:', items: [
          { en: 'Dogs are friendly.', ar: 'الكلاب عمومًا (جمع عام)' },
          { en: 'Water is important.', ar: 'الماء عمومًا (غير معدود)' },
          { en: 'I have lunch at 2.', ar: 'الوجبات' },
          { en: 'She speaks English.', ar: 'اللغات' },
          { en: 'We play football.', ar: 'الرياضات' },
          { en: 'He lives in Gaza.', ar: 'الدول والمدن' }
        ]},
        { t: 'note', ar: 'قارن: in school (طالب، المدرسة كوظيفة) بدون أداة — في the school (المبنى نفسه) في the.' }
      ]
    },
    {
      id: 'c3s4', title: 'الخلاصة في نظرة واحدة',
      blocks: [
        { t: 'map', title: 'خريطة الأدوات', groups: [
          { label: 'AN', q: 'أول صوت متحرك؟ (اسمع ولا تقرأ)', items: ['hour', 'honest', 'MBA', 'X-ray', '18', 'unusual'] },
          { label: 'A', q: 'أول صوت ساكن؟ (حتى لو الحرف متحرك)', items: ['university', 'European', 'useful', 'once', 'PhD'] },
          { label: 'THE', q: 'محدد ومعروف للطرفين؟', items: ['the sun', 'the best', 'the book we bought'] },
          { label: 'Ø بدون', q: 'حكي عام؟', items: ['dogs', 'water', 'lunch', 'English', 'football'] }
        ]},
        { t: 'note', ar: '💡 لما يجيك سؤال: انطق الكلمة اللي بعد الفراغ أول شي. أول صوت بس هو اللي بيحسم a ولا an. بعدها اسأل: محدد؟ the. عام؟ بدون.' }
      ],
      quiz: [
        { s: 'She is ___ honest person who always tells the truth.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'honest الـ h ساكتة، أول صوت "أو" متحرك → an' },
        { s: 'He wants to become ___ university professor.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'university بتنطق "يو" — صوت ساكن → a' },
        { s: 'It took us ___ hour and a half to finish the assignment.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'hour = "أور" — h ساكتة → an' },
        { s: 'She gave me ___ useful piece of advice.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'useful = "يوسفل" → a' },
        { s: 'He is ___ European researcher working on climate change.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'European = "يوروبيان" → a' },
        { s: 'This is ___ once-in-a-lifetime opportunity.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'once = "وانس" — صوت W ساكن → a' },
        { s: 'She has ___ MBA degree from a prestigious university.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'MBA بتنطق "إم" — صوت متحرك → an' },
        { s: 'He made ___ unusual decision without consulting anyone.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'unusual أول صوت "آ" متحرك → an' },
        { s: 'It was ___ honor to meet such an influential scientist.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'honor = "أونر" — h ساكتة → an' },
        { s: 'My brother works as ___ FBI agent.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'FBI = "إف" → an' },
        { s: 'She is ___ one-year-old child.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'one = "وان" — صوت W ساكن → a' },
        { s: 'He has ___ excellent understanding of human behavior.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'excellent أول صوت "إي" → an' },
        { s: 'This is ___ historical event that changed the country forever.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'historical الـ h منطوقة "هيستوريكال" → a' },
        { s: 'She hopes to become ___ MP in the next election.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'MP = "إم بي" → an' },
        { s: 'He is ___ heir to a large family fortune.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'heir = "إير" — h ساكتة → an' },
        { s: 'My uncle works for ___ NGO in the city.', a: 'an', pool: ['an', 'a', 'the', 'Ø'], why: 'NGO تنطق "إن جي أو" — صوت N "إن" متحرك → an' },
        { s: '___ NASA scientist visited our school.', a: 'A', pool: ['A', 'An', 'The', 'Ø'], why: 'NASA بتنطق كلمة "ناسا" — صوت N ساكن → A' },
        { s: 'We need ___ X-ray before making a final diagnosis.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'X-ray = "إكس" → an' },
        { s: 'She speaks with ___ unusual accent.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'unusual = "آ" → an' },
        { s: 'He is ___ highly respected university lecturer.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'الكلمة اللي بعد الفراغ highly — صوت H ساكن → a (مش university!)' },
        { s: 'The company hired ___ 18-year-old designer.', a: 'an', pool: ['a', 'an', 'the', 'Ø'], why: 'eighteen = "إيتين" → an' },
        { s: 'She has ___ PhD in applied linguistics.', a: 'a', pool: ['a', 'an', 'the', 'Ø'], why: 'PhD = "بي" — صوت ساكن → a' }
      ]
    },
    {
      id: 'c3s5', title: 'بونص: صحح الخطأ',
      blocks: [
        { t: 'p', ar: 'خمس جمل. بعضها فيها خطأ وبعضها صحيحة 100% — المصيدة إنك تلاقي الصح وتثبت عليه.' }
      ],
      quiz: [
        { s: 'He is an university student.', a: 'a university', pool: ['a university', 'an university', 'صحيحة كما هي'], why: 'university = "يو" → a. الجملة غلط' },
        { s: 'She waited for a hour outside.', a: 'an hour', pool: ['a hour', 'an hour', 'صحيحة كما هي'], why: 'hour الـ h ساكتة → an. الجملة غلط' },
        { s: 'He is an honest and hardworking man.', a: 'صحيحة كما هي', pool: ['a honest', 'an honest', 'صحيحة كما هي'], why: 'honest h ساكتة → an ✓ الجملة أصلاً صحيحة!' },
        { s: 'I need an European dictionary.', a: 'a European', pool: ['a European', 'an European', 'صحيحة كما هي'], why: 'European = "يوروبيان" → a. الجملة غلط' },
        { s: 'She has a unique way of solving problems.', a: 'صحيحة كما هي', pool: ['a unique', 'an unique', 'صحيحة كما هي'], why: 'unique = "يونيك" → a ✓ الجملة أصلاً صحيحة!' }
      ,
        { s: 'She is ___ MP in the parliament.', a: 'an', pool: ['an', 'a', 'the', 'no article'], why: 'MP صوتها إم-بي، تبدأ بصوت متحرك → an' },
        { s: 'He made ___ unusual decision.', a: 'an', pool: ['an', 'a', 'the', 'no article'], why: 'unusual صوتها أن- → an' },
        { s: '___ honesty is the best policy.', a: 'no article', pool: ['no article', 'An', 'The', 'A'], why: 'اسم مجرد بمعنى عام → بدون أداة' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH3.quiz = window.ER_CH3.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
