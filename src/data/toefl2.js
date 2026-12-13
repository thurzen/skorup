// TOEFL iBT Set 2 — original practice content (classic 0–120 format).

export const toeflReading2 = {
  id: 'toefl-reading-2',
  test: 'TOEFL', skill: 'R',
  title: 'TOEFL iBT Reading — Academic Passage (Set 2)',
  minutes: 18,
  passage: {
    title: 'Evidence for Seafloor Spreading',
    paragraphs: [
      "In the early twentieth century, the German scientist Alfred Wegener proposed that the continents had once been joined and had since drifted apart. He pointed to the close fit between the coastlines of South America and Africa and to identical fossils found on continents now separated by oceans. Most geologists, however, rejected his idea, chiefly because Wegener could not explain what force could push enormous continents across the solid ocean floor.",
      "The missing mechanism emerged decades later from studies of the seafloor itself. During and after the Second World War, ships equipped with echo-sounding equipment mapped the ocean bottom in unprecedented detail. They revealed a vast underwater mountain chain, the mid-ocean ridge, winding for more than 60,000 kilometers around the globe. Along its crest ran a deep valley where the crust appeared to be splitting apart, and measurements showed that heat flow there was unusually high.",
      "In 1962, the American geologist Harry Hess proposed an explanation. [A] Molten rock, he suggested, rises from the mantle beneath the ridge, cools, and forms new oceanic crust. [B] This new crust is then pushed away on both sides as still more material rises behind it, so that the ocean floor moves outward like two conveyor belts. [C] Old crust, in turn, is eventually destroyed as it sinks back into the mantle at deep ocean trenches. [D]",
      "Compelling support for Hess's hypothesis came from magnetism. When lava cools, iron-rich minerals within it align with Earth's magnetic field, preserving a record of the field's direction at that moment. Geologists already knew that the planet's magnetic field periodically reverses, with north and south poles switching places. If Hess was right, the seafloor should contain parallel stripes of rock with alternating magnetic orientations, arranged symmetrically on either side of the ridge. Surveys in the 1960s found exactly this pattern.",
      "Further confirmation came from drilling. Samples of sediment and rock collected from the ocean floor showed that the crust is youngest at the ridges and becomes progressively older with distance from them. Moreover, even the oldest oceanic crust is less than 200 million years old, which is remarkably young compared with continental rocks that can exceed four billion years. This was precisely what the theory predicted, since oceanic crust is continually recycled. Together, these findings transformed Wegener's rejected idea into the foundation of modern plate tectonics.",
    ],
  },
  questions: [
    { id: 1, type: 'mcq', para: 1, text: "According to paragraph 1, why did most geologists reject Wegener's idea?", options: ['His fossil evidence was shown to be false.', 'He could not identify a force that moved the continents.', 'The coastlines of the continents did not fit together.', 'He had not studied the ocean floor.'], answer: 1, category: 'Factual Information', explain: '"could not explain what force could push enormous continents".' },
    { id: 2, type: 'mcq', para: 2, highlight: 'unprecedented', text: 'The word "unprecedented" in the passage is closest in meaning to', options: ['expensive', 'never seen before', 'inaccurate', 'gradual'], answer: 1, category: 'Vocabulary', explain: 'unprecedented = belum pernah terjadi sebelumnya.' },
    { id: 3, type: 'mcq', para: 2, text: 'According to paragraph 2, which of the following was discovered along the crest of the mid-ocean ridge?', options: ['Very old fossils', 'Unusually low temperatures', 'A valley where the crust seemed to be separating', 'Large deposits of iron'], answer: 2, category: 'Factual Information', explain: '"a deep valley where the crust appeared to be splitting apart".' },
    { id: 4, type: 'insert', para: 3, sentence: 'In this way, the ocean floor is constantly being renewed.', text: 'Look at the four squares [A] [B] [C] [D] in paragraph 3. Where would the sentence best fit?', options: ['[A]', '[B]', '[C]', '[D]'], answer: 3, category: 'Insert Text', explain: '"In this way" merangkum seluruh siklus — pembentukan (B) dan penghancuran (C) — sehingga paling tepat di akhir paragraf.' },
    { id: 5, type: 'mcq', para: 3, text: 'Why does the author compare the ocean floor to "two conveyor belts"?', options: ['To show that the process is controlled by humans', 'To illustrate how new crust moves away from the ridge in opposite directions', 'To explain why trenches are deep', 'To suggest that the process happens quickly'], answer: 1, category: 'Rhetorical Purpose', explain: 'Analogi gerakan keluar ke dua arah.' },
    { id: 6, type: 'mcq', para: 4, text: 'According to paragraph 4, why do volcanic rocks record the direction of Earth\'s magnetic field?', options: ['Iron-rich minerals align with the field as the lava cools.', 'The magnetic field heats the rocks.', 'The rocks contain fossils of magnetic organisms.', 'The rocks reverse their direction every year.'], answer: 0, category: 'Factual Information', explain: '"iron-rich minerals… align with Earth\'s magnetic field".' },
    { id: 7, type: 'mcq', para: 4, text: 'What can be inferred from paragraph 4 about the magnetic stripes?', options: ['They were predicted before they were observed.', 'They are found only in the Atlantic Ocean.', 'They disproved the idea of magnetic reversals.', 'Wegener discovered them.'], answer: 0, category: 'Inference', explain: '"If Hess was right, the seafloor should contain…" lalu "Surveys… found exactly this pattern".' },
    { id: 8, type: 'mcq', para: 5, highlight: 'progressively', text: 'The word "progressively" in the passage is closest in meaning to', options: ['suddenly', 'steadily', 'rarely', 'partly'], answer: 1, category: 'Vocabulary', explain: 'progressively = secara bertahap/terus-menerus.' },
    { id: 9, type: 'mcq', para: 5, text: 'According to paragraph 5, why is oceanic crust much younger than continental rock?', options: ['It forms only in warm climates.', 'It is continually destroyed and replaced.', 'It is protected by sediment.', 'It was formed after the continents drifted.'], answer: 1, category: 'Factual Information', explain: '"oceanic crust is continually recycled".' },
    {
      id: 10, type: 'summary', points: 2,
      text: 'Complete the summary by selecting the THREE answer choices that express the most important ideas in the passage.',
      intro: "Evidence from the ocean floor eventually explained how continents could move, as Wegener had proposed.",
      options: [
        'Mapping of the seafloor revealed a global mid-ocean ridge where the crust appears to be splitting.',
        'Wegener noticed that South America and Africa had similar coastlines.',
        'Hess proposed that new crust forms at ridges and is destroyed at trenches.',
        'Echo-sounding equipment was first developed during the Second World War.',
        'Symmetrical magnetic stripes and the age pattern of the crust confirmed seafloor spreading.',
        'Continental rocks can be more than four billion years old.',
      ],
      answer: [0, 2, 4], category: 'Prose Summary',
      explain: 'Ide utama: penemuan ridge → hipotesis Hess → bukti magnetik & usia kerak. Pilihan lain adalah detail.',
    },
  ],
}

