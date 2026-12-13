// IELTS Set 2 — original practice content.
import { withTypes } from './ielts.js'

export const ieltsReading2 = {
  id: 'ielts-reading-2',
  test: 'IELTS', skill: 'R',
  title: 'IELTS Academic Reading — Passage 2',
  minutes: 20,
  passages: [
    {
      title: 'Science in the Hands of the Public',
      paragraphs: [
        { label: 'A', text: "Every December since 1900, thousands of volunteers across the Americas have spent a day counting birds. The Christmas Bird Count, originally proposed as an alternative to a holiday tradition of hunting, has become one of the longest-running wildlife surveys in the world. Its records, gathered almost entirely by amateurs, have allowed ornithologists to show that many North American species have shifted their winter ranges northwards by an average of around 60 kilometres over the past half-century." },
        { label: 'B', text: "Projects of this kind are now grouped under the label 'citizen science': research in which members of the public collect or analyse data alongside professional scientists. The idea is not new — before science became a salaried profession in the nineteenth century, most naturalists were amateurs — but the internet has transformed its scale. Online platforms now host thousands of projects, from classifying distant galaxies to transcribing handwritten weather logs from old ships, and some attract more than a million registered participants." },
        { label: 'C', text: "The most obvious advantage is reach. A research team of a dozen people cannot monitor every pond in a country or listen to every hour of recorded whale song, but tens of thousands of volunteers can. In 2007, an online project asked volunteers to sort images of galaxies by shape; it was expected to take years, yet the first million classifications arrived within a single day. Volunteers have also made discoveries that professionals missed, including a previously unknown type of galaxy first noticed by a Dutch schoolteacher." },
        { label: 'D', text: "Sceptics, however, question whether data collected by untrained people can be trusted. Volunteers may misidentify species, record observations inconsistently, or concentrate their efforts in convenient places such as parks near cities while ignoring remote areas. These concerns are not imaginary: early analyses of some butterfly surveys, for example, appeared to show dramatic population changes that turned out to reflect changes in where volunteers chose to walk rather than in the butterflies themselves." },
        { label: 'E', text: "In response, project designers have developed a range of safeguards. Many tasks are broken into simple steps and shown to several volunteers independently, so that a classification is accepted only when a majority agree. Statistical models can correct for uneven sampling effort, and experts routinely check a random portion of submissions. Studies comparing volunteer and professional data have found that, with such controls in place, accuracy is often comparable — and occasionally higher, because volunteers are less likely to suffer from the fatigue of performing the same task for hours." },
        { label: 'F', text: "Perhaps the most underrated benefit, though, lies in what participation does for the volunteers. Surveys suggest that people who take part in citizen science projects gain a better understanding of how research works and become more willing to support evidence-based policy. In this sense, citizen science may be valuable not only for the data it produces but also for the relationship it builds between scientists and the society that funds them." },
      ],
    },
  ],
  groups: [
    {
      range: [1, 5], type: 'match', heading: 'Questions 1–5',
      instructions: 'Reading passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below.',
      options: [
        'A long-running survey reveals a shift',
        'Old practice, new scale',
        'Methods for improving reliability',
        'Speed and unexpected discoveries',
        'The cost of training volunteers',
        'Doubts about the quality of the evidence',
        'Benefits that go beyond research results',
        'Why professionals reject amateur help',
      ],
      questions: [
        { id: 1, text: 'Paragraph B', answer: 1, explain: 'B: "The idea is not new… but the internet has transformed its scale" → old practice, new scale.' },
        { id: 2, text: 'Paragraph C', answer: 3, explain: 'C: sejuta klasifikasi dalam sehari + penemuan galaksi baru → speed & unexpected discoveries.' },
        { id: 3, text: 'Paragraph D', answer: 5, explain: 'D: "Sceptics… question whether data… can be trusted".' },
        { id: 4, text: 'Paragraph E', answer: 2, explain: 'E: "safeguards" — majority agreement, statistical models, expert checks.' },
        { id: 5, text: 'Paragraph F', answer: 6, explain: 'F: manfaat bagi relawan & hubungan sains–masyarakat. Heading (i) cocok untuk A, bukan pilihan.' },
      ],
    },
    {
      range: [6, 9], type: 'ynng', heading: 'Questions 6–9',
      instructions: 'Do the following statements agree with the views of the writer in the reading passage? Choose YES, NO or NOT GIVEN.',
      questions: [
        { id: 6, text: 'Citizen science only became possible because of the internet.', answer: 'NO', explain: 'B: "The idea is not new" — sebelum abad ke-19 kebanyakan naturalis adalah amatir.' },
        { id: 7, text: 'Concerns about the reliability of volunteer data are justified in some cases.', answer: 'YES', explain: 'D: "These concerns are not imaginary" + contoh survei kupu-kupu.' },
        { id: 8, text: 'Volunteers should be paid for the work they contribute.', answer: 'NOT GIVEN', explain: 'Penulis tidak membahas pembayaran relawan.' },
        { id: 9, text: 'The effect of citizen science on public attitudes is given too little attention.', answer: 'YES', explain: 'F: "the most underrated benefit" = kurang diperhatikan.' },
      ],
    },
    {
      range: [10, 13], type: 'gap', heading: 'Questions 10–13',
      instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
      questions: [
        { id: 10, text: 'The Christmas Bird Count began as an alternative to ____.', answer: ['hunting'], explain: 'A: "an alternative to a holiday tradition of hunting".' },
        { id: 11, text: 'A new type of galaxy was first noticed by a ____.', answer: ['schoolteacher'], explain: 'C: "a Dutch schoolteacher" — satu kata.' },
        { id: 12, text: 'Some butterfly surveys seemed to show population changes that actually reflected where volunteers chose to ____.', answer: ['walk'], explain: 'D: "where volunteers chose to walk".' },
        { id: 13, text: 'Volunteers may be more accurate than professionals because they are less affected by ____.', answer: ['fatigue'], explain: 'E: "less likely to suffer from the fatigue".' },
      ],
    },
  ],
}
withTypes(ieltsReading2.groups)

