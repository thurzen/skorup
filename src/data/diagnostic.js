// ~15-minute placement quiz covering all four skills.
export const diagnostic = {
  listening: {
    seconds: 180,
    intro: 'Dengarkan percakapan singkat (diputar sekali), lalu jawab 4 soal.',
    script: [
      { speaker: 'Narrator', text: 'You will hear a student talking to a university librarian.', pauseAfter: 1 },
      { speaker: 'Student (M)', text: "Hi, I'm trying to find some journals for my economics assignment, but the online catalogue says they're unavailable." },
      { speaker: 'Librarian (F)', text: "Ah, the older economics journals were moved to the basement archive last month while we renovate the second floor. They're not unavailable, just not on the shelves." },
      { speaker: 'Student (M)', text: 'Can I go down there myself?' },
      { speaker: 'Librarian (F)', text: "Not directly, I'm afraid. You fill in a request form at the front desk, and a member of staff brings the journals up. It usually takes about twenty minutes, but on Mondays it can take up to an hour." },
      { speaker: 'Student (M)', text: "Today's Monday, isn't it? Hmm. My assignment is due on Wednesday, so I'll submit the request now and come back after my lecture.", pauseAfter: 1 },
    ],
    questions: [
      { id: 'dl1', type: 'mcq', text: 'Why can\'t the student find the journals on the shelves?', options: ['They have been lost.', 'They were moved to an archive.', 'They are being repaired.'], answer: 1 },
      { id: 'dl2', type: 'mcq', text: 'How does a student get journals from the archive?', options: ['By going to the basement', 'By ordering them online', 'By completing a form at the front desk'], answer: 2 },
      { id: 'dl3', type: 'mcq', text: 'How long might the student need to wait today?', options: ['About twenty minutes', 'Up to an hour', 'Until Wednesday'], answer: 1 },
      { id: 'dl4', type: 'mcq', text: 'What will the student do next?', options: ['Submit a request and return later', 'Ask for an extension', 'Look for the journals online'], answer: 0 },
    ],
  },
  reading: {
    seconds: 300,
    title: 'The Four-Day Week',
    text: [
      'In 2022, more than sixty British companies took part in a six-month trial of a four-day working week, in which employees worked eighty per cent of their usual hours for the same pay. Organisers reported that revenue stayed broadly the same over the trial period, while staff reported lower levels of stress and fewer sick days.',
      'Most participating companies chose to continue with the shorter week after the trial ended. However, critics noted that the firms had volunteered to take part, so they may have been unusually well suited to the scheme. Sectors such as healthcare and hospitality, where staff must be physically present, were under-represented.',
    ],
    questions: [
      { id: 'dr1', type: 'tfng', text: 'Employees in the trial received less pay.', answer: 'FALSE' },
      { id: 'dr2', type: 'tfng', text: 'Staff took fewer days off because of illness during the trial.', answer: 'TRUE' },
      { id: 'dr3', type: 'tfng', text: 'The trial was funded by the British government.', answer: 'NOT GIVEN' },
      { id: 'dr4', type: 'mcq', text: 'What concern do critics raise about the trial?', options: ['Revenue fell sharply.', 'The companies may not represent the wider economy.', 'Employees worked longer hours.', 'The trial was too long.'], answer: 1 },
      { id: 'dr5', type: 'mcq', text: 'The word "under-represented" suggests that healthcare and hospitality firms were', options: ['excluded by law', 'present in small numbers', 'the most successful', 'unwilling to report results'], answer: 1 },
    ],
  },
  writing: {
    seconds: 300,
    evalTask: 'diagnostic',
    prompt: 'In 80–120 words, answer: Is it better to study a foreign language at school or by living in the country where it is spoken? Give reasons.',
    keywords: [['language'], ['school', 'classroom'], ['country', 'abroad', 'living'], ['because', 'since', 'as']],
  },
  speaking: {
    prep: 15, respond: 45,
    question: 'Describe a place in your city where you like to spend your free time, and explain why you like it.',
    keywords: ['place', 'because', 'free time'],
  },
}
