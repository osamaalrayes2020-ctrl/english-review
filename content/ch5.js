// Chapter 5 — Subject-verb agreement: the number of / each / neither / none
window.ER_CH5 = {
  id: 'ch5',
  num: 'V',
  title: 'AGREEMENT',
  ar: 'المطابقة: مفرد ولا جمع؟',
  sub: 'the number of · a number of · each · neither · none — مصايد التوفل كلها',
  pool: null,
  intro: 'أخطر سؤالين بالتوفل شكلوهم نفس الشيء ومعناهم عكس بعض: The number of و A number of. الأولى مفرد والتانية جمع. وبعدهم عائلة each و every و neither و none — كلها مفرد. هالفصل بيحطلك القاعدة بجدول واحد وبيخليك تحل أسئلة المصايد بسهولة.',
  sections: [
    {
      id: 'c5s1', title: 'The number of ولا A number of؟',
      blocks: [
        { t: 'p', ar: 'تخيّل صف فيه 10 طلاب، صاروا 20، صاروا 30. شو اللي بيكبر؟ **الرقم نفسه** بيكبر، والرقم شيء واحد. فلما تحكي The number of students انت بتحكي عن الرقم مش عن الطلاب — والرقم مفرد → is / has / was.' },
        { t: 'card', tag: 'The number of = the number itself', ar: 'الرقم نفسه = واحد = مفرد. ركّز على كلمة The: The = one = is / has / was', ex: ['The number of students is increasing', 'The number of cars is very high'] },
        { t: 'p', ar: 'بالمقابل A number of معناها ببساطة **some** — بعض الطلاب، مش كلهم. وبعض = جمع → are / have / were. ركّز على A: A = some = are / have / were.' },
        { t: 'card', tag: 'A number of = some', ar: 'بعض = جمع. A = some = are / have / were', ex: ['A number of students are absent today', 'A number of cars are parked outside'] },
        { t: 'table', title: 'الفرق بجدول واحد', cols: ['Sentence', 'Meaning', 'Verb'], rows: [
          ['The number of students is increasing', 'الرقم بيكبر', 'is — مفرد'],
          ['A number of students are absent', 'بعض الطلاب غايبين', 'are — جمع']
        ], note: 'حيلة التوفل: بيحطّوهم بجملة واحدة ليلخبطوك: The number of students is increasing, but a number of students are absent today. الأولى is والتانية are.' }
      ],
      quiz: [
        { s: 'The number of students in this school ___ increasing.', a: 'is', pool: ['is', 'are', 'have', 'were'], why: 'The number = الرقم نفسه = مفرد → is' },
        { s: 'A number of students ___ absent today.', a: 'are', pool: ['are', 'is', 'has', 'was'], why: 'A number of = some = جمع → are' },
        { s: 'The number of cars on the road ___ very high.', a: 'is', pool: ['is', 'are', 'have', 'be'], why: 'The = one = is' },
        { s: 'A number of trees ___ planted every year.', a: 'are', pool: ['are', 'is', 'was', 'has'], why: 'A = some = are' },
        { s: 'The number of visitors ___ increased last year.', a: 'has', pool: ['has', 'have', 'are', 'were'], why: 'The = one = has' }
      ]
    },
    {
      id: 'c5s2', title: 'عائلة المفرد: each · every · neither · none',
      blocks: [
        { t: 'p', ar: 'كل كلمات العائلة هاي بتحكي عن الأفراد **واحد واحد**، حتى لو بعدها اسم جمع. each of the students = كل طالب لوحده. واللي لوحده مفرد → has / is / does / was.' },
        { t: 'map', title: 'عائلة المفرد — كبسة واحدة', groups: [
          { label: 'each of + جمع', q: 'مفرد دائماً', items: ['Each of the boys has', 'Each of the girls is'] },
          { label: 'every + مفرد', q: 'مفرد دائماً', items: ['Every student has', 'Every one of them works'] },
          { label: 'everyone / everybody', q: 'مفرد دائماً', items: ['Everyone has', 'Everybody is'] },
          { label: 'neither of + جمع', q: 'مفرد', items: ['Neither of them has', 'Neither of the girls is'] },
          { label: 'none of + جمع', q: 'مفرد', items: ['None of them has', 'None of my friends is'] },
          { label: 'either of + جمع', q: 'مفرد', items: ['Either of the two teachers is'] }
        ]},
        { t: 'note', ar: 'قاعدة القرب مع neither ... nor: الفعل بيمشي مع **الأقرب** له. Neither my father nor my brothers **have** time (الأقرب brothers جمع). Neither John nor his friends **have** a car. لكن Neither my brother nor my sister **has** a passport (الأقرب sister مفرد).' },
        { t: 'compare', title: 'قاعدة القرب — شوف الأقرب للفعل', rows: [
          { en: 'Neither my sister nor my brother has a passport', ar: 'brother الأقرب = مفرد → has' },
          { en: 'Neither my brother nor my sisters have passports', ar: 'sisters الأقرب = جمع → have' },
          { en: 'Neither John nor his friends have a car', ar: 'friends الأقرب = جمع → have' }
        ]}
      ],
      quiz: [
        { s: 'Each of the students ___ a new book.', a: 'has got', pool: ['has got', 'have got', 'are having', 'having'], why: 'each of = واحد واحد = مفرد → has' },
        { s: 'Every student ___ to bring his book.', a: 'has', pool: ['has', 'have', 'are', 'having'], why: 'every + مفرد → has' },
        { s: 'None of the students ___ finished yet.', a: 'has', pool: ['has', 'have', 'are', 'were'], why: 'none of = مفرد → has' },
        { s: 'Neither of my brothers ___ a car.', a: 'has got', pool: ['has got', 'have got', 'are having', 'having'], why: 'neither of = مفرد → has' },
        { s: 'Neither my sister nor my brothers ___ a passport.', a: 'have', pool: ['have', 'has', 'is', 'was'], why: 'قاعدة القرب: brothers الأقرب = جمع → have' },
        { s: 'Everyone in the class ___ a pen.', a: 'has got', pool: ['has got', 'have got', 'are having', 'having'], why: 'everyone = مفرد → has' }
      ]
    },
    {
      id: 'c5s3', title: 'نادي المصايد: 20 سؤال من نوع حدّد الغلط',
      blocks: [
        { t: 'note', ar: 'هاد تدريب المعلم الأصلي. كل جملة فيها **جزء واحد غلط** (A أو B أو C أو D). اضغط حرف الجزء الغلط. القاعدة اللي فوق بتحللك كل سؤال.' }
      ],
      quiz: [
        { type: 'wp', parts: ['Each of the students', 'have got', 'a new book, but', 'none of them has read it yet'], a: 'B', why: 'Each of = مفرد → has got' },
        { type: 'wp', parts: ['Neither of my brothers', 'have got', 'a car, so', 'they usually travel by bus in the morning'], a: 'B', why: 'Neither of = مفرد → has got' },
        { type: 'wp', parts: ['Every student in this class', 'have to', 'bring his book', 'on Monday in the morning'], a: 'B', why: 'Every student = مفرد → has to' },
        { type: 'wp', parts: ['None of the students', 'have finished', 'the homework yet, because they', "didn't have time"], a: 'B', why: 'None of = مفرد → has finished' },
        { type: 'wp', parts: ['Neither my father', 'nor my brothers', 'has got', 'time to help me at the moment'], a: 'C', why: 'قاعدة القرب: brothers الأقرب = جمع → have got' },
        { type: 'wp', parts: ['Each of the girls', 'are studying', 'now because', 'she has an exam next week'], a: 'B', why: 'Each of = مفرد → is studying' },
        { type: 'wp', parts: ['Either of the two teachers', 'are going', 'to help us, but', 'neither of them is free now'], a: 'B', why: 'Either of = مفرد → is going' },
        { type: 'wp', parts: ['The number of students', 'in this class', 'are increasing', 'every year because of the new program'], a: 'C', why: 'The number = مفرد → is increasing' },
        { type: 'wp', parts: ['Everyone in the class', 'have got', 'a pen, but', 'some of them have forgotten it'], a: 'B', why: 'Everyone = مفرد → has got' },
        { type: 'wp', parts: ['Neither John', 'nor his friends', 'has got', 'a car, so they usually travel by bus in the morning'], a: 'C', why: 'قاعدة القرب: friends الأقرب = جمع → have got' },
        { type: 'wp', parts: ['Each student', 'have got', "a dictionary, but he doesn't", 'bring it every day'], a: 'B', why: 'Each student = مفرد → has got' },
        { type: 'wp', parts: ['None of my friends', 'has', 'a car, so we usually', 'travels by bus'], a: 'D', why: 'we = جمع → travel (بدون s)' },
        { type: 'wp', parts: ['Neither of the teachers has enough time, so', 'they', "doesn't have", 'time to check all the papers'], a: 'C', why: 'they = جمع → don\'t have' },
        { type: 'wp', parts: ['Every one of my brothers', 'have got', 'a job, but', 'none of them works in the city'], a: 'B', why: 'Every one of = مفرد → has got' },
        { type: 'wp', parts: ['Each of the boys has got a laptop, but', 'neither of them', 'have brought', 'it today'], a: 'C', why: 'Neither of = مفرد → has brought' },
        { type: 'wp', parts: ['Neither my sister', 'nor my brother', 'have got a passport', "so we can't travel in summer"], a: 'C', why: 'قاعدة القرب: brother الأقرب = مفرد → has got' },
        { type: 'wp', parts: ['A number of students', 'is', 'absent today', 'because they have an exam'], a: 'B', why: 'A number of = some = جمع → are' },
        { type: 'wp', parts: ['Everyone', 'have', 'to study hard', 'if they want to pass the exam'], a: 'B', why: 'Everyone = مفرد → has to' },
        { type: 'wp', parts: ['Neither of the girls', 'have', "a pen, so she can't", 'write the exam'], a: 'B', why: 'Neither of = مفرد → has' },
        { type: 'wp', parts: ['Each of the teachers', "don't usually", 'give homework', 'on Fridays in the evening'], a: 'B', why: 'Each of = مفرد → doesn\'t usually' }
      ,
        { s: 'None of the answers ___ correct.', a: 'is', pool: ['is', 'are', 'were', 'be'], why: 'none = مفرد → is' },
        { s: 'Every student ___ a book.', a: 'has', pool: ['has', 'have', 'are having', 'having'], why: 'every = مفرد → has' },
        { s: 'A number of people ___ waiting outside.', a: 'are', pool: ['are', 'is', 'was', 'has'], why: 'a number of = بعض → جمع' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH5.quiz = window.ER_CH5.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
