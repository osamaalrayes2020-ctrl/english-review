// Chapter 15 — WHO / WHOSE / WHICH / WHOM
window.ER_CH15 = {
  id: 'ch15',
  num: 'XV',
  title: 'WHO·WHOSE·WHICH',
  ar: 'who و whose و which و whom — الفرق الكامل',
  sub: 'قاعدة السؤال الواحد بتحسمهم كلهم',
  pool: null,
  intro: 'أربع كلمات متشابهات بالشكل وكل واحدة بتسأل عن شيء مختلف. الطريقة السحرية: قبل ما تختار، اسأل نفسك سؤال واحد — **عن مين بسأل؟ وهل في ملكية بالجملة؟** الجواب بيحدد الكلمة فوراً.',
  sections: [
    {
      id: 'c15s1', title: 'الخريطة: كل كلمة وسؤالها',
      blocks: [
        { t: 'map', title: 'كبسة واحدة — مين مين؟', groups: [
          { label: 'WHO', q: 'مين (الفاعل)؟ عن الأشخاص فقط', items: ['Who called you?', 'Who is your teacher?'] },
          { label: 'WHOSE', q: 'لِمَن؟ ملكية — الجواب فيه \'s أو mine', items: ['Whose phone is ringing?', 'Whose dictionary is this?'] },
          { label: 'WHICH', q: 'أيّ من مجموعة محدودة؟', items: ['Which colour do you want?', 'Which school do you go to?'] },
          { label: 'WHOM', q: 'مين (المفعول)؟ رسمي — غالباً بعد حرف جر', items: ['To whom did you speak?', 'The man to whom I wrote'] }
        ]},
        { t: 'card', tag: 'WHO = مين الفاعل', ar: 'عن الأشخاص، وهو اللي بيعمل الفعل. الجواب اسم شخص: My brother.', ex: ['Who is calling? — My brother', 'Who teaches you English? — Mr David'] },
        { t: 'card', tag: 'WHOSE = لِمَن (ملكية)', ar: 'بتسأل عن الملكية: الجواب فيه ملكية: It\'s mine / It\'s Serkan\'s. حيلة: لو بتقدر تجاوب "إلّي" أو "بتاع مين" → whose.', ex: ['Whose bag is this? — It\'s mine', 'Whose car is that? — It\'s my neighbour\'s'] },
        { t: 'card', tag: 'WHICH = أي من خيارات', ar: 'بتستخدمها لما الخيارات محدودة وواضحة: ألوان، مدارس، قمصان. الجواب واحد منهم: The blue one.', ex: ['Which one do you like? — The blue one', 'Which class are you in? — Class 5A'] },
        { t: 'card', tag: 'WHOM = مين المفعول (رسمي)', ar: 'الشخص اللي **انعمل فيه** الفعل مش اللي عمله. بتحسها رسمية، وأشهر استخدامها بعد حرف جر: to whom, with whom, for whom.', ex: ['To whom did you give the book?', 'With whom are you travelling?'] }
      ],
      quiz: [
        { s: '___ phone is ringing? — It\'s mine.', a: 'Whose', pool: ['Whose', 'Who\'s', 'Which', 'Whom'], why: 'الجواب ملكية (mine) → Whose' },
        { s: '___ is calling? — It\'s my brother.', a: "Who's", pool: ["Who's", 'Whose', 'Which', 'Whom'], why: 'نسأل عن الشخص الفاعل → Who\'s (who is)' },
        { s: '___ dictionary is this? — It\'s Serkan\'s.', a: 'Whose', pool: ['Whose', "Who's", 'Which', 'Whom'], why: 'جواب Serkan\'s = ملكية → Whose' },
        { s: '___ colour do you prefer, the red or the green?', a: 'Which', pool: ['Which', 'Who', 'Whose', 'Whom'], why: 'اختيار من خيارين محددين → Which' },
        { s: 'To ___ did you send the letter?', a: 'whom', pool: ['whom', 'who', 'whose', 'which'], why: 'بعد حرف الجر to → whom' }
      ]
    },
    {
      id: 'c15s2', title: 'المصيدة الأشهر: Who\'s و Whose نفس النطق',
      blocks: [
        { t: 'p', ar: 'Who\'s و Whose **بتنطقوا نفس النطق تماماً**، والامتحان بيستغل هالشي. الحل مش بالنطق، الحل بالتفكيك: Who\'s = **who is** مختصرة. جرّب تفكك الجملة: لو "who is" نفعت → Who\'s. لو ما نفعت والجملة عن ملكية → Whose.' },
        { t: 'compare', title: 'فكّك الجملة وبتعرف', rows: [
          { en: "Who's calling? (who is calling)", ar: 'who is نفعت → Who\'s ✓' },
          { en: 'Whose phone is ringing? (لِمَن التلفون)', ar: 'who is ما نفعت + ملكية → Whose ✓' },
          { en: "Who's going to the party? (who is going)", ar: 'who is نفعت → Who\'s ✓' },
          { en: 'Whose bag is this? (شنطة مين)', ar: 'ملكية → Whose ✓' }
        ]},
        { t: 'note', ar: 'قاعدة التهجئة: **who\'s** فيها فاصلة عليا لأنها اختصار who is. **whose** بدون فاصلة وهي كلمة الملكية. الفاصلة = هوية الشخص، بدونها = ملكيته.' }
      ],
      quiz: [
        { s: '___ brother is coming to stay? — Serkan\'s brother.', a: 'Whose', pool: ['Whose', "Who's", 'Which', 'Whom'], why: 'الجواب Serkan\'s = ملكية → Whose' },
        { s: '___ talking to Serkan? — It\'s a reporter.', a: "Who's", pool: ["Who's", 'Whose', 'Which', 'Whom'], why: 'who is talking نفعت → Who\'s' },
        { s: 'Do you know ___ bag this is? — It\'s mine.', a: 'whose', pool: ['whose', "who's", 'which', 'whom'], why: 'ملكية → whose (بسؤال غير مباشر)' },
        { s: '___ is that expensive car? — It\'s my neighbour\'s.', a: 'Whose', pool: ['Whose', "Who's", 'Which', 'Whom'], why: 'جواب ملكية → Whose' }
      ]
    },
    {
      id: 'c15s3', title: 'أسئلة توفل على الكلمات الأربع',
      blocks: [
        { t: 'note', ar: 'تدريب على مستوى الامتحان: جمل ناقصة اختر الكلمة الصح، وبعضها بدمج which و whom بمواقف صعبة.' }
      ],
      quiz: [
        { s: 'The girl ___ won the prize is my cousin.', a: 'who', pool: ['who', 'whose', 'which', 'whom'], why: 'الفاعل شخص → who (وصلة ربط)' },
        { s: 'That is the house ___ roof is red.', a: 'whose', pool: ['whose', 'who', 'which', 'whom'], why: 'ملكية (السقف تبع البيت) → whose' },
        { s: 'I bought a new phone, ___ has a great camera.', a: 'which', pool: ['which', 'who', 'whose', 'whom'], why: 'نحكي عن شيء (تلفون) مش شخص → which' },
        { s: 'The teacher to ___ I spoke was very kind.', a: 'whom', pool: ['whom', 'who', 'whose', 'which'], why: 'بعد حرف الجر to → whom' },
        { s: '___ of these two books do you want?', a: 'Which', pool: ['Which', 'Who', 'Whose', 'Whom'], why: 'اختيار من كتابين → Which' },
        { s: '___ lives next door? — The Ahmed family.', a: 'Who', pool: ['Who', 'Whose', 'Which', 'Whom'], why: 'نسأل عن أشخاص فاعلين → Who' },
        { s: 'The man ___ car was stolen called the police.', a: 'whose', pool: ['whose', 'who', 'which', 'whom'], why: 'السيارة تبع الرجل = ملكية → whose' },
        { s: '___ did you invite to the wedding?', a: 'Whom', pool: ['Whom', 'Whose', 'Which', 'Who\'s'], why: 'الجواب أشخاص انعمل فيهم الفعل (مفعول) → Whom بالصيغة الرسمية' }
      ]
    }
  ],
  quiz: []
};
window.ER_CH15.quiz = window.ER_CH15.sections.reduce(function (all, s) {
  return all.concat((s.quiz || []).map(function (q) { return Object.assign({}, q, { sec: s.title }); }));
}, []);
