/* Chapter 21: SENTENCE LAB — بناء الجملة من الصفر حتى الترجمة */
window.ER_CH21 = {
  id: 'ch21',
  num: 'XXI',
  title: 'SENTENCE LAB',
  ar: 'مختبر الجملة: من الصفر حتى تترجم أي جملة',
  sub: 'نوع الجملة · المستقلة والتابعة · ثم تترجم بنفسك',
  pool: null,
  intro: 'هاد الدرس مش حفظ — هاد مصنع. منبدأ من أصغر قطعة (الكلمة) ومنبني مع بعض خطوة خطوة: الجملة البسيطة، المركّبة، المعقّدة، وبعدين ترجمة حقيقية من راسك. بالآخر رح تتفاجأ إنك بتترجم جمل طويلة لحالك.',
  sections: [
    {
      id: 'c21s1', title: 'الصفر المطلق: شو هي الجملة؟',
      blocks: [
        { t: 'p', ar: 'أي جملة إنجليزية، مهما طالت، مبنية من قطعة وحدة: **فاعل + فعل** (Subject + Verb). مين عمل؟ وشو عمل؟ إذا لقيت هدول الاتنين، عندك جملة. كل الباقي زينة.' },
        { t: 'group', title: 'النواة + الزينة', items: [
          { en: 'Birds fly.', ar: 'نواة كاملة: فاعل + فعل — جملة تامة' },
          { en: 'The little birds fly high in the morning.', ar: 'نفس النواة (birds fly) + زينة (the little, high, in the morning)' },
          { en: 'My older brother studies English at the library every day.', ar: 'النواة: brother studies — كل الباقي تفاصيل' }
        ]},
        { t: 'note', ar: 'أول مهارة بالترجمة: **لاقي النواة بالجملة العربية قبل ما تترجم أي كلمة**. اسأل: مين الفاعل؟ شو الفعل؟ ترجمهم أول، وبعدين الباقي.' },
        { t: 'table', cols: ['العربي', 'النواة', 'الترجمة'], rows: [
          ['الولد يلعب', 'ولد + يلعب', 'The boy plays'],
          ['أختي تحب القراءة', 'أختي + تحب', 'My sister loves reading'],
          ['الطلاب المجتهدون ينجحون دائماً', 'طلاب + ينجحون', 'Hard-working students always succeed']
        ]}
      ],
      quiz: [
        { s: 'أي جملة فيها نواة تامة (فاعل + فعل)؟', a: 'The baby sleeps.', pool: ['The baby sleeps.', 'In the morning early.', 'Very beautiful and big.', 'Because he said so.'], why: 'بس The baby sleeps فيها فاعل + فعل' },
        { s: 'نواة جملة "أخي الكبير يعمل في مستشفى قريب كل صباح":', a: 'أخي + يعمل', pool: ['أخي + يعمل', 'مستشفى + قريب', 'كبير + صباح', 'يعمل + صباح'], why: 'مين الفاعل؟ أخي. شو الفعل؟ يعمل. الباقي زينة' }
      ]
    },
    {
      id: 'c21s2', title: 'الجملة المستقلة والتابعة',
      blocks: [
        { t: 'p', ar: '**الجملة المستقلة (independent clause)** بتقف لحالها وبتوصل معنى كامل: "I was tired." — **الجملة التابعة (dependent clause)** بتبلش بأداة ربط (because, when, although, if...) ومعناها ناقص لحالها: "because I was tired" — بتحس إنه الجملة معلّقة وبدها تكملة.' },
        { t: 'compare', title: 'مستقلة ولا تابعة؟', rows: [
          { en: 'I stayed home.', ar: 'مستقلة — معنى كامل' },
          { en: 'Because I was tired...', ar: 'تابعة — ناقصة، ليش؟ شو صار؟' },
          { en: 'Because I was tired, I stayed home.', ar: 'تابعة + مستقلة = جملة تامة' },
          { en: 'Although it was raining, we went out.', ar: 'although بتخلي أول جزء تابع، والتاني مستقل' }
        ]},
        { t: 'group', title: 'أدوات الربط اللي بتخلي الجملة تابعة', items: [
          { en: 'because / since', ar: 'لأن / السبب' },
          { en: 'although / even though', ar: 'رغم أن' },
          { en: 'when / while / after / before', ar: 'أدوات الزمن' },
          { en: 'if / unless', ar: 'لو / إلا إذا' }
        ]},
        { t: 'note', ar: 'مصيدة الامتحان: الجملة التابعة لحالها اسمها **fragment** (كسر جملة) وغلط تكتبها بنقطة. لازم مستقلة جنبها.' }
      ],
      quiz: [
        { s: 'أي وحدة جملة تابعة؟', a: 'Although he studied hard', pool: ['Although he studied hard', 'He studied hard', 'He passed the exam', 'The exam was easy'], why: 'although بتخليها تابعة — معلقة وبدها تكملة' },
        { s: 'رتّب الصح: I was hungry. I ate a sandwich. (اربطهم بـ because)', a: 'Because I was hungry, I ate a sandwich.', pool: ['Because I was hungry, I ate a sandwich.', 'I was hungry because, I ate a sandwich.', 'Because I ate a sandwich I was hungry.', 'I ate a sandwich, because I was hungry always.'], why: 'التابعة أول + فاصلة + المستقلة' },
        { s: 'كتابة "When she arrived." كجملة كاملة:', a: 'غلط — fragment ناقصة تكملة', pool: ['غلط — fragment ناقصة تكملة', 'صح — جملة تامة', 'صح إذا كانت سؤال', 'غلط لأنها قصيرة'], why: 'when بتخليها تابعة، ولازم جزء مستقل بعدها' }
      ]
    },
    {
      id: 'c21s3', title: 'أنواع الجمل الأربعة بالتركيب',
      blocks: [
        { t: 'table', cols: ['النوع', 'التركيب', 'مثال'], rows: [
          ['بسيطة Simple', 'مستقلة وحدة بس', 'I love English.'],
          ['مركّبة Compound', 'مستقلة + and/but/so + مستقلة', 'I love English, but it is hard.'],
          ['معقّدة Complex', 'تابعة + مستقلة', 'Although it is hard, I love English.'],
          ['مركّبة معقّدة Compound-complex', 'الاثنين مع بعض', 'Although it is hard, I love English, and I study daily.']
        ]},
        { t: 'group', title: 'روابط المركّبة (FANBOYS)', items: [
          { en: 'and / but / or', ar: 'و / لكن / أو' },
          { en: 'so / yet / for', ar: 'لذلك / مع ذلك / لأن (رسمي)' },
          { en: 'I was tired, so I slept early.', ar: 'مستقلة + so + مستقلة' }
        ]},
        { t: 'note', ar: 'طريقة التمييز السحرية: عدّ الجمل المستقلة وعدّ أدوات الربط. مستقلة وحدة = بسيطة. مستقلتين برباط عائلي (and/but/so) = مركّبة. أداة تبعية (because/although/when) = معقّدة.' }
      ],
      quiz: [
        { s: '"She studies hard, and she gets high marks." نوعها:', a: 'مركّبة', pool: ['مركّبة', 'بسيطة', 'معقّدة', 'تابعة'], why: 'مستقلتين مربوطتين بـ and' },
        { s: '"When the bell rang, the students left." نوعها:', a: 'معقّدة', pool: ['معقّدة', 'مركّبة', 'بسيطة', 'خاطئة'], why: 'تابعة (when...) + مستقلة' },
        { s: '"Although he was sick, he went to work, and he finished everything." نوعها:', a: 'مركّبة معقّدة', pool: ['مركّبة معقّدة', 'معقّدة', 'مركّبة', 'بسيطة'], why: 'فيها although (معقّدة) + and (مركّبة)' }
      ]
    },
    {
      id: 'c21s4', title: 'مصنع الترجمة: كلمة ← عبارة ← جملة',
      blocks: [
        { t: 'p', ar: 'هلأ بنجمع كلشي. الترجمة الاحترافية بتتم بأربع مراحل، وبنتدرج من جملة الطفل لجملة الجامعة:' },
        { t: 'card', tag: 'المرحلة 1: النواة', ar: '"الطالب يدرس" → The student studies. أي جملة مهما طالت، بلّش من هون.' },
        { t: 'card', tag: 'المرحلة 2: وسّع الاسم والفعل', ar: '"الطالب المجتهد يدرس بجد" → The hard-working student studies hard. ضفت صفة قبل الاسم وحال بعد الفعل.' },
        { t: 'card', tag: 'المرحلة 3: ضيف المكان والزمان', ar: '"الطالب المجتهد يدرس بجد بالمكتبة كل يوم" → ... studies hard at the library every day. الترتيب: كيف ← أين ← متى.' },
        { t: 'card', tag: 'المرحلة 4: اربط جملتين', ar: '"رغم إنه كان تعبان، الطالب المجتهد كمّل واجبه ونام مبكر" → Although he was tired, the hard-working student finished his homework and slept early. هاي جملة مركّبة معقّدة — وانت بنيتها!' },
        { t: 'note', ar: 'تدرّب على هالتسلسل مع أي جملة عربية بتشوفها. بعد 20 جملة بهالطريقة، الترجمة بتصير عادة مش تفكير.' }
      ],
      quiz: [
        { s: 'أول خطوة بترجمة أي جملة عربية:', a: 'تلاقي الفاعل والفعل (النواة)', pool: ['تلاقي الفاعل والفعل (النواة)', 'تترجم أول كلمة', 'تحط الظروف آخر الجملة', 'تدور بالقاموس'], why: 'النواة أولاً، والباقي زينة بتنضاف بعدين' },
        { s: 'ترتيب الظروف الصح:', a: 'كيف ← أين ← متى', pool: ['كيف ← أين ← متى', 'متى ← أين ← كيف', 'أين ← كيف ← متى', 'ما إله ترتيب'], why: 'He studied carefully at home yesterday' }
      ]
    },
    {
      id: 'c21s5', title: 'غرفة التدريب: اكتب بنفسك',
      blocks: [
        { t: 'p', ar: 'هلأ دورك. ترجم كل جملة بإيدك واكتبها، واضغط تحقّق. الجمل مرتبة من السهل للصعب — آخر وحدة مستواها أعلى من الامتحان.' },
        { t: 'write', title: 'تدرّب: 8 جمل بتتدرج معك', items: [
          { ar: 'الولد يلعب بالحديقة.', en: 'The boy plays in the garden', hint: 'فاعل + فعل + مكان' },
          { ar: 'أختي تحب قراءة القصص.', en: 'My sister loves reading stories', hint: 'love + ING' },
          { ar: 'الطالب الذكي يدرس بعناية في المكتبة كل يوم.', en: 'The smart student studies carefully in the library every day', hint: 'كيف ← أين ← متى' },
          { ar: 'اشتريت هدية جميلة لأخي أمس.', en: 'I bought a beautiful gift for my brother yesterday', hint: 'ماضي بسيط + المفعول + متى' },
          { ar: 'أنا مهتم بتعلم الإنجليزية لأنني أريد الدراسة في الخارج.', en: 'I am interested in learning English because I want to study abroad', hint: 'interested in + because' },
          { ar: 'رغم أنني كنت متعباً، أكملت واجبي ثم ذهبت إلى النوم.', en: 'Although I was tired, I finished my homework and then went to sleep', hint: 'تابعة + مستقلة + and' },
          { ar: 'هل يمكنك أن تخبرني أين يعيش الرجل الذي قابلته أمس؟', en: 'Could you tell me where the man I met yesterday lives', hint: 'سؤال غير مباشر — ترتيب عادي بعد where' },
          { ar: 'الطلاب الذين يقرأون كل يوم يطورون مفرداتهم بسرعة، ولهذا ينجحون عادة.', en: 'Students who read every day develop their vocabulary quickly, so they usually succeed', hint: 'who + مركّبة بـ so' }
        ]},
        { t: 'note', ar: 'ما تزعل إذا طلعت مختلفة شوي — في أكثر من ترجمة صحيحة. قارن إجابتك بالنموذجية وشوف الفرق: هل هو ترتيب؟ زمن؟ حرف جر؟ هيك بتتعلم.' }
      ]
    }
  ]
};
window.ER_CH21.quiz = window.ER_CH21.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
