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
  ],
  quiz: []
};
window.ER_CH8.quiz = window.ER_CH8.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
