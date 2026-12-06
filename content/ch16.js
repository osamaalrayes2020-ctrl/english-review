// Chapter 16 — Units 1-5 word bank (من كتاب المستوى الخامس)
window.ER_CH16 = {
  id: 'ch16',
  num: 'XVI',
  title: 'WORD BANK 1-5',
  ar: 'بنك كلمات الوحدات 1-5 من الكتاب',
  sub: 'الكلمة الصح · الكلمتان المتشابهتان · كميات الأكل · كلمات بمعنيين',
  pool: null,
  intro: 'الكتاب (المستوى الخامس) فيه قواعد مفردات دقيقة بتحبها الامتحانات: أفعال متشابهة بالمعنى، صفات مع أسماءها الصح، وكلمات بمعنيين. كلها هون بشكل محفوظ.',
  sections: [
    {
      id: 'c16s1', title: 'Right word, wrong word — أفعال متشابهة',
      blocks: [
        { t: 'p', ar: 'خمس أزواج أفعال بيلخبطوا الطلاب. القاعدة مش بالترجمة، بالعادة الإنجليزية: كل فعل له شركاؤه الثابتون.' },
        { t: 'compare', title: 'play × go', rows: [
          { en: 'play the piano', ar: 'الآلات الموسيقية والرياضات بالكرة = play' },
          { en: 'go running', ar: 'الرياضات بـ -ing = go: go swimming, go shopping' }
        ]},
        { t: 'compare', title: 'do × make', rows: [
          { en: 'make mistakes', ar: 'الأخطاء والأكل والأصدقاء = make' },
          { en: 'do my homework', ar: 'الواجب والشغل = do' }
        ]},
        { t: 'compare', title: 'speak × talk', rows: [
          { en: 'She can speak three languages', ar: 'اللغات = speak' },
          { en: 'He can talk forever!', ar: 'الكلام العام = talk' }
        ]},
        { t: 'compare', title: 'say × tell', rows: [
          { en: 'What did you say?', ar: 'الكلام المنقول = say' },
          { en: 'Can you tell me the time?', ar: 'tell + شخص: tell me / tell him' }
        ]},
        { t: 'compare', title: 'pay for × buy', rows: [
          { en: 'How much did you pay for that meal?', ar: 'الدفع = pay for' },
          { en: 'Where can I buy some sun cream?', ar: 'الشراء = buy' }
        ]}
      ],
      quiz: [
        { s: 'I ___ too many mistakes in English.', a: 'make', pool: ['make', 'do', 'say', 'speak'], why: 'make mistakes ثابتة' },
        { s: 'I ___ my homework in the evening.', a: 'do', pool: ['do', 'make', 'talk', 'play'], why: 'do homework ثابتة' },
        { s: 'She can ___ three languages.', a: 'speak', pool: ['speak', 'talk', 'say', 'tell'], why: 'اللغات = speak' },
        { s: 'Can you ___ me the time, please?', a: 'tell', pool: ['tell', 'say', 'speak', 'talk'], why: 'tell + me' },
        { s: 'How much did you ___ that meal?', a: 'pay for', pool: ['pay for', 'buy', 'cost for', 'pay to'], why: 'الدفع مقابل شيء = pay for' }
      ]
    },
    {
      id: 'c16s2', title: 'الصفة واسمها الصح + كلمات بمعنيين',
      blocks: [
        { t: 'group', title: 'صفات وأسماء بتيجي مع بعض', items: [
          { en: 'an important meeting', ar: 'اجتماع مهم — important + meeting/person' },
          { en: 'a delicious meal', ar: 'وجبة لذيذة — delicious + meal/cake' },
          { en: 'a high price', ar: 'سعر مرتفع — high + price/mountain' },
          { en: 'a long journey', ar: 'رحلة طويلة — long + journey/time' },
          { en: 'a heavy bag', ar: 'شنطة تقيلة — heavy + bag/rain' },
          { en: 'a busy street', ar: 'شارع مزدحم — busy + street/day' }
        ]},
        { t: 'group', title: 'كلمات بمعنيين — انتبه للسياق', items: [
          { en: 'left', ar: 'يسار / ترك (leave): Turn left — He left early' },
          { en: 'train', ar: 'قطار / يتدرّب: by train — train hard' },
          { en: 'run', ar: 'يركض / يدير: run fast — run a business' },
          { en: 'rest', ar: 'راحة / الباقي: have a rest — the rest of the class' },
          { en: 'kind', ar: 'لطيف / نوع: a kind man — a kind of music' },
          { en: 'flat', ar: 'شقة / مستوٍ: a small flat — a flat road' },
          { en: 'mean', ar: 'يعني / بخيل: What do you mean? — a mean man' },
          { en: 'date', ar: 'تاريخ / موعد غرامي / تمرة: a blind date — dates and raisins' }
        ]},
        { t: 'note', ar: 'قاعدة الامتحان: إذا الجملة غريبة بالمعنى الأول، جرّب المعنى التاني. I run a small shop مش معناها بركض دكان، معناها **بُدير** دكان.' },
        { t: 'compare', title: 'bored × boring و embarrassed × embarrassing', rows: [
          { en: 'He was very boring.', ar: 'هو مُمِلّ (بيزهّق غيره) — ing بتصف الشيء/الشخص المسبب' },
          { en: 'I am bored.', ar: 'أنا زهقان — ed بتصف إحساسك' },
          { en: "Don't be embarrassed.", ar: 'لا تخجل — إحساسك = ed' },
          { en: 'It was an embarrassing moment.', ar: 'موقف مُحرِج — المسبب = ing' }
        ]}
      ],
      quiz: [
        { s: 'The film was so ___ that I fell asleep.', a: 'boring', pool: ['boring', 'bored', 'bore', 'bores'], why: 'الفيلم المسبب = ing' },
        { s: 'I felt ___ when I forgot her name.', a: 'embarrassed', pool: ['embarrassed', 'embarrassing', 'embarrass', 'embarrasses'], why: 'إحساسي = ed' },
        { s: 'She runs a successful online business. "runs" هون معناها:', a: 'تدير', pool: ['تدير', 'تركض', 'تتدرّب', 'تبيع'], why: 'run + business = تدير' },
        { s: 'اختر التركيب الصح:', a: 'a heavy rain', pool: ['a heavy rain', 'a strong rain', 'a big rain', 'a tall rain'], why: 'المطر التقيل = heavy rain' }
      ]
    },
    {
      id: 'c16s3', title: 'كميات الأكل والشرب (وحدة Eat, drink and be merry)',
      blocks: [
        { t: 'p', ar: 'الأشياء اللي ما بتنعد (مية، حليب، خبز، سكر) بتنقاس بأوعية. احفظ **الوعاء + of**: a bottle of water. هيك بتقدر تعدّ أي سائل.' },
        { t: 'map', title: 'الأوعية — كبسة واحدة', groups: [
          { label: 'a piece of', q: 'قطعة من', items: ['a piece of cake', 'a piece of news', 'a piece of advice'] },
          { label: 'a bottle of', q: 'قنينة', items: ['a bottle of water', 'a bottle of oil'] },
          { label: 'a cup / glass of', q: 'كوب', items: ['a cup of tea', 'a glass of juice'] },
          { label: 'a bar of', q: 'قطعة صلبة', items: ['a bar of chocolate', 'a bar of soap'] },
          { label: 'a loaf of', q: 'رغيف', items: ['a loaf of bread'] },
          { label: 'a can of', q: 'علبة معدنية', items: ['a can of cola'] },
          { label: 'a packet of', q: 'ظرف/باكيت', items: ['a packet of biscuits'] }
        ]},
        { t: 'compare', title: 'some × any × much × many', rows: [
          { en: 'There is some milk.', ar: 'some بالجملة المثبتة' },
          { en: "There isn't any milk.", ar: 'any بالنفي والسؤال' },
          { en: 'How much sugar?', ar: 'much للي ما بينعد' },
          { en: 'How many eggs?', ar: 'many للي بينعد' }
        ]}
      ],
      quiz: [
        { s: 'I drink ___ tea every morning.', a: 'a cup of', pool: ['a cup of', 'a bar of', 'a loaf of', 'a can of'], why: 'الشاي بالكوب' },
        { s: 'Can you buy ___ bread?', a: 'a loaf of', pool: ['a loaf of', 'a bottle of', 'a packet of', 'a glass of'], why: 'الخبز رغيف = loaf' },
        { s: 'How ___ water do you drink every day?', a: 'much', pool: ['much', 'many', 'a lot', 'some'], why: 'المية ما بتنعد → much' },
        { s: 'There aren\'t ___ eggs in the fridge.', a: 'any', pool: ['any', 'some', 'much', 'a'], why: 'النفي ياخد any' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH16.quiz = window.ER_CH16.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