export const toeflListening2 = {
  id: 'toefl-listening-2',
  test: 'TOEFL', skill: 'L',
  title: 'TOEFL iBT Listening — Campus Conversation',
  minutes: 6,
  context: 'Listen to a conversation between a student and a librarian.',
  imageLabel: 'Campus Conversation',
  accent: 'en-US',
  script: [
    { speaker: 'Narrator', text: 'Listen to a conversation between a student and a university librarian.', pauseAfter: 1 },
    { speaker: 'Student (M)', text: "Hi. I'm writing a paper for my environmental history class, and I need some local newspapers from the 1950s. The online catalog says they're in the special collections room, but the door's locked." },
    { speaker: 'Librarian (F)', text: "Right, special collections is only open in the afternoons on weekdays, from one to five. But even then, you'd need to make an appointment, because the papers from that period are fragile." },
    { speaker: 'Student (M)', text: "Oh. My paper's due a week from Monday, so I was hoping to start today." },
    { speaker: 'Librarian (F)', text: "Well, there's another option. Most of those newspapers have been digitized. You won't find them in our regular catalog, though. They're in a separate regional archive database. You can access it from any campus computer, or from home if you log in with your student ID." },
    { speaker: 'Student (M)', text: "Really? That's great. Is everything in there?" },
    { speaker: 'Librarian (F)', text: "Not quite. The digitized collection has the main daily paper, but a few smaller weekly papers were never scanned. If your topic is about a particular town, those weeklies can be really valuable, so it might still be worth booking a session in special collections later." },
    { speaker: 'Student (M)', text: "My topic is actually the flood of 1955 in the river valley, so the small towns there would matter." },
    { speaker: 'Librarian (F)', text: "Then I'd definitely start with the database today to get the big picture, and book an appointment for Thursday afternoon to look at the weeklies. I'll write down the database name for you.", pauseAfter: 1 },
  ],
  questions: [
    { id: 1, type: 'mcq', text: 'Why does the student go to see the librarian?', options: ['To return some newspapers', 'To find old newspapers for a paper', 'To ask for a job in the library', 'To complain about the catalog'], answer: 1, category: 'Gist-Purpose', explain: 'Ia butuh koran lokal 1950-an untuk paper.' },
    { id: 2, type: 'mcq', text: 'Why does the student need an appointment to use special collections?', options: ['The room is being renovated.', 'The newspapers from that period are fragile.', 'Only graduate students may use it.', 'The librarian is busy in the mornings.'], answer: 1, category: 'Detail', explain: '"you\'d need to make an appointment, because the papers… are fragile".' },
    { id: 3, type: 'mcq', text: 'What does the librarian say about the digitized newspapers?', options: ['They are in the regular catalog.', 'They can only be read in the library.', 'They are in a separate database that can be accessed from home.', 'They include every local paper.'], answer: 2, category: 'Detail', explain: 'Database terpisah, bisa dari rumah dengan student ID.' },
    { id: 4, type: 'mcq', replay: 'Not quite. The digitized collection has the main daily paper, but a few smaller weekly papers were never scanned.', text: 'Listen again to part of the conversation. Why does the librarian say "Not quite"?', options: ['To correct the student\'s assumption that everything is online', 'To show she does not know the answer', 'To suggest the database is unreliable', 'To change the topic'], answer: 0, category: 'Function', explain: 'Mengoreksi asumsi bahwa semua koran sudah didigitalkan.' },
    { id: 5, type: 'mcq', text: 'What will the student probably do next?', options: ['Change his paper topic', 'Ask his professor for an extension', 'Use the database today and visit special collections on Thursday', 'Wait until special collections opens this afternoon'], answer: 2, category: 'Inference', explain: 'Saran librarian: database hari ini, janji Kamis sore.' },
  ],
}