export const ieltsListening2 = {
  id: 'ielts-listening-2',
  test: 'IELTS', skill: 'L',
  title: 'IELTS Listening — Parts 1 & 3',
  reviewSeconds: 120,
  parts: [
    {
      title: 'Part 1',
      intro: 'You will hear a woman phoning a company that rents out bicycles to tourists. First, you have some time to look at questions 1 to 6.',
      readSeconds: 20, accent: 'en-GB',
      script: [
        { speaker: 'Narrator', text: 'Part 1. You will hear a woman phoning a bicycle hire company. Now listen carefully and answer questions 1 to 6.', pauseAfter: 1 },
        { speaker: 'Assistant (M)', text: 'Good afternoon, City Cycle Hire. How can I help you?' },
        { speaker: 'Customer (F)', text: "Hello. I'd like to book bikes for a guided tour this weekend. There will be four of us." },
        { speaker: 'Assistant (M)', text: 'Lovely. We have two tours: the river tour, which is about fifteen kilometres, and the castle tour, which is a bit longer at twenty-two kilometres.' },
        { speaker: 'Customer (F)', text: "My parents are coming, so I think the shorter one is better. We'll do the river tour." },
        { speaker: 'Assistant (M)', text: 'Fine. Which day would you prefer? Saturday is almost fully booked, I\'m afraid, but Sunday has plenty of space.' },
        { speaker: 'Customer (F)', text: "Sunday's fine. What time does it leave?" },
        { speaker: 'Assistant (M)', text: 'The tour leaves at ten thirty, but please arrive fifteen minutes early so we can adjust the seats. So, ten fifteen.' },
        { speaker: 'Customer (F)', text: 'OK. And where do we meet?' },
        { speaker: 'Assistant (M)', text: "Our shop is on Bridge Street, but on Sundays the tours start from the car park behind the railway station, because the street is closed for the market." },
        { speaker: 'Customer (F)', text: 'Behind the station. Got it. And the price?' },
        { speaker: 'Assistant (M)', text: "It's eighteen pounds per person, which includes a helmet. A lock is an extra two pounds, but on a guided tour you won't really need one." },
        { speaker: 'Customer (F)', text: 'Great. Can I have the booking under my name? It\'s Sarah Whitcombe. W, H, I, T, C, O, M, B, E.' },
        { speaker: 'Assistant (M)', text: "Thank you, Ms Whitcombe. Oh, and one more thing. Please bring some form of photo ID, such as a driving licence, for each adult. It's our insurance requirement.", pauseAfter: 1 },
      ],
      groups: [
        {
          range: [1, 6], type: 'gap', heading: 'Questions 1–6',
          instructions: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
          formTitle: 'City Cycle Hire — Tour Booking',
          questions: [
            { id: 1, text: 'Tour chosen: the ____ tour (15 km)', answer: ['river'], explain: 'Castle tour (22 km) terlalu panjang untuk orang tuanya.' },
            { id: 2, text: 'Day: ____', answer: ['sunday'], explain: 'Saturday hampir penuh → Sunday.' },
            { id: 3, text: 'Arrive at: ____ a.m.', answer: ['10.15', '10:15', 'ten fifteen', '10 15'], explain: 'Tur berangkat 10.30, tetapi diminta datang 15 menit lebih awal.' },
            { id: 4, text: 'Meeting point: car park behind the ____', answer: ['station', 'railway station'], explain: 'Bridge Street adalah toko; pada hari Minggu tur mulai dari belakang stasiun.' },
            { id: 5, text: 'Price per person: £____ (helmet included)', answer: ['18', 'eighteen'], explain: 'Lock £2 adalah opsional — distractor.' },
            { id: 6, text: 'Each adult must bring photo ____', answer: ['id', 'identification'], explain: '"some form of photo ID".' },
          ],
        },
      ],
    },
    {
      title: 'Part 3',
      intro: 'You will hear two students, Ben and Lucy, discussing their group presentation with their tutor. First, you have some time to look at questions 7 to 10.',
      readSeconds: 20, accent: 'en-GB',
      script: [
        { speaker: 'Narrator', text: 'Part 3. You will hear two students, Ben and Lucy, discussing their presentation on urban gardens with their tutor. Listen and answer questions 7 to 10.', pauseAfter: 1 },
        { speaker: 'Tutor (M)', text: "So, how's the presentation on community gardens coming along?" },
        { speaker: 'Lucy (F)', text: "Quite well, I think. We originally planned to focus on the environmental benefits, but most of the research we found was about the social side, so that's become our main theme." },
        { speaker: 'Ben (M)', text: 'Yes, especially how gardens bring together neighbours who would never normally meet.' },
        { speaker: 'Tutor (M)', text: 'Good. And what about your data? You mentioned a survey.' },
        { speaker: 'Ben (M)', text: "We sent out a questionnaire, but only about thirty people replied, so we decided interviews would give us more depth. We've done eight so far." },
        { speaker: 'Tutor (M)', text: "That sounds sensible. What's been the most difficult part?" },
        { speaker: 'Lucy (F)', text: "Honestly, it's been agreeing on the structure. Finding sources was easy, and we share the workload fairly, but we kept changing the order of the sections." },
        { speaker: 'Tutor (M)', text: "That's common. My advice would be to start with one real garden as a case study, and then move to the general points. Audiences remember stories better than statistics." },
        { speaker: 'Ben (M)', text: "That's a good idea. We could use the garden on Mill Lane. The volunteers there were really helpful.", pauseAfter: 1 },
      ],
      groups: [
        {
          range: [7, 10], type: 'mcq', heading: 'Questions 7–10',
          instructions: 'Choose the correct letter, A, B or C.',
          questions: [
            { id: 7, text: 'What is now the main theme of the presentation?', options: ['environmental benefits', 'social benefits', 'the cost of gardens'], answer: 1, explain: 'Rencana awal environmental, tetapi berubah ke social side.' },
            { id: 8, text: 'Why did the students decide to use interviews?', options: ['The questionnaire had too few replies.', 'Their tutor recommended it.', 'Interviews were quicker.'], answer: 0, explain: '"only about thirty people replied".' },
            { id: 9, text: 'What has been the biggest difficulty for the students?', options: ['finding sources', 'dividing the work', 'organising the sections'], answer: 2, explain: 'Sources mudah, workload adil — masalahnya urutan bagian.' },
            { id: 10, text: 'The tutor suggests the students should begin with', options: ['some statistics.', 'a case study.', 'a definition.'], answer: 1, explain: '"start with one real garden as a case study".' },
          ],
        },
      ],
    },
  ],
}
ieltsListening2.parts.forEach(p => withTypes(p.groups))

