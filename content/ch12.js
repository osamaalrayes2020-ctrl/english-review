// Chapter 12 — Clock, numbers, dates (UK vs US) + social expressions
window.ER_CH12 = {
  id: 'ch12',
  num: 'XII',
  title: 'TIME & DATES',
  ar: 'الساعة والأرقام والتاريخ + التعابير الاجتماعية',
  sub: 'اقرأ الساعة والرقم والتاريخ بالإنجليزي صح — بريطاني وأمريكي',
  pool: null,
  intro: 'قراءة الساعة والأرقام والتاريخ أسئلة سهلة بالامتحان، بس بنقع فيها لأنها بتُهمل. خمس دقايق هون بتثبّتهم للأبد، ومعهم التعابير الاجتماعية من الوحدة الأولى.',
  sections: [
    {
      id: 'c12s1', title: 'قراءة الساعة',
      blocks: [
        { t: 'p', ar: 'القاعدة: أول 30 دقيقة بعد الساعة منحكي **past** (وبعد)، وتاني 30 دقيقة منحكي **to** (إلّا — للساعة الجاية). يعني 3:10 = ten past three، و 3:50 = ten to four (عشر دقايق للأربعة).' },
        { t: 'table', title: 'الكلمات المفتاحية', cols: ['الدقايق', 'الكلمة', 'مثال'], rows: [
          ['05', 'five past', '3:05 = five past three'],
          ['10', 'ten past', '3:10 = ten past three'],
          ['15', 'quarter past', '3:15 = quarter past three'],
          ['20', 'twenty past', '3:20 = twenty past three'],
          ['25', 'twenty-five past', '3:25 = twenty-five past three'],
          ['30', 'half past', '3:30 = half past three'],
          ['35', 'twenty-five to', '3:35 = twenty-five to four'],
          ['40', 'twenty to', '3:40 = twenty to four'],
          ['45', 'quarter to', '3:45 = quarter to four'],
          ['50', 'ten to', '3:50 = ten to four'],
          ['55', 'five to', '3:55 = five to four']
        ], note: 'انتبه: مع to منحكي اسم **الساعة الجاية** مش الحالية. 3:50 بتقراها ten to four مش ten to three.' },
        { t: 'card', tag: 'o\'clock و AM / PM', ar: 'الساعة المضبوطة: It is 3 o\'clock. الصبح am والمساء pm: 9 am تسعة صبحاً، 9 pm تسعة مساءً.', ex: ['It is five o\'clock', 'The class starts at 8 am'] }
      ],
      quiz: [
        { s: 'كيف بتقرأ 4:30؟', a: 'half past four', pool: ['half past four', 'half to four', 'thirty past four', 'four half'], why: '30 = half past' },
        { s: 'كيف بتقرأ 5:45؟', a: 'quarter to six', pool: ['quarter to six', 'quarter past five', 'quarter to five', 'forty-five past five'], why: '45 = quarter to + الساعة الجاية (six)' },
        { s: 'كيف بتقرأ 7:10؟', a: 'ten past seven', pool: ['ten past seven', 'ten to seven', 'seven ten past', 'ten after six'], why: '10 = ten past' },
        { s: 'كيف بتقرأ 2:55؟', a: 'five to three', pool: ['five to three', 'five to two', 'fifty-five past two', 'five past three'], why: '55 = five to + الساعة الجاية (three)' }
      ]
    },
    {
      id: 'c12s2', title: 'الأرقام',
      blocks: [
        { t: 'p', ar: 'الأرقام المركّبة من 21 لـ 99 بياخدو شرطة: twenty-one, thirty-five, ninety-nine. والأرقام الكبيرة بتتركب من hundred و thousand و million **بدون s** أبداً: two hundred، مش two hundreds.' },
        { t: 'compare', title: 'الأرقام الكبيرة', rows: [
          { en: '250', ar: 'two hundred and fifty' },
          { en: '1,300', ar: 'one thousand three hundred' },
          { en: '25,000', ar: 'twenty-five thousand' },
          { en: '1,000,000', ar: 'one million' }
        ]},
        { t: 'compare', title: 'الأرقام الترتيبية (الأول، التاني...)', rows: [
          { en: '1st — first', ar: 'الأول' },
          { en: '2nd — second', ar: 'التاني' },
          { en: '3rd — third', ar: 'التالت' },
          { en: '4th — fourth', ar: 'الرابع (من بعدها كلها th)' },
          { en: '21st — twenty-first', ar: 'الحادي والعشرين' }
        ]},
        { t: 'note', ar: 'المصيدة: hundred و thousand و million **بدون s** لما يكون قبلهم رقم: five hundred ✓. بس بتاخد s بجملة "hundreds of people" (مئات من الناس — بدون رقم محدد).' },
        { t: 'note', ar: 'رقم الهاتف منقرأه رقم رقم: 0597 = oh five nine seven. والصفر بيتقرا oh أو zero.' }
      ],
      quiz: [
        { s: 'كيف بتقرأ 350؟', a: 'three hundred and fifty', pool: ['three hundred and fifty', 'three hundreds fifty', 'three fifty hundred', 'thirty-five hundred'], why: 'hundred بدون s' },
        { s: 'اختر الصح:', a: 'two thousand students', pool: ['two thousand students', 'two thousands students', 'two thousand of students', 'two-thousand-students'], why: 'thousand بدون s مع رقم محدد' },
        { s: 'كيف بتقرأ 42؟', a: 'forty-two', pool: ['forty-two', 'fourty-two', 'forty two hundred', 'four-two'], why: 'شرطة + انتبه forty بدون u' }
      ]
    },
    {
      id: 'c12s3', title: 'التاريخ: بريطاني ولا أمريكي؟',
      blocks: [
        { t: 'p', ar: 'هون الفرق الحقيقي بين الإنجليزي البريطاني والأمريكي: **البريطاني بيبلّش باليوم**، **الأمريكي بيبلّش بالشهر**. نفس التاريخ بيتكتب ترتيبين مختلفين.' },
        { t: 'compare', title: 'نفس اليوم — كتابتين', rows: [
          { en: 'UK: 16/01/2006', ar: 'اليوم/الشهر/السنة — the sixteenth of January, two thousand and six' },
          { en: 'US: 01/16/2006', ar: 'الشهر/اليوم/السنة — January sixteenth, two thousand six' }
        ]},
        { t: 'note', ar: 'القاعدة السحرية: البريطاني من الصغير للكبير (يوم → شهر → سنة)، والأمريكي الشهر أول. إذا شفت رقم أكبر من 12 بأول خانة، هو أكيد اليوم (بريطاني).' },
        { t: 'compare', title: 'السؤال والجواب', rows: [
          { en: 'What is the date today?', ar: 'شو تاريخ اليوم؟' },
          { en: "It is the fifth of March.", ar: 'الجواب البريطاني' },
          { en: 'When is your birthday?', ar: 'امتى عيد ميلادك؟' },
          { en: 'It is on the sixteenth of January.', ar: 'مع التاريخ بنستخدم on' }
        ]},
        { t: 'note', ar: 'السنين بتنقرا جزئين: 1995 = nineteen ninety-five، 2006 = two thousand and six، 2024 = twenty twenty-four.' }
      ],
      quiz: [
        { s: 'التاريخ 05/04/2024 بالطريقة البريطانية هو:', a: 'the fifth of April', pool: ['the fifth of April', 'the fourth of May', 'May the fifth', 'April the fourth'], why: 'بريطاني: يوم أول = 5 April' },
        { s: 'التاريخ 05/04/2024 بالطريقة الأمريكية هو:', a: 'May fourth', pool: ['May fourth', 'April fifth', 'the fifth of April', 'fourth of May'], why: 'أمريكي: شهر أول = May 4' },
        { s: 'كيف بتقرأ سنة 2010؟', a: 'twenty ten', pool: ['twenty ten', 'two thousand ten years', 'twenty and ten', 'two zero one zero'], why: 'السنين جزئين: 20-10' },
        { s: 'أي حرف جر مع التاريخ؟ My birthday is ___ the 3rd of May.', a: 'on', pool: ['on', 'in', 'at', 'of'], why: 'التواريخ المحددة بتاخد on' }
      ]
    },
    {
      id: 'c12s4', title: 'التعابير الاجتماعية — Everyday English',
      blocks: [
        { t: 'p', ar: 'من الوحدة الأولى: عشر مواقف يومية وردودهم الصح. احفظ كل سؤال مع جوابه كزوج واحد — الامتحان بيعطيك السطر الأول وبيطلب الرد.' },
        { t: 'pairs', title: 'الموقف وردّه', rows: [
          { en: 'Good morning!', ar: 'Good morning! Lovely day again.' },
          { en: 'See you tomorrow!', ar: 'Yeah! About 9.00, in the coffee bar.' },
          { en: 'How do you do?', ar: 'How do you do? Pleased to meet you.' },
          { en: 'Thank you very much indeed.', ar: "Don't mention it. My pleasure." },
          { en: "I'm sorry. I can't come tonight.", ar: 'Never mind. Perhaps another time.' },
          { en: 'Can you help me with this exercise?', ar: "Of course. What's the problem?" },
          { en: 'Bye!', ar: 'Bye! See you later!' },
          { en: 'Bye! Have a good weekend.', ar: 'Thanks! Same to you.' },
          { en: "Sorry I'm late.", ar: "It doesn't matter. You're here now." },
          { en: 'Cheers!', ar: "Cheers! Here's to your new job!" }
        ]},
        { t: 'note', ar: 'How do you do؟ هي تحية رسمية عند أول تعارف، وجوابها **نفسها**: How do you do. مش "I\'m fine"!' }
      ],
      quiz: [
        { s: 'الرد الصح على "How do you do?":', a: 'How do you do? Pleased to meet you.', pool: ['How do you do? Pleased to meet you.', "I'm fine, thanks.", 'Yes, I do.', 'Nice, and you?'], why: 'تحية رسمية وجوابها نفسها' },
        { s: 'الرد الصح على "Sorry I\'m late.":', a: "It doesn't matter. You're here now.", pool: ["It doesn't matter. You're here now.", 'Never mind. Perhaps another time.', 'My pleasure.', 'Same to you.'], why: 'اعتذار عن التأخير → مش مشكلة، وصلت' },
        { s: 'الرد الصح على "Thank you very much indeed.":', a: "Don't mention it. My pleasure.", pool: ["Don't mention it. My pleasure.", 'Cheers!', 'Same to you.', 'See you later!'], why: 'شكر رسمي → لا تذكره، تشرفت' },
        { s: 'الرد الصح على "I\'m sorry. I can\'t come tonight.":', a: 'Never mind. Perhaps another time.', pool: ['Never mind. Perhaps another time.', "It doesn't matter. You're here now.", 'Of course. What\'s the problem?', 'Here\'s to your new job!'], why: 'اعتذار عن الحضور → مش مشكلة، مرة تانية' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH12.quiz = window.ER_CH12.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
