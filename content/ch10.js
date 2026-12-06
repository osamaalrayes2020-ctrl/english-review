// Chapter 10 — Translation method (عربي → إنجليزي) + B1 test
window.ER_CH10 = {
  id: 'ch10',
  num: 'X',
  title: 'TRANSLATION',
  ar: 'منهج الترجمة الاحترافية من العربي للإنجليزي',
  sub: 'خمس خطوات بتحوّل أي جملة عربية لجملة إنجليزية مضبوطة',
  pool: null,
  intro: 'الترجمة الحرفية كلمة بكلمة هي سبب كل الأخطاء. المترجم المحترف ما بيترجم كلمات، بيترجم **فكرة** بعد ما يبني هيكل الجملة. هاي الطريقة بخمس خطوات، وبعدها تدريب على جمل المعلم نفسها.',
  sections: [
    {
      id: 'c10s1', title: 'الطريقة: خمس خطوات',
      blocks: [
        { t: 'p', ar: '**الخطوة 1 — افهم قبل ما تترجم**: اقرأ الجملة العربية وحدد: مين الفاعل؟ شو الفعل؟ بأي زمن؟ بدون هالتحديد بتترجم أعمى.' },
        { t: 'p', ar: '**الخطوة 2 — ابني الهيكل أولاً**: فاعل + فعل + مفعول (S + V + O). هيكل الإنجليزية عظم الجملة، وكل شيء تاني زينة عليه.' },
        { t: 'p', ar: '**الخطوة 3 — حط الزينة بترتيبها**: الصفات على سلّم OSACM قبل الاسم، والظروف آخر الجملة كيف - أين - متى. (ارجع لفصل Word Order)' },
        { t: 'p', ar: '**الخطوة 4 — انتبه للثوابت**: a/an/the، حروف الجر بعد الأفعال (interested **in**, listen **to**, explain **to**)، والمفرد/الجمع.' },
        { t: 'p', ar: '**الخطوة 5 — راجع بصوت عالي**: اقرأ الجملة الإنجليزية لحالها بدون العربي. لو في شيء بيكسر الأذن، هو غالباً غلط.' },
        { t: 'note', ar: 'القاعدة الذهبية: **العربي بيبلّش بالفكرة والإنجليزية بيبلّش بالفاعل**. اعكس الترتيب براسك قبل ما تكتب.' }
      ]
    },
    {
      id: 'c10s2', title: 'تطبيق: جمل المعلم الخمس مترجمة خطوة بخطوة',
      blocks: [
        { t: 'card', tag: 'الجملة 1', ar: 'الطالب الذكي يدرس اللغة الإنجليزية بعناية في المكتبة كل يوم. → هيكل: الطالب يدرس = The smart student studies. زينة: بعناية كيف، في المكتبة أين، كل يوم متى. كل يوم = عادة → مضارع بسيط + s.', ex: ['The smart student studies English carefully in the library every day'] },
        { t: 'card', tag: 'الجملة 2', ar: 'اشتريت كتابًا إنجليزيًا جميلًا لأخي الصغير أمس. → أمس = ماضي بسيط bought. كتاب جميل إنجليزي: رأي قبل الأصل → a beautiful English book. أخي الصغير = my little brother.', ex: ['I bought a beautiful English book for my little brother yesterday'] },
        { t: 'card', tag: 'الجملة 3', ar: 'أنا مهتم بتعلم اللغة الإنجليزية لأنني أريد الدراسة في الخارج. → مهتم بـ = interested **in** + V-ing. لأن = because. الدراسة في الخارج = study abroad.', ex: ['I am interested in learning English because I want to study abroad'] },
        { t: 'card', tag: 'الجملة 4', ar: 'هل يمكنك أن تخبرني أين يعيش ذلك الرجل الذي قابلته أمس؟ → سؤال غير مباشر: بعد where جملة عادية. الذي قابلته = (that) I met.', ex: ['Could you tell me where that man I met yesterday lives?'] },
        { t: 'card', tag: 'الجملة 5', ar: 'رغم أنني كنت متعبًا، أكملت واجبي ثم ذهبت إلى النوم. → رغم = Although. أكملت واجبي = finished my homework. ذهبت إلى النوم = went to sleep / bed.', ex: ['Although I was tired, I finished my homework and then went to sleep'] },
        { t: 'note', ar: 'جرّب: غطّي الترجمة الإنجليزية، اقرأ العربي، وطبّق الخطوات الخمس. بعدين كشف وقارن.' }
      ],
      quiz: [
        { s: 'ترجم: اشتريت هدية جميلة لأخي أمس.', a: 'I bought a beautiful gift for my brother yesterday.', pool: ['I bought a beautiful gift for my brother yesterday.', 'I bought yesterday a gift beautiful to my brother.', 'I buy a beautiful gift for my brother yesterday.', 'Yesterday I buying a beautiful gift to my brother.'], why: 'ماضي bought + a beautiful gift + for + yesterday بالآخر' },
        { s: 'ترجم: أنا مهتم بتعلم اللغة الإنجليزية.', a: 'I am interested in learning English.', pool: ['I am interested in learning English.', 'I am interesting in learn English.', 'I interested to learn English.', 'I am interested in learn English.'], why: 'interested in + V-ing' },
        { s: 'ترجم: رغم أنني كنت متعبًا، أكملت واجبي.', a: 'Although I was tired, I finished my homework.', pool: ['Although I was tired, I finished my homework.', 'Despite I was tired, I finished my homework.', 'Although I tired, I finished my homework.', 'I was tired although, I finished my homework.'], why: 'Although + جملة كاملة (فاعل + فعل)' }
      ]
    },
    {
      id: 'c10s2b', title: 'من الجملة للفقرة: طريقة الترجمة المتصلة',
      blocks: [
        { t: 'p', ar: 'المعلم عطى فقرة عربية وطلب ترجمتها كاملة، والصف وجدها صعبة لأنه حدا ما علّمهم كيف ينتقلوا من ترجمة الجملة لترجمة الفقرة. السر: **الفقرة مش جملة كبيرة، الفقرة جمل صغيرة مربوطة**. بترجم جملة جملة بنفس الخطوات الخمس، وبس بضيف خطوتين قبل وبعد.' },
        { t: 'p', ar: '**خطوة 0 — حدّد زمن الفقرة**: اقرأ الفقرة العربية كلها أولاً وحدد الزمن العام (فقرة الفضول كلها مضارع لأنها حقائق عامة). الزمن بيضل ثابت من أول جملة لآخر جملة، وهاد بيحميك من التخبط.' },
        { t: 'p', ar: '**الخطوة 6 — الربط**: الجمل العربي المربوطة بفواصل بالإنجليزية بتاخد روابط واضحة: because، and، but، when، even when، in the end. لا تترجم الفاصلة العربية فاصلة إنجليزية وخلاص — ابحث عن الرابط المنطقي.' },
        { t: 'p', ar: '**الخطوة 7 — المراجعة المتصلة**: اقرأ الترجمة الإنجليزية كاملة بدون العربي. الفقرة الناجحة بتقراها كأنها مكتوبة إنجليزي أصلاً: زمن ثابت، روابط واضحة، ترتيب صفات وظروف صحيح.' },
        { t: 'note', ar: 'ملخص المعادلة: فقرة = (جملة × الخطوات الخمس) + زمن واحد ثابت + روابط + قراءة أخيرة متصلة.' }
      ]
    },
    {
      id: 'c10s2c', title: 'مثال محلول: فقرة قوة الفضول (نص المعلم)',
      blocks: [
        { t: 'p', ar: 'هاي الفقرة العربية اللي المعلم عطاها، مترجمة فقرة فقرة مع شرح كل قرار.' },
        { t: 'card', tag: 'الجملة 1', ar: '«الفضول هو واحد من أقوى الصفات التي يمكن أن يمتلكها الطالب.» → الفاعل الفضول = Curiosity. واحد من أقوى = one of the most powerful (لاحظ the most للتفضيل). الصفات = qualities. التي يمكن أن يمتلكها = can have.', ex: ['Curiosity is one of the most powerful qualities a student can have.'] },
        { t: 'card', tag: 'الجملة 2', ar: '«عندما تكون فضولياً، أنت لا تقبل المعلومات فقط، بل تطرح الأسئلة، وتستكشف أفكاراً جديدة، وتحاول أن تفهم كيف تعمل الأشياء حقاً.» → عندما = When. لا تقبل فقط = do not just accept (لاحظ موقع just قبل accept). الأفعال التلاتة متوازية: ask, explore, try.', ex: ['When you are curious, you do not just accept information, you ask questions, you explore new ideas, and you try to understand how things really work.'] },
        { t: 'card', tag: 'الجملة 3', ar: '«الطلاب الفضوليون لا يخافون من ارتكاب الأخطاء، لأنهم يرون كل خطأ فرصة للتعلم.» → لا يخافون من = are not afraid of (+ V-ing: making). لأن = because. يرون كل خطأ فرصة = see every mistake as an opportunity.', ex: ['Curious students are not afraid of making mistakes, because they see every mistake as an opportunity to learn.'] },
        { t: 'card', tag: 'الجملة 4', ar: '«إنهم مثابرون، يستمرون في المحاولة حتى عندما يكون الدرس صعباً.» → مثابرون = persistent. يستمرون بالمحاولة = keep trying (keep + V-ing). حتى عندما = even when.', ex: ['They are persistent, they keep trying even when the lesson is difficult.'] },
        { t: 'card', tag: 'الجملة 5', ar: '«وفي النهاية، ليس دائماً الطالب الأذكى هو من ينجح، بل الذي لا يتوقف أبداً عن سؤال "لماذا؟"» → في النهاية = In the end. ليس دائماً... بل = it is not always... but. يتوقف عن = stops (+ V-ing: asking).', ex: ['In the end, it is not always the smartest student who succeeds, but the one who never stops asking "why?"'] },
        { t: 'note', ar: 'لاحظ كيف كل جملة مرت بنفس الخطوات: فاعل + فعل + زمن ثابت (مضارع)، والروابط (when, because, even when, in the end) هي اللي حوّلت خمس جمل منفصلة لفقرة واحدة متماسكة.' }
      ],
      quiz: [
        { s: 'ترجم: «الطلاب الفضوليون لا يخافون من ارتكاب الأخطاء.»', a: 'Curious students are not afraid of making mistakes.', pool: ['Curious students are not afraid of making mistakes.', 'Curious students not afraid from make mistakes.', 'The curious students are not afraid to makes mistakes.', 'Curious student are not afraid of make mistakes.'], why: 'afraid of + V-ing (making)، وجمع بدون the لأنها عمومية' },
        { s: 'ترجم: «يستمرون في المحاولة حتى عندما يكون الدرس صعباً.»', a: 'They keep trying even when the lesson is difficult.', pool: ['They keep trying even when the lesson is difficult.', 'They keep to try even the lesson difficult.', 'They keeping trying when lesson is difficult.', 'They keep try even when the lesson difficult.'], why: 'keep + V-ing (trying) و even when للربط' },
        { s: 'شو الرابط الصح لـ «لأنهم يرون كل خطأ فرصة»؟', a: 'because they see every mistake as an opportunity', pool: ['because they see every mistake as an opportunity', 'but they see every mistake an opportunity', 'so they saw every mistake as opportunity', 'because they are seeing every mistake as an opportunity'], why: 'because + مضارع بسيط (زمن الفقرة ثابت) + see ... as' }
      ]
    },
    {
      id: 'c10s3', title: 'اختبار B1 الأصلي: عشرة أسئلة',
      blocks: [
        { t: 'note', ar: 'هاد الاختبار اللي المعلم حطه لطالب B1 لازم يجيب علامة كاملة. بيجمع كل الفصول اللي فاتت: ترتيب، أزمنة، حروف جر، تصحيح، ترجمة.' }
      ],
      quiz: [
        { type: 'order', words: ['those', 'three', 'beautiful', 'old', 'houses'], a: 'those three beautiful old houses', why: 'سلّم الصفات: كمية → رأي → عمر' },
        { type: 'order', words: ['a', 'beautiful', 'black', 'leather', 'bag'], a: 'a beautiful black leather bag', why: 'رأي → لون → مادة' },
        { s: 'I have lived here ___ 2022.', a: 'since', pool: ['since', 'for', 'from', 'at'], why: '2022 نقطة بداية → since' },
        { s: 'She travelled ___ the tunnel.', a: 'through', pool: ['through', 'across', 'over', 'on'], why: 'عبر نفق (من الداخل) = through. across للسطح المفتوح' },
        { s: 'صحح: I explained my teacher the problem.', a: 'I explained the problem to my teacher.', pool: ['I explained the problem to my teacher.', 'I explained to my teacher the problem is wrong anyway.', 'I explained my teacher the problem. (صحيحة)', 'I explain my teacher the problem.'], why: 'explain الشيء to الشخص — explain ما بتاخد مفعولين مباشرين' },
        { type: 'order', words: ['He', 'studied', 'carefully', 'at home', 'yesterday'], a: 'He studied carefully at home yesterday', why: 'كيف → أين → متى' },
        { s: 'صحح: She doesn\'t studies English.', a: "She doesn't study English.", pool: ["She doesn't study English.", "She doesn't studies English. (صحيحة)", "She don't study English.", 'She not studies English.'], why: "doesn't بتلغي الـ s → study" },
        { s: 'حوّل إلى سؤال: He works at the university.', a: 'Does he work at the university?', pool: ['Does he work at the university?', 'Does he works at the university?', 'Is he work at the university?', 'He works at the university?'], why: 'Does + فاعل + V1' },
        { s: 'صحح السؤال غير المباشر: Could you tell me where does she live?', a: 'Could you tell me where she lives?', pool: ['Could you tell me where she lives?', 'Could you tell me where does she live? (صحيحة)', 'Could you tell me where she live?', 'Could you tell me where is she living?'], why: 'سؤال غير مباشر → جملة عادية: she lives' },
        { s: 'ترجم: اشتريت هدية جميلة لأخي أمس.', a: 'I bought a beautiful gift for my brother yesterday.', pool: ['I bought a beautiful gift for my brother yesterday.', 'I bought a gift beautiful for my brother yesterday.', 'I buyed a beautiful gift for my brother yesterday.', 'I bought for my brother a gift beautiful yesterday.'], why: 'bought + a beautiful gift + for my brother + yesterday' }
      ]
    }
    ,
    {
      id: 'c10s4', title: 'غرفة التدريب: ترجم بإيدك',
      blocks: [
        { t: 'p', ar: 'طبّق الخطوات الخمس بنفسك: اقرأ ← نواة ← رتّب ← تفاصيل ← راجع. اكتب الترجمة واضغط تحقّق.' },
        { t: 'write', title: '6 جمل بتتدرج', items: [
          { ar: 'أنا أدرس الإنجليزية كل يوم.', en: 'I study English every day', hint: 'عادة → مضارع بسيط' },
          { ar: 'هي تقرأ كتاباً ممتعاً الآن.', en: 'She is reading an interesting book now', hint: 'الآن → مستمر' },
          { ar: 'زرنا أقاربنا الأسبوع الماضي.', en: 'We visited our relatives last week', hint: 'ماضي بسيط' },
          { ar: 'أخي يعمل في مستشفى كبير منذ سنتين.', en: 'My brother has worked in a big hospital for two years', hint: 'for + مدة → مضارع تام' },
          { ar: 'عندما وصلت إلى البيت، كانت أمي تطبخ العشاء.', en: 'When I arrived home, my mother was cooking dinner', hint: 'حدث طويل بالخلفية + قصير بيقطعه' },
          { ar: 'رغم أن الامتحان كان صعباً، نجح جميع الطلاب الذين درسوا بجد.', en: 'Although the exam was difficult, all the students who studied hard succeeded', hint: 'تابعة + مستقلة + who' }
        ]}
      ]
    }
  ],
  quiz: []
};
window.ER_CH10.quiz = window.ER_CH10.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
