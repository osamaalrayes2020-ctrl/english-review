// Chapter 9 — Word order + sentence types + question formation
window.ER_CH9 = {
  id: 'ch9',
  num: 'IX',
  title: 'WORD ORDER',
  ar: 'ترتيب الكلمات وبناء الجملة والسؤال',
  sub: 'ترتيب الصفات · ترتيب الظروف · أنواع الجمل · تكوين السؤال',
  pool: null,
  intro: 'الترجمة الحرفية من العربي بتكسر الترتيب. الإنجليزية ليها ترتيبين ثابتين ما بيتغيّروا: ترتيب الصفات قبل الاسم، وترتيب الظروف آخر الجملة. احفظهم كسلمتين وبتبني أي جملة صح.',
  sections: [
    {
      id: 'c9s1', title: 'سلّم الصفات الكامل: OSASCOMP (الثمانية)',
      blocks: [
        { t: 'p', ar: 'لما يكون في كم صفة قبل اسم واحد، الترتيب ثابت وما بيتغير أبداً، والقاعدة الكاملة **ثماني خانات** مش خمسة. احفظ الاختصار **OSASCOMP** كأغنية: Opinion رأي → Size حجم → Age عمر → Shape شكل → Color لون → Origin أصل → Material مادة → Purpose غرض → وبعدين الاسم.' },
        { t: 'table', title: 'السلّم الكامل بالثمان خانات', cols: ['#', 'النوع', 'السؤال', 'أمثلة'], rows: [
          ['1', 'رأي Opinion', 'شو رأيك فيه؟', 'beautiful, lovely, terrible'],
          ['2', 'حجم Size', 'قديش كبير؟', 'big, small, tall, tiny'],
          ['3', 'عمر Age', 'قديش عمره؟', 'old, new, ancient, young'],
          ['4', 'شكل Shape', 'شكله إيش؟', 'round, square, oval'],
          ['5', 'لون Color', 'لونه إيش؟', 'black, red, golden'],
          ['6', 'أصل Origin', 'من وين؟', 'Palestinian, Italian, American'],
          ['7', 'مادة Material', 'من إيش مصنوع؟', 'leather, wooden, plastic'],
          ['8', 'غرض Purpose', 'لإيش مستعمل؟', 'walking (shoes), sleeping (bag)']
        ], note: 'الغرض دايماً آخر خانة قبل الاسم: a walking stick, a sleeping bag. الكمية والإشارة (three, those) قبل السلّم كله.' },
        { t: 'group', title: 'أمثلة بتتدرج بالصعوبة', items: [
          { en: 'a beautiful black leather bag', ar: 'رأي(1) لون(5) مادة(7) — حقيبة جلدية سوداء جميلة' },
          { en: 'those three beautiful old houses', ar: 'إشارة + كمية + رأي(1) عمر(3)' },
          { en: 'a small round wooden table', ar: 'حجم(2) شكل(4) مادة(7) — طاولة خشبية مستديرة صغيرة' },
          { en: 'an old Italian sports car', ar: 'عمر(3) أصل(6) غرض(8) — سيارة رياضية إيطالية قديمة' },
          { en: 'my lovely new red Palestinian cotton shirt', ar: 'رأي عمر لون أصل مادة — خمس خانات بجملة واحدة' }
        ]},
        { t: 'note', ar: 'قاعدة ذهبية: بالامتحان نادر بيجيبوا أكتر من 3-4 صفات. المهم تعرف **مين قبل مين**: الرأي دايماً أول، والغرض دايماً آخر قبل الاسم. ولاحظ إنه الترتيب معكوس عن العربي تماماً — هاد سبب أغلب الأخطاء.' }
      ],
      quiz: [
        { s: 'رتّب: a ___ table (wooden / round / small)', a: 'small round wooden', pool: ['small round wooden', 'round small wooden', 'wooden small round', 'small wooden round'], why: 'حجم(2) ← شكل(4) ← مادة(7)' },
        { s: 'رتّب: an ___ car (Italian / old / sports)', a: 'old Italian sports', pool: ['old Italian sports', 'Italian old sports', 'sports old Italian', 'old sports Italian'], why: 'عمر(3) ← أصل(6) ← غرض(8)' },
        { s: 'رتّب: a ___ shirt (cotton / new / lovely)', a: 'lovely new cotton', pool: ['lovely new cotton', 'new lovely cotton', 'cotton lovely new', 'lovely cotton new'], why: 'رأي(1) ← عمر(3) ← مادة(7)' },
        { s: 'أي جملة صحيحة؟', a: 'a beautiful big old house', pool: ['a beautiful big old house', 'a big beautiful old house', 'an old big beautiful house', 'a beautiful old big house'], why: 'رأي ← حجم ← عمر' },
        { s: 'الغرض (purpose) بييجي...', a: 'آخر خانة قبل الاسم', pool: ['آخر خانة قبل الاسم', 'أول خانة', 'بعد اللون مباشرة', 'قبل الرأي'], why: 'walking shoes, sleeping bag — الغرض ملاصق للاسم' },
        { type: 'order', words: ['those', 'three', 'beautiful', 'old', 'houses'], a: 'those three beautiful old houses', why: 'three (كمية) + beautiful (رأي) + old (عمر) + houses' },
        { type: 'order', words: ['a', 'beautiful', 'black', 'leather', 'bag'], a: 'a beautiful black leather bag', why: 'beautiful رأي (1) → black لون (4) → leather مادة (5)' },
        { type: 'order', words: ['two', 'big', 'new', 'cars'], a: 'two big new cars', why: 'two (كمية) + big (حجم) + new (عمر) + cars' },
        { type: 'order', words: ['a', 'lovely', 'old', 'wooden', 'table'], a: 'a lovely old wooden table', why: 'lovely رأي → old عمر → wooden مادة' }
      ]
    },
    {
      id: 'c9s2', title: 'سلّم الظروف: كيف - أين - متى',
      blocks: [
        { t: 'p', ar: 'آخر الجملة في سلّم تاني: **Manner كيف → Place أين → Time متى**. بالعربي "كيف أين متى". جاوب على التلات أسئلة بهالترتيب والجملة مظبوطة.' },
        { t: 'card', tag: 'He studied carefully at home yesterday', ar: 'carefully كيف؟ (1) → at home أين؟ (2) → yesterday متى؟ (3). الترتيب المعكوس غلط.', ex: ['She sings beautifully on stage every Friday', 'They played well at school this morning'] },
        { t: 'note', ar: 'وضع still: still بتيجي **بعد الفاعل وقبل الفعل**: I still have the same job. وبالسؤال بتيجي بعد الفاعل كمان: Do you still live here? ما بتيجي أول الجملة ولا آخرها.' }
      ],
      quiz: [
        { type: 'order', words: ['He', 'studied', 'carefully', 'at home', 'yesterday'], a: 'He studied carefully at home yesterday', why: 'كيف (carefully) → أين (at home) → متى (yesterday)' },
        { type: 'order', words: ['She', 'sang', 'beautifully', 'at the party', 'last night'], a: 'She sang beautifully at the party last night', why: 'كيف → أين → متى' },
        { type: 'order', words: ['I', 'still', 'have', 'the same job'], a: 'I still have the same job', why: 'still بعد الفاعل وقبل الفعل' },
        { type: 'order', words: ['Do', 'you', 'still', 'live', 'here'], a: 'Do you still live here', why: 'بالسؤال: still بعد الفاعل' }
      ]
    },
    {
      id: 'c9s3', title: 'أنواع الجمل الأربعة',
      blocks: [
        { t: 'map', title: 'أنواع الجمل بالإنجليزية', groups: [
          { label: 'Statement خبرية', q: 'معلومة عادية، بتخلص بنقطة', items: ['The sun rises in the east', 'She loves music'] },
          { label: 'Question استفهامية', q: 'سؤال، بتخلص بـ ؟', items: ['Do you like coffee?', 'Where do you live?'] },
          { label: 'Negative منفية', q: 'نفي بـ not', items: ["I don't agree", "She isn't ready"] },
          { label: 'Imperative أمرية', q: 'أمر أو طلب، بدون فاعل ظاهر', items: ['Open the door', "Don't be late"] }
        ]},
        { t: 'p', ar: 'وللبناء: الجملة **Simple** فكرة واحدة. **Compound** فكرتين بيربطهم and / but / so. **Complex** فيها جملة تابعة مع because / when / although.' },
        { t: 'compare', title: 'البناء الثلاثي', rows: [
          { en: 'I was tired. I slept early.', ar: 'Simple + Simple' },
          { en: 'I was tired, so I slept early.', ar: 'Compound — رابط so' },
          { en: 'Because I was tired, I slept early.', ar: 'Complex — جملة تابعة بـ because' }
        ]}
      ],
      quiz: [
        { s: 'جملة "Open the window, please." نوعها:', a: 'Imperative', pool: ['Imperative', 'Statement', 'Question', 'Negative'], why: 'أمر بدون فاعل ظاهر = imperative' },
        { s: 'جملة "Although it rained, we went out." بناؤها:', a: 'Complex', pool: ['Complex', 'Simple', 'Compound', 'Imperative'], why: 'جملة تابعة مع although = complex' },
        { s: 'جملة "He was sick, but he came to school." بناؤها:', a: 'Compound', pool: ['Compound', 'Simple', 'Complex', 'Negative'], why: 'فكرتان مربوطتان بـ but = compound' }
      ]
    },
    {
      id: 'c9s4', title: 'تكوين السؤال: المفتاحين',
      blocks: [
        { t: 'p', ar: 'تكوين السؤال بيحتاج مفتاحين. **المفتاح الأول**: أداة الاستفهام (What, Where, When, Why, How, Who). **المفتاح التاني**: الفعل المساعد (do / does / did) قبل الفاعل، والفعل الأساسي يرجع لصورته الأولى.' },
        { t: 'compare', title: 'القاعدة: Wh + مساعد + فاعل + V1', rows: [
          { en: 'He works at the university', ar: 'جملة عادية' },
          { en: 'Does he work at the university?', ar: 'سؤال نعم/لا: Does قبل الفاعل و work ترجع V1' },
          { en: 'Where does he work?', ar: 'سؤال بأداة: Where + does + he + work' },
          { en: 'What time does the film start?', ar: 'نفس القاعدة بالضبط' }
        ]},
        { t: 'note', ar: 'أخطر مصيدة: بعد does الفعل **بيرجع V1** — ما في s. ❌ Does he works؟ ✓ Does he work؟' },
        { t: 'compare', title: 'السؤال غير المباشر: بيرجع جملة عادية', rows: [
          { en: 'Where does she live?', ar: 'سؤال مباشر: does قبل الفاعل' },
          { en: 'Could you tell me where she lives?', ar: 'غير مباشر: بعد where الجملة ترجع عادية — she lives مش does she live' },
          { en: 'Do you know what time it is?', ar: 'it is مش is it' }
        ]},
        { t: 'note', ar: 'القاعدة السحرية للسؤال غير المباشر: بعد Could you tell me / Do you know **انسي ترتيب السؤال** — كمّل جملة عادية: فاعل + فعل.' }
      ],
      quiz: [
        { s: 'حوّل لسؤال: He works at the university. (أين؟)', a: 'Where does he work?', pool: ['Where does he work?', 'Where he works?', 'Where does he works?', 'Where is he work?'], why: 'Where + does + he + work (V1)' },
        { s: '___ she live near the school?', a: 'Does', pool: ['Does', 'Do', 'Is', 'Are'], why: 'she مفرد غائب → Does' },
        { s: 'Could you tell me where ___?', a: 'she lives', pool: ['she lives', 'does she live', 'she live', 'is she live'], why: 'سؤال غير مباشر → جملة عادية: she lives' },
        { s: 'Do you know what time ___?', a: 'it is', pool: ['it is', 'is it', 'it be', 'does it'], why: 'بعد what time جملة عادية: it is' },
        { type: 'order', words: ['What', 'time', 'does', 'the', 'train', 'leave'], a: 'What time does the train leave', why: 'أداة + مساعد + فاعل + V1' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH9.quiz = window.ER_CH9.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
