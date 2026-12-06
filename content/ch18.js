// Chapter 18 — Word building: suffixes (اللواحق)
window.ER_CH18 = {
  id: 'ch18',
  num: 'XVIII',
  title: 'WORD BUILDING',
  ar: 'بناء الكلمات: اللواحق اللي بتغيّر نوع الكلمة',
  sub: 'ness · ment · ship — نص كلمة بتحوّل فعل لاسم',
  pool: null,
  intro: 'اللواحق (Suffixes) هي "أنصاف كلمات" بتنلزق بآخر الكلمة وبتغيّر نوعها: الفعل بيصير اسم، والصفة بتصير اسم. المعلمة سمّتهم semi-words. افهم كل لاحقة مرة وحدة وبتفهم عشرات الكلمات.',
  sections: [
    {
      id: 'c18s1', title: 'الفكرة: نص كلمة بيقلب النوع',
      blocks: [
        { t: 'p', ar: 'اللاحقة شيء منحطه **بآخر** الكلمة. أهم استخدامها بالامتحان: تحويل **الفعل أو الصفة لاسم**. enjoy فعل (يستمتع)، enjoyment اسم (استمتاع). sad صفة (حزين)، sadness اسم (حزن). نفس الجذر، نوع جديد.' },
        { t: 'map', title: 'اللواحق الثلاث الأساسية', groups: [
          { label: '-ness', q: 'صفة → اسم (حالة أو صفة)', items: ['sad → sadness الحزن', 'happy → happiness السعادة', 'kind → kindness اللطف', 'dark → darkness الظلام'] },
          { label: '-ment', q: 'فعل → اسم (الحدث أو النتيجة)', items: ['enjoy → enjoyment الاستمتاع', 'develop → development التطوير', 'move → movement الحركة', 'agree → agreement الاتفاق'] },
          { label: '-ship', q: 'اسم → اسم (علاقة أو صفة)', items: ['friend → friendship الصداقة', 'relation → relationship العلاقة', 'member → membership العضوية', 'leader → leadership القيادة'] }
        ]},
        { t: 'compare', title: 'شوف التحوّل بعينك', rows: [
          { en: 'I enjoy the lesson.', ar: 'enjoy فعل: بستمتع بالدرس' },
          { en: 'The lesson gives me enjoyment.', ar: 'enjoyment اسم: الاستمتاع' },
          { en: 'She is sad.', ar: 'sad صفة: هي حزينة' },
          { en: 'Her sadness was clear.', ar: 'sadness اسم: حزنها' },
          { en: 'They are friends.', ar: 'friend اسم شخص' },
          { en: 'Their friendship is strong.', ar: 'friendship صداقتهم (علاقة)' }
        ]},
        { t: 'note', ar: 'كيف بتعرف إنو المطلوب اسم بالامتحان؟ بص قبل الفراغ: إذا في **the / a / his / my** أو حرف جر، الفراغ بدو اسم. Her ___ was clear → اسم → sadness.' }
      ],
      quiz: [
        { s: 'His ___ made everyone love him. (kind)', a: 'kindness', pool: ['kindness', 'kindment', 'kindship', 'kindly'], why: 'صفة + ness = اسم: kindness' },
        { s: 'The ___ of the city took ten years. (develop)', a: 'development', pool: ['development', 'developness', 'developship', 'developing'], why: 'فعل + ment = اسم: development' },
        { s: 'Their ___ started at school. (friend)', a: 'friendship', pool: ['friendship', 'friendness', 'friendment', 'friendly'], why: 'علاقة = ship: friendship' },
        { s: 'We felt great ___ after the good news. (happy)', a: 'happiness', pool: ['happiness', 'happyment', 'happyship', 'happyness'], why: 'صفة + ness، وانتبه: y بتقلب i → happiness' },
        { s: 'The two countries signed an ___. (agree)', a: 'agreement', pool: ['agreement', 'agreeness', 'agreeship', 'agreeing'], why: 'فعل + ment = اسم: agreement' }
      ]
    },
    {
      id: 'c18s2', title: 'عائلة أكبر: لواحق بتحبها الامتحانات',
      blocks: [
        { t: 'group', title: 'لواحق إضافية بنفس المبدأ', items: [
          { en: '-tion / -sion', ar: 'فعل → اسم: educate → education التعليم، decide → decision القرار' },
          { en: '-ity', ar: 'صفة → اسم: curious → curiosity الفضول، responsible → responsibility المسؤولية' },
          { en: '-er / -or', ar: 'فعل → اسم شخص: teach → teacher معلم، act → actor ممثل' },
          { en: '-ly', ar: 'صفة → حال: careful → carefully بعناية، quick → quickly بسرعة' },
          { en: '-ful', ar: 'اسم → صفة: power → powerful قوي، care → careful حذر' },
          { en: '-less', ar: 'اسم → صفة نفي: hope → hopeless بدون أمل، care → careless مهمل' }
        ]},
        { t: 'note', ar: 'curiosity من فقرة الفضول: curious (صفة) + ity = curiosity (اسم). وresponsible + ity = responsibility. هيك بتربط اللواحق بكلمات الفصول التانية.' }
      ],
      quiz: [
        { s: 'She accepted the ___ with a smile. (invite)', a: 'invitation', pool: ['invitation', 'invitement', 'invitness', 'inviting'], why: 'فعل + tion = اسم: invitation' },
        { s: 'He works as an English ___. (teach)', a: 'teacher', pool: ['teacher', 'teachment', 'teachness', 'teachly'], why: 'فعل + er = شخص: teacher' },
        { s: 'Please drive ___. (careful)', a: 'carefully', pool: ['carefully', 'carefulment', 'carefulness', 'carefultion'], why: 'صفة + ly = حال: carefully' },
        { s: 'Being ___ means always asking questions. (curiosity → adjective)', a: 'curious', pool: ['curious', 'curiously', 'curiousness', 'curiocity'], why: 'الاسم curiosity جذره الصفة curious' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH18.quiz = window.ER_CH18.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
