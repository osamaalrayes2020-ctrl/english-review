// Chapter 2 — Prepositions with Adjectives, Verbs, Nouns (Part II)
window.ER_CH2 = {
  id: 'ch2',
  num: 'II',
  title: 'ADJECTIVES · VERBS · NOUNS',
  ar: 'حروف الجر مع الصفات والأفعال والأسماء',
  sub: 'الجزء الثاني — احفظ العائلات وتحل كل سؤال',
  pool: null,
  intro: 'احفظ الصفة وعكسها: نفس حرف الجر. كل عائلة لها حرفها، وبعدها بتحل أي سؤال بسهولة.',
  sections: [
    {
      id: 'c2s1', title: 'المجموعة الأولى: الصفات',
      blocks: [
        { t: 'card', tag: 'Interested IN', ar: 'الاهتمام — مهتم بـ', ex: ['interested in'] },
        { t: 'pairs', title: 'احفظ الصفة وعكسها: نفس حرف الجر', rows: [
          { en: 'Good AT', ar: 'جيد في' }, { en: 'Bad AT', ar: 'سيئ في' }
        ]},
        { t: 'group', title: 'الخوف والفخر والتعب:', items: [
          { en: 'Afraid OF', ar: 'خائف من' }, { en: 'Proud OF', ar: 'فخور بـ' }, { en: 'Tired OF', ar: 'تعبان / ملّ من' }
        ]},
        { t: 'compare', title: 'الغضب له حالتان', rows: [
          { en: 'Angry WITH — I am angry with my friend.', ar: 'غاضب من شخص' },
          { en: 'Angry ABOUT — I am angry about the decision.', ar: 'غاضب بسبب شيء' }
        ]},
        { t: 'pairs', title: 'العلاقات والتشابه والاختلاف — TO ↔︎ FROM', rows: [
          { en: 'Married TO', ar: 'علاقات' }, { en: 'Similar TO', ar: 'تشابه' }, { en: 'Different FROM', ar: 'اختلاف' }
        ]},
        { t: 'group', title: 'آخر شيء في هذه الجزئية:', items: [
          { en: 'Famous FOR', ar: 'مشهور بـ' }, { en: 'Responsible FOR', ar: 'مسؤول عن' }
        ]},
        { t: 'map', title: 'خريطة الصفات في نظرة واحدة', groups: [
          { label: 'OF', items: ['afraid', 'proud', 'tired'] },
          { label: 'AT', items: ['good', 'bad'] },
          { label: 'IN', items: ['interested'] },
          { label: 'TO', items: ['married', 'similar'] },
          { label: 'FROM', items: ['different'] },
          { label: 'WITH / ABOUT', items: ['angry'] },
          { label: 'FOR', items: ['famous', 'responsible'] }
        ]},
        { t: 'note', ar: '💡 نصيحة: عندما ترى صفة جديدة، اسأل نفسك أولًا: هل هي من العائلات التي حفظناها؟ غالبًا الجواب نعم ★' }
      ],
      quiz: [
        { s: 'I am interested ___ learning English.', a: 'in', pool: ['in', 'on', 'at'], why: 'interested دايمًا IN' },
        { s: 'She is afraid ___ spiders.', a: 'of', pool: ['of', 'from', 'at'], why: 'عائلة الخوف: afraid OF' },
        { s: 'He is very good ___ mathematics.', a: 'at', pool: ['at', 'in', 'for'], why: 'good AT' },
        { s: 'I am bad ___ remembering names.', a: 'at', pool: ['at', 'in', 'of'], why: 'عكسها نفس الحرف: bad AT' },
        { s: 'Your opinion is different ___ mine.', a: 'from', pool: ['from', 'to', 'of'], why: 'الاختلاف: different FROM' },
        { s: 'This book is similar ___ that one.', a: 'to', pool: ['to', 'from', 'with'], why: 'التشابه: similar TO' },
        { s: 'She is married ___ a doctor.', a: 'to', pool: ['to', 'with', 'from'], why: 'العلاقات: married TO' },
        { s: 'My parents are proud ___ me.', a: 'of', pool: ['of', 'for', 'from'], why: 'عائلة الفخر: proud OF' },
        { s: 'This city is famous ___ its history.', a: 'for', pool: ['for', 'of', 'in'], why: 'famous FOR' },
        { s: 'He is responsible ___ the project.', a: 'for', pool: ['for', 'of', 'to'], why: 'responsible FOR' },
        { s: 'I am tired ___ doing the same thing.', a: 'of', pool: ['of', 'from', 'about'], why: 'tired OF = ملّ من' },
        { s: 'She is angry ___ her brother.', a: 'with', pool: ['with', 'about', 'from'], why: 'شخص → angry WITH' },
        { s: 'They are angry ___ the situation.', a: 'about', pool: ['about', 'with', 'of'], why: 'شيء → angry ABOUT' }
      ]
    },
    {
      id: 'c2s2', title: 'العائلة الثانية: الأفعال',
      blocks: [
        { t: 'group', title: 'الاعتماد والانتماء والتقديم:', items: [
          { en: 'Depend ON', ar: 'يعتمد على' }, { en: 'Belong TO', ar: 'ينتمي إلى' },
          { en: 'Apply FOR', ar: 'يقدّم على' }, { en: 'Insist ON', ar: 'يصرّ على' }
        ]},
        { t: 'note', ar: 'لاحظ، بدأنا نحفظهم 👏' },
        { t: 'group', title: 'التركيز والاعتذار والانتظار والاستماع:', items: [
          { en: 'Focus ON', ar: 'يركّز على' }, { en: 'Apologize FOR', ar: 'يعتذر عن' },
          { en: 'Wait FOR', ar: 'ينتظر' }, { en: 'Listen TO', ar: 'يستمع إلى' }
        ]},
        { t: 'group', title: 'الحروف مع LOOK:', items: [
          { en: 'Look AT', ar: 'ينظر إلى شيء' }, { en: 'Look FOR', ar: 'يبحث عن شيء' }, { en: 'Look AFTER', ar: 'يعتني بشخص أو بشيء' }
        ]},
        { t: 'compare', title: 'arrive IN / AT — لها حالتان', rows: [
          { en: 'arrive IN — We arrived in London.', ar: 'مدينة أو دولة' },
          { en: 'arrive AT — We arrived at the airport.', ar: 'مكان محدد' }
        ]},
        { t: 'compare', title: 'AGREE WITH / AGREE ON', rows: [
          { en: 'agree WITH — I agree with you.', ar: 'مع شخص' },
          { en: 'agree ON — We agreed on a plan.', ar: 'على موضوع أو قرار' }
        ]},
        { t: 'map', title: 'خريطة الأفعال في نظرة واحدة', groups: [
          { label: 'ON', items: ['depend', 'insist', 'focus'] },
          { label: 'TO', items: ['belong', 'listen'] },
          { label: 'FOR', items: ['apply', 'apologize', 'wait'] },
          { label: 'AT / FOR / AFTER', items: ['look'] },
          { label: 'IN / AT', items: ['arrive'] },
          { label: 'WITH / ON', items: ['agree'] }
        ]},
        { t: 'note', ar: 'اعتقد صار مفهوم وسهل صح 🤗!!' }
      ],
      quiz: [
        { s: 'I depend ___ my family.', a: 'on', pool: ['on', 'in', 'at'], why: 'depend ON' },
        { s: 'This bag belongs ___ Sarah.', a: 'to', pool: ['to', 'for', 'with'], why: 'belong TO' },
        { s: 'He applied ___ a job.', a: 'for', pool: ['for', 'to', 'on'], why: 'apply FOR' },
        { s: 'She insists ___ paying.', a: 'on', pool: ['on', 'for', 'in'], why: 'insist ON' },
        { s: 'You should focus ___ your goals.', a: 'on', pool: ['on', 'at', 'in'], why: 'focus ON' },
        { s: 'I apologize ___ being late.', a: 'for', pool: ['for', 'about', 'to'], why: 'apologize FOR' },
        { s: 'We are waiting ___ the teacher.', a: 'for', pool: ['for', 'to', 'on'], why: 'wait FOR' },
        { s: 'I love listening ___ music.', a: 'to', pool: ['to', 'for', 'at'], why: 'listen TO' },
        { s: 'Look ___ the board!', a: 'at', pool: ['at', 'for', 'after'], why: 'ينظر إلى → look AT' },
        { s: 'I am looking ___ my phone.', a: 'for', pool: ['for', 'at', 'after'], why: 'يبحث عن → look FOR' },
        { s: 'She looks ___ her grandmother.', a: 'after', pool: ['after', 'for', 'at'], why: 'يعتني بـ → look AFTER' },
        { s: 'We arrived ___ Turkey yesterday.', a: 'in', pool: ['in', 'at', 'to'], why: 'دولة → arrive IN' },
        { s: 'They arrived ___ the station.', a: 'at', pool: ['at', 'in', 'to'], why: 'مكان محدد → arrive AT' },
        { s: 'I agree ___ you.', a: 'with', pool: ['with', 'on', 'to'], why: 'شخص → agree WITH' },
        { s: 'We agreed ___ the price.', a: 'on', pool: ['on', 'with', 'about'], why: 'موضوع → agree ON' }
      ]
    },
    {
      id: 'c2s3', title: 'العائلة الثالثة: الأسماء',
      blocks: [
        { t: 'p', ar: 'no worry … الأسماء فيها 5 حالات فقط' },
        { t: 'group', title: 'عائلة FOR — السبب والحاجة:', items: [
          { en: 'Reason FOR', ar: 'سبب شيء' }, { en: 'Need FOR', ar: 'الحاجة لشيء' }
        ]},
        { t: 'group', title: 'عائلة IN — الاهتمام والزيادة:', items: [
          { en: 'Interest IN', ar: 'الاهتمام' }, { en: 'Increase IN', ar: 'الزيادة في شيء' }
        ]},
        { t: 'card', tag: 'Solution TO', ar: 'التركيبة الوحيدة — حل مشكلة', ex: ['solution to the problem'] },
        { t: 'map', title: 'خريطة الأسماء في نظرة واحدة', groups: [
          { label: 'FOR', items: ['reason', 'need'] },
          { label: 'IN', items: ['interest', 'increase'] },
          { label: 'TO', items: ['solution'] }
        ]}
      ],
      quiz: [
        { s: 'What is the reason ___ your decision?', a: 'for', pool: ['for', 'of', 'to'], why: 'reason FOR' },
        { s: 'We need a solution ___ this problem.', a: 'to', pool: ['to', 'for', 'of'], why: 'solution TO — التركيبة الوحيدة' },
        { s: 'There was an increase ___ population.', a: 'in', pool: ['in', 'of', 'for'], why: 'increase IN' },
        { s: 'There is a great need ___ education.', a: 'for', pool: ['for', 'of', 'in'], why: 'need FOR' },
        { s: 'I have an interest ___ computer science.', a: 'in', pool: ['in', 'for', 'to'], why: 'interest IN' }
      ]
    }
  ],
  quiz: []
};
// Chapter quiz = all section quizzes combined
window.ER_CH2.quiz = window.ER_CH2.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