export const toeflWritingIntegrated2 = {
  id: 'toefl-writing-integrated-2',
  test: 'TOEFL', skill: 'W',
  title: 'TOEFL iBT Writing — Integrated Task (Set 2)',
  evalTask: 'toefl-integrated',
  readSeconds: 180, writeMinutes: 20,
  reading: {
    title: 'The Four-Day School Week',
    paragraphs: [
      'A growing number of rural school districts have moved from a five-day to a four-day school week, lengthening each school day to compensate. Advocates argue that the change benefits districts, teachers, and students alike.',
      'First, a four-day week saves money. Districts spend less on transportation, heating, and support staff when buildings are closed one extra day each week. For districts with tight budgets, these savings can be redirected to classroom resources.',
      'Second, the schedule helps attract and keep teachers. Many rural districts struggle to compete with the higher salaries offered in cities. A three-day weekend is an appealing benefit that costs nothing, and districts that adopt it report more applications for teaching positions.',
      'Third, student attendance improves. Because families can schedule medical appointments and other activities on the free weekday, students miss fewer school days, which means they spend more time learning.',
    ],
  },
  lecture: [
    { speaker: 'Professor (M)', text: "The four-day week has become popular, but when you look at the evidence, the benefits described in the reading are much weaker than they appear." },
    { speaker: 'Professor (M)', text: "Take the savings. Studies of districts that made the switch found that they saved only about one to two percent of their budgets. Why so little? Because the biggest costs, teacher salaries and benefits, don't change at all. And some districts end up paying for childcare programs on the fifth day, which eats into the savings." },
    { speaker: 'Professor (M)', text: "Now, teacher recruitment. It's true that the schedule attracts applicants at first. But once neighboring districts adopt the same schedule, the advantage disappears. And some teachers report that the longer days are exhausting, so in several districts, teacher turnover hasn't really improved after a few years." },
    { speaker: 'Professor (M)', text: "Finally, attendance. Students may miss fewer days, but total instructional time often goes down, because the longer days don't fully make up for the lost day. Worse, younger students struggle to concentrate in the last hour of a long day. Several studies found that test scores, especially in math, actually declined slightly after the switch.", pauseAfter: 1 },
  ],
  prompt: 'Summarize the points made in the lecture, being sure to explain how they cast doubt on the specific points made in the reading passage.',
  sourcePoints: [['one to two percent', '1 to 2', '1-2', 'two percent', 'small saving', 'little'], ['salar', 'childcare', 'child care'], ['neighbor', 'neighbour', 'other districts', 'disappear'], ['exhaust', 'tired', 'turnover'], ['instructional time', 'less time', 'total time'], ['concentrat', 'test score', 'math', 'decline']],
}

