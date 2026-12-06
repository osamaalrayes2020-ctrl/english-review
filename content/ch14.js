// Chapter 14 — Shopping: vocabulary + full shop conversation
window.ER_CH14 = {
  id: 'ch14',
  num: 'XIV',
  title: 'SHOPPING',
  ar: 'التسوّق: المفردات ومحادثة المحل كاملة',
  sub: 'من أول ما تدخل المحل لحد ما تدفع — كل الجمل جاهزة',
  pool: null,
  intro: 'محادثة المحل سؤال مضمون: حوار ناقص تكمله، أو جمل ترتبها. احفظ المفردات بعائلات، واحفظ الحوار كقصة واحدة من الدخول للدفع.',
  sections: [
    {
      id: 'c14s1', title: 'مفردات التسوّق بعائلات',
      blocks: [
        { t: 'group', title: 'الناس والأماكن', items: [
          { en: 'customer', ar: 'الزبون' }, { en: 'shop assistant', ar: 'البائع' },
          { en: 'cashier', ar: 'موظف الصندوق' }, { en: 'receipt', ar: 'الفاتورة' },
          { en: 'fitting room', ar: 'غرفة القياس' }, { en: 'shelf', ar: 'الرف' },
          { en: 'price tag', ar: 'بطاقة السعر' }, { en: 'checkout', ar: 'صندوق الدفع' }
        ]},
        { t: 'group', title: 'المال والعروض', items: [
          { en: 'price', ar: 'السعر' }, { en: 'discount', ar: 'خصم' },
          { en: 'sale', ar: 'التخفيضات' }, { en: 'cheap', ar: 'رخيص' },
          { en: 'expensive', ar: 'غالي' }, { en: 'How much is it?', ar: 'بكم هذا؟' },
          { en: 'change', ar: 'الباقي (الفراطة)' }, { en: 'cash / by card', ar: 'كاش / عالفيزا' }
        ]},
        { t: 'group', title: 'الملابس والمقاسات', items: [
          { en: 'size', ar: 'المقاس' }, { en: 'try on', ar: 'يقيس (الملابس)' },
          { en: 'fit', ar: 'يناسب المقاس' }, { en: 'suit', ar: 'يليق بالشكل' },
          { en: 'too tight', ar: 'ضيّق كثير' }, { en: 'too loose', ar: 'واسع كثير' },
          { en: 'medium (M)', ar: 'وسط' }, { en: 'in stock', ar: 'متوفر بالمخزن' },
          { en: 'out of stock', ar: 'خلص من المخزن' }
        ]},
        { t: 'note', ar: 'فرق مهم بيسألوا عنه: **fit** للمقاس (البنطال مظبوط عليّ) و **suit** للشكل واللون (اللون الأزرق بيليق فيك). The shirt fits me. The blue colour suits you.' }
      ],
      quiz: [
        { s: 'Can I try ___ this jacket?', a: 'on', pool: ['on', 'in', 'at', 'up'], why: 'يقيس = try on' },
        { s: 'This T-shirt is too ___. I need a bigger size.', a: 'tight', pool: ['tight', 'loose', 'cheap', 'expensive'], why: 'ضيّق = tight، عكسها loose واسع' },
        { s: 'The shoes ___ me perfectly — not too big, not too small.', a: 'fit', pool: ['fit', 'suit', 'match', 'cost'], why: 'المقاس مظبوط = fit' },
        { s: 'Red really ___ you. You look great!', a: 'suits', pool: ['suits', 'fits', 'tries', 'wears'], why: 'اللون بيليق = suit' },
        { s: 'I paid 50 shekels and got 5 shekels ___.', a: 'change', pool: ['change', 'discount', 'receipt', 'price'], why: 'الباقي من الدفع = change' }
      ]
    },
    {
      id: 'c14s2', title: 'محادثة المحل كاملة',
      blocks: [
        { t: 'p', ar: 'هاي محادثة كاملة من لحظة الدخول للدفع. اضغط أي جملة لسماعها، واحفظها كمشهد واحد متسلسل.' },
        { t: 'compare', title: '1. الدخول والعرض', rows: [
          { en: 'Shop assistant: Good morning! Can I help you?', ar: 'صباح الخير! بقدر أساعدك؟' },
          { en: 'Customer: Yes, please. I am looking for a jacket.', ar: 'أهلاً، عم بدور على جاكيت' },
          { en: 'Customer: No, thanks. I am just looking.', ar: 'لو بدك تتفرج بس — الجواب الجاهز' }
        ]},
        { t: 'compare', title: '2. السؤال عن المقاس واللون', rows: [
          { en: 'What size are you?', ar: 'شو مقاسك؟' },
          { en: 'I am a medium. Do you have it in blue?', ar: 'مقاسي وسط. في منه بالأزرق؟' },
          { en: 'Let me check... Yes, here you are.', ar: 'خليني أشوف... أهوه، اتفضل' }
        ]},
        { t: 'compare', title: '3. القياس', rows: [
          { en: 'Can I try it on?', ar: 'بقدر أقيسه؟' },
          { en: 'Sure, the fitting room is over there.', ar: 'أكيد، غرفة القياس هناك' },
          { en: 'It fits me well, but have you got a cheaper one?', ar: 'مظبوط عليّ، بس في أرخص منه؟' }
        ]},
        { t: 'compare', title: '4. السعر والدفع', rows: [
          { en: 'How much is it?', ar: 'بكم هاد؟' },
          { en: 'It is on sale — 90 shekels instead of 120.', ar: 'عليه تخفيض: 90 بدل 120' },
          { en: 'Great! I will take it. Can I pay by card?', ar: 'ممتاز، رح آخده. بقدر أدفع عالفيزا؟' },
          { en: 'Of course. Here is your receipt. Have a nice day!', ar: 'أكيد. هاي فاتورتك. يوم سعيد!' }
        ]},
        { t: 'note', ar: 'الجمل الأربع الذهبية اللي لازم تحفظهم غيباً: **I\'m looking for** (عم بدور) · **I\'m just looking** (بس بشوف) · **Can I try it on?** · **I\'ll take it**.' }
      ],
      quiz: [
        { s: 'البائع سألك: Can I help you? وانت ما بدك مساعدة. الجواب:', a: "No, thanks. I'm just looking.", pool: ["No, thanks. I'm just looking.", 'Yes, I can help you.', 'How much is it?', "I'll take it."], why: 'بس عم بشوف = I\'m just looking' },
        { s: 'بدك تقيس التياب. بتقول:', a: 'Can I try it on?', pool: ['Can I try it on?', 'Can I wear it?', 'Can I put it?', 'Can I fit it?'], why: 'try on = يقيس' },
        { s: 'قررت تشتري. بتقول:', a: "I'll take it.", pool: ["I'll take it.", 'I buy it.', 'I get it now.', 'I am taking it tomorrow.'], why: 'رح آخده = I\'ll take it' },
        { type: 'order', words: ['am', 'I', 'looking', 'for', 'a', 'blue', 'jacket'], a: 'I am looking for a blue jacket', why: 'عم بدور على = I am looking for' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH14.quiz = window.ER_CH14.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