export const ieltsWriting2 = {
  id: 'ielts-writing-2',
  test: 'IELTS', skill: 'W',
  title: 'IELTS Writing — Task 1 & Task 2 (Set 2)',
  minutes: 60,
  chart: {
    type: 'line', max: 5, yLabel: 'Visitors (millions)',
    title: 'Annual visitors to three museums, 2010–2022 (millions)',
    years: ['2010', '2013', '2016', '2019', '2022'],
    series: [
      { name: 'Science Museum', values: [3.2, 3.6, 4.1, 4.4, 3.1] },
      { name: 'Art Gallery', values: [2.5, 2.4, 2.6, 2.9, 3.3] },
      { name: 'History Museum', values: [1.1, 1.5, 1.9, 2.6, 2.2] },
    ],
  },
  tasks: [
    {
      key: 'task1', evalTask: 'ielts-task1', label: 'Part 1', minWords: 150, suggestedMinutes: 20, chart: true,
      prompt: 'The graph below shows the number of annual visitors to three museums in a European city between 2010 and 2022.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      keywords: [['visitor'], ['museum'], ['science'], ['art'], ['history'], ['million'], ['2010'], ['2022']],
    },
    {
      key: 'task2', evalTask: 'ielts-task2', label: 'Part 2', minWords: 250, suggestedMinutes: 40,
      prompt: 'Some people think children should begin formal education at a very early age. Others believe they should not start school until they are at least seven years old.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
      keywords: [['children', 'child'], ['school', 'education'], ['early', 'young'], ['seven', '7', 'later'], ['play'], ['on the other hand', 'however', 'whereas']],
    },
  ],
  generalTask1: {
    key: 'task1', evalTask: 'ielts-letter', label: 'Part 1', minWords: 150, suggestedMinutes: 20,
    prompt: 'Your neighbour has recently started doing building work on their house, and the noise is causing you problems.\n\nWrite a letter to your neighbour. In your letter:\n• explain what the problem is\n• describe how it is affecting you\n• suggest what could be done to solve it\n\nBegin your letter as follows: Dear ...,',
    keywords: [['dear'], ['noise', 'noisy'], ['building', 'work', 'construction'], ['sleep', 'work from home', 'children', 'concentrate'], ['could you', 'would you', 'suggest', 'perhaps'], ['yours sincerely', 'best wishes', 'kind regards']],
  },
}