export const toeflWritingDiscussion2 = {
  id: 'toefl-writing-discussion-2',
  test: 'TOEFL', skill: 'W',
  title: 'TOEFL iBT Writing — Academic Discussion (Set 2)',
  evalTask: 'toefl-discussion',
  subject: 'education policy',
  writeMinutes: 10,
  professor: { name: 'Dr. Okafor', text: "Many young adults leave university without knowing how to budget, manage debt, or save for the future. Some universities now require every student, regardless of major, to complete a course in personal finance before graduating. Should universities make a personal finance course mandatory for all students? Why or why not?" },
  students: [
    { name: 'Kelly', text: "Yes, absolutely. Financial mistakes in your twenties, like credit card debt, can follow you for years. A single required course could prevent a lot of problems, and it's useful no matter what career you choose." },
    { name: 'Paul', text: "I understand the goal, but students already have very full schedules. Personal finance information is available for free online. I think it should be an elective, so students who are interested can take it without forcing everyone else." },
  ],
  keywords: [['financ', 'money', 'budget'], ['course', 'class'], ['student'], ['debt', 'saving', 'credit'], ['kelly', 'paul']],
}

export const toeflSpeaking2 = {
  id: 'toefl-speaking-2',
  test: 'TOEFL', skill: 'S',
  title: 'TOEFL iBT Speaking — Tasks 1, 2 & 4 (Set 2)',
  tasks: [
    {
      label: 'Question 1 of 3', name: 'Independent Speaking', evalTask: 'toefl-independent',
      question: 'Some students prefer to take online classes, while others prefer to attend classes in person. Which do you prefer and why? Use specific reasons and examples to support your answer.',
      prep: 15, respond: 45, keywords: ['online', 'in person', 'because', 'example'],
    },
    {
      label: 'Question 2 of 3', name: 'Integrated Speaking — Campus Situation', evalTask: 'toefl-campus',
      reading: {
        seconds: 45,
        title: 'Cafeteria to Offer Reusable Containers Only',
        text: 'Beginning in the spring semester, the campus cafeteria will stop providing disposable take-out containers. Instead, students who want to take food out of the cafeteria will pay a one-time deposit of five dollars for a reusable container, which they can return for a clean one at each visit. The university expects this change to significantly reduce waste and lower the cafeteria\'s purchasing costs.',
      },
      conversation: [
        { speaker: 'Narrator', text: 'Now listen to two students discussing the announcement.' },
        { speaker: 'Student (F)', text: "Have you seen the cafeteria notice? I think it's a really smart move." },
        { speaker: 'Student (M)', text: 'Really? Five dollars sounds like a lot.' },
        { speaker: 'Student (F)', text: "But you only pay it once, and you get it back if you return the container. So it's not really a cost. Plus, have you looked at the trash cans near the library? They're overflowing with those foam boxes every afternoon. This would fix that." },
        { speaker: 'Student (M)', text: "I guess so. What if I forget to bring it back?" },
        { speaker: 'Student (F)', text: "That's the other good thing. They're putting return bins in the dorms and the library, not just the cafeteria, so it's easy. I'm sure most people will get used to it in a week or two.", pauseAfter: 1 },
      ],
      question: 'The woman expresses her opinion about the cafeteria\'s plan. Briefly summarize the plan and explain her reasons for supporting it.',
      prep: 30, respond: 60,
      sourcePoints: [['reusable', 'container'], ['deposit', 'five dollars', 'get it back', 'refund'], ['trash', 'waste', 'foam', 'overflow'], ['bin', 'dorm', 'library', 'easy']],
    },
    {
      label: 'Question 3 of 3', name: 'Integrated Speaking — Academic Lecture', evalTask: 'toefl-lecture',
      conversation: [
        { speaker: 'Narrator', text: 'Now listen to part of a lecture in a biology class.' },
        { speaker: 'Professor (F)', text: 'Some animals survive harsh conditions by drastically lowering their activity, a strategy biologists call dormancy. Let me describe two quite different forms of it.' },
        { speaker: 'Professor (F)', text: "The first is hibernation, which is a response to cold and food shortage in winter. Take the ground squirrel. Its body temperature drops close to freezing, and its heart slows from a couple of hundred beats a minute to just a handful. By using so little energy, it can survive for months on the fat it stored in the autumn." },
        { speaker: 'Professor (F)', text: "The second is estivation, which is basically the summer version: a response to heat and drought. Certain desert frogs, for example, bury themselves underground when the ponds dry up. They form a protective layer of skin that keeps moisture in, and they stay inactive, sometimes for more than a year, until the rains return.", pauseAfter: 1 },
      ],
      question: 'Using the points and examples from the lecture, explain the two types of dormancy described by the professor.',
      prep: 20, respond: 60,
      sourcePoints: [['dormancy', 'lower', 'activity'], ['hibernat', 'cold', 'winter'], ['squirrel', 'heart', 'temperature', 'fat'], ['estivat', 'heat', 'drought', 'summer'], ['frog', 'underground', 'skin', 'moisture', 'rain']],
    },
  ],
}
