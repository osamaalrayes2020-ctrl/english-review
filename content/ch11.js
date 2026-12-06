// Chapter 11 — Wrong-part gym: 20 mixed questions (نادي حدّد الغلط المنوّع)
window.ER_CH11 = {
  id: 'ch11',
  num: 'XI',
  title: 'FIND THE MISTAKE',
  ar: 'نادي حدّد الغلط — 20 سؤال منوّع',
  sub: 'أفعال حالة · أزمنة · مطابقة · حروف جر — كل المصايد بمكان واحد',
  pool: null,
  intro: 'كل جملة فيها **جزء واحد غلط** (A أو B أو C أو D). الأسئلة بتجمع كل اللي درسناه: أفعال الحالة، المضارع، المطابقة، حروف الجر. اضغط حرف الجزء الغلط.',
  sections: [
    {
      id: 'c11s1', title: 'الأسئلة العشرون',
      blocks: [
        { t: 'note', ar: 'قبل ما تبدأ، تذكّر الأربع مصايد الأشهر: **1)** فعل حالة + ING = غلط. **2)** usually + مستمر = غلط. **3)** doesn\'t + فعل فيه s = غلط. **4)** الأيام بتاخد on مش in أو at.' }
      ],
      quiz: [
        { type: 'wp', parts: ['Neither of the students', 'have got a pen, so', "they can't", 'write the exam'], a: 'B', why: 'Neither of = مفرد → has got' },
        { type: 'wp', parts: ['My father', 'is having a new car', 'but he', "doesn't drive it every day"], a: 'B', why: 'امتلاك = حالة → has a new car (بدون ING)' },
        { type: 'wp', parts: ['The students', 'are usually arriving', 'late', 'on Mondays in the morning'], a: 'B', why: 'usually = عادة → بسيط: usually arrive' },
        { type: 'wp', parts: ['She', "doesn't has", 'enough time to study', 'at the moment because of work'], a: 'B', why: "doesn't بتلغي الـ s → doesn't have" },
        { type: 'wp', parts: ['We', 'have got an exam', 'in Monday morning', 'so we are studying now'], a: 'C', why: 'الأيام بتاخد on → on Monday morning' },
        { type: 'wp', parts: ['Sarah', 'is knowing', 'the answer, but she', "doesn't want to tell anyone"], a: 'B', why: 'know فعل حالة → knows' },
        { type: 'wp', parts: ['The teacher', "don't usually give", 'homework', 'on Fridays in the evening'], a: 'B', why: 'The teacher مفرد → doesn\'t usually give' },
        { type: 'wp', parts: ['He', 'has got two brothers, but', "he don't have", 'any sisters at all'], a: 'C', why: 'he مفرد → doesn\'t have' },
        { type: 'wp', parts: ['My friends', 'are studying', 'at the moment because they', 'have an exam in next week'], a: 'D', why: 'next week بدون in → next week' },
        { type: 'wp', parts: ['The shop', 'opens at 8:00', 'in the morning and', 'is closing at 10:00 every night'], a: 'D', why: 'جدول ثابت → بسيط: closes at 10:00' },
        { type: 'wp', parts: ['Each of the boys', 'have got', 'a laptop, but', 'none of them has brought it today'], a: 'B', why: 'Each of = مفرد → has got' },
        { type: 'wp', parts: ['My mother', "doesn't has got", 'any money', "at the moment, so she can't go shopping"], a: 'B', why: "doesn't + has = غلط مزدوج → hasn't got / doesn't have" },
        { type: 'wp', parts: ['The meeting', 'is in Monday', 'at 10:00', "in the morning, don't be late"], a: 'B', why: 'الأيام بتاخد on → on Monday' },
        { type: 'wp', parts: ['He', 'has been working', 'here since 2020, and he', 'still have the same job'], a: 'D', why: 'he مفرد → still has' },
        { type: 'wp', parts: ['They', 'have got a car', "but they doesn't use", 'it very often'], a: 'C', why: 'they جمع → don\'t use' },
        { type: 'wp', parts: ['The number of students', 'in this class', 'are increasing', 'every year because of the new program'], a: 'C', why: 'The number = مفرد → is increasing' },
        { type: 'wp', parts: ['She', 'is having a headache', 'at the moment, so she', "doesn't want to go to school"], a: 'B', why: 'بالمنهاج headache حالة → has a headache' },
        { type: 'wp', parts: ['We usually', 'have English classes', 'at Mondays', 'but not in the evening'], a: 'C', why: 'الأيام بتاخد on → on Mondays' },
        { type: 'wp', parts: ['Neither my brother nor my sister', 'have got', 'a passport, so', "we can't travel in summer"], a: 'B', why: 'قاعدة القرب: sister الأقرب = مفرد → has got' },
        { type: 'wp', parts: ['The train', 'is usually arriving', 'at 7:30 in the morning', "but today it's late"], a: 'B', why: 'usually = عادة → بسيط: usually arrives' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH11.quiz = window.ER_CH11.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