export const ieltsSpeaking2 = {
  id: 'ielts-speaking-2',
  test: 'IELTS', skill: 'S',
  title: 'IELTS Speaking — Parts 1, 2 & 3 (Set 2)',
  steps: [
    { part: 'Part 1', task: 'ielts-part1', question: "Let's talk about music. What kind of music do you enjoy listening to?", prep: 0, respond: 30, keywords: ['music', 'listen'] },
    { part: 'Part 1', task: 'ielts-part1', question: 'Did you learn to play a musical instrument when you were a child?', prep: 0, respond: 30, keywords: ['instrument', 'child', 'learn'] },
    {
      part: 'Part 2', task: 'ielts-part2', prep: 60, respond: 120,
      question: "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to think about what you're going to say.",
      cueCard: { title: 'Describe a time when you helped someone.', points: ['who you helped', 'what the situation was', 'how you helped them'], explain: 'and explain how you felt about helping this person.' },
      keywords: ['help', 'felt', 'because'],
    },
    { part: 'Part 3', task: 'ielts-part3', question: 'Do you think people today are less willing to help strangers than in the past?', prep: 0, respond: 45, keywords: ['stranger', 'past', 'today'] },
    { part: 'Part 3', task: 'ielts-part3', question: 'Should schools require students to do volunteer work?', prep: 0, respond: 45, keywords: ['school', 'volunteer', 'student'] },
  ],
}
