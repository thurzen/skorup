// Original practice content written for SkorUp. Format mirrors the computer-delivered IELTS.

export const ieltsReading = {
  id: 'ielts-reading',
  test: 'IELTS', skill: 'R',
  title: 'IELTS Academic Reading — Passage 1',
  minutes: 20,
  instructions: 'You should spend about 20 minutes on Questions 1–13, which are based on the reading passage below.',
  passages: [
    {
      title: 'Cooling the Concrete Jungle',
      paragraphs: [
        { label: 'A', text: 'On a still summer evening, the centre of a large city can be as much as 7°C warmer than the farmland that surrounds it. This phenomenon, known as the urban heat island, was first described in the 1810s by the amateur meteorologist Luke Howard, who compared thermometer readings taken in central London with those from the surrounding countryside. Howard attributed the difference largely to the burning of fuel in homes and factories, an explanation that turned out to be only partly correct.' },
        { label: 'B', text: "Modern researchers recognise several interacting causes. Dark surfaces such as asphalt roads and tar roofs absorb up to 95 per cent of incoming sunlight and release it slowly as heat after sunset, which is why the temperature gap between city and countryside is usually greatest at night rather than in the afternoon. Tall buildings compound the problem by trapping long-wave radiation between their walls, a geometry that scientists call the 'urban canyon'. Meanwhile, the replacement of soil and vegetation with impermeable materials means that less water is available for evaporation, a process that would otherwise cool the air in much the same way that sweat cools the skin." },
        { label: 'C', text: 'The consequences extend well beyond discomfort. During the European heatwave of 2003, mortality rates in Paris rose most sharply in districts with the least green space, and similar patterns have since been documented in Chicago and Melbourne. Higher temperatures also accelerate the chemical reactions that produce ground-level ozone, worsening air quality, and they push up demand for air conditioning, which in turn releases more waste heat into the streets — a feedback loop that engineers find particularly difficult to break.' },
        { label: 'D', text: "Among the most widely tested remedies is the 'cool roof'. By coating roofs with reflective white or pale-coloured materials, cities can lower roof surface temperatures by more than 20°C on sunny days. New York's CoolRoofs programme, launched in 2009, has painted over ten million square feet of rooftop, largely using volunteer labour. Critics point out, however, that cool roofs offer little benefit in cities with cold winters, where the extra heat absorbed by a dark roof can reduce heating bills." },
        { label: 'E', text: "Vegetation offers a more versatile solution. A mature street tree can transpire several hundred litres of water on a hot day, and the shade it casts can keep the pavement beneath it up to 15°C cooler than exposed surfaces. Medellín in Colombia created a network of thirty 'green corridors' along roads and waterways between 2016 and 2019, and city officials reported an average reduction of 2°C in the areas affected. Trees, though, take decades to reach full size, and they require reliable irrigation, which can be a serious constraint in drought-prone regions." },
        { label: 'F', text: 'Some researchers argue that the most effective interventions are those built into urban design from the outset. Narrow streets orientated to catch prevailing winds, courtyards that create pockets of shade, and building materials with high thermal mass have kept traditional settlements in hot climates comfortable for centuries without mechanical cooling. Planners in several Gulf cities are now studying these older techniques, although adapting them to the scale of a modern metropolis remains a considerable challenge.' },
        { label: 'G', text: 'What is clear is that no single measure will be sufficient. As climate models predict more frequent and intense heatwaves, the urban heat island is likely to become one of the defining public health problems of the century. The cities that cope best, experts suggest, will be those that combine reflective surfaces, abundant greenery and climate-sensitive design, and that treat heat not as a seasonal inconvenience but as a permanent feature of urban life.' },
      ],
    },
  ],
  groups: [
    {
      range: [1, 5], type: 'tfng',
      heading: 'Questions 1–5',
      instructions: 'Do the following statements agree with the information given in the reading passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
      questions: [
        { id: 1, text: "Luke Howard's explanation for the urban heat island was entirely accurate.", answer: 'FALSE', explain: 'Paragraf A: "an explanation that turned out to be only partly correct" — "entirely" kontradiksi dengan "only partly".' },
        { id: 2, text: 'The temperature difference between cities and the countryside is usually largest at night.', answer: 'TRUE', explain: 'Paragraf B: "usually greatest at night rather than in the afternoon". Parafrase: greatest = largest.' },
        { id: 3, text: "The term 'urban canyon' was first used by researchers in Chicago.", answer: 'NOT GIVEN', explain: 'Istilah urban canyon ada di B, Chicago ada di C, tetapi teks tidak pernah menyebut siapa yang pertama memakai istilah itu. Jebakan klasik: dua kata kunci dari paragraf berbeda.' },
        { id: 4, text: 'In Paris in 2003, districts with less green space saw greater increases in deaths.', answer: 'TRUE', explain: 'Paragraf C: "mortality rates in Paris rose most sharply in districts with the least green space".' },
        { id: 5, text: "Most of the work in New York's CoolRoofs programme was carried out by paid contractors.", answer: 'FALSE', explain: 'Paragraf D: "largely using volunteer labour" — volunteer ≠ paid contractors.' },
      ],
    },
    {
      range: [6, 8], type: 'mcq',
      heading: 'Questions 6–8',
      instructions: 'Choose the correct letter, A, B, C or D.',
      questions: [
        { id: 6, text: 'According to paragraph C, why is the problem caused by air conditioning difficult to solve?', options: ['It is too expensive for most households.', 'It creates a cycle that reinforces itself.', 'It directly produces ground-level ozone.', 'Engineers disagree about its effects.'], answer: 1, explain: '"which in turn releases more waste heat… a feedback loop" = siklus yang memperkuat dirinya sendiri.' },
        { id: 7, text: 'What limitation of cool roofs does the writer mention?', options: ['They are difficult to install on older buildings.', 'They gradually lose their reflective properties.', 'They may increase heating costs in cold climates.', 'They only work on completely flat roofs.'], answer: 2, explain: 'Paragraf D: di kota bermusim dingin, atap gelap justru mengurangi tagihan pemanas — jadi cool roof bisa menaikkan biaya pemanas.' },
        { id: 8, text: 'The writer mentions traditional settlements in paragraph F to show that', options: ['modern buildings are poorly designed.', 'older design principles can reduce heat without machines.', 'Gulf cities have stopped using air conditioning.', 'materials with high thermal mass are costly.'], answer: 1, explain: '"comfortable for centuries without mechanical cooling" = tanpa mesin.' },
      ],
    },
    {
      range: [9, 13], type: 'gap',
      heading: 'Questions 9–13',
      instructions: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
      questions: [
        { id: 9, text: 'Dark surfaces release the sunlight they absorb as heat after ____.', answer: ['sunset'], explain: 'Paragraf B: "release it slowly as heat after sunset".' },
        { id: 10, text: 'Replacing soil with impermeable materials reduces cooling through ____.', answer: ['evaporation'], explain: 'Paragraf B: "less water is available for evaporation".' },
        { id: 11, text: 'Higher temperatures speed up the formation of ground-level ____.', answer: ['ozone'], explain: 'Paragraf C: "accelerate the chemical reactions that produce ground-level ozone".' },
        { id: 12, text: 'On a hot day, a mature street tree may transpire several hundred ____ of water.', answer: ['litres', 'liters'], explain: 'Paragraf E: "several hundred litres of water". Ejaan Amerika (liters) juga diterima.' },
        { id: 13, text: "Medellín's project created thirty ____ along roads and waterways.", answer: ['green corridors'], explain: "Paragraf E: \"thirty 'green corridors'\". Dua kata — sesuai batas." },
      ],
    },
  ],
}

export const ieltsListening = {
  id: 'ielts-listening',
  test: 'IELTS', skill: 'L',
  title: 'IELTS Listening — Parts 1 & 2',
  reviewSeconds: 120,
  parts: [
    {
      title: 'Part 1',
      intro: 'You will hear a telephone conversation between a receptionist at a sports centre and a man who wants to join a class. First, you have some time to look at questions 1 to 7.',
      readSeconds: 20,
      accent: 'en-GB',
      script: [
        { speaker: 'Narrator', text: 'Part 1. You will hear a telephone conversation between a receptionist at a sports centre and a man who wants to join a class. Now listen carefully and answer questions 1 to 7.', pauseAfter: 1 },
        { speaker: 'Receptionist (F)', text: 'Good morning, Riverside Sports Centre, Emma speaking. How can I help?' },
        { speaker: 'Caller (M)', text: "Hi. I'd like to join one of your evening classes, and I was hoping to register over the phone." },
        { speaker: 'Receptionist (F)', text: 'Of course. Can I take your name first?' },
        { speaker: 'Caller (M)', text: "Yes, it's Daniel Hartley. That's H, A, R, T, L, E, Y." },
        { speaker: 'Receptionist (F)', text: 'Thank you, Mr Hartley. And which class are you interested in?' },
        { speaker: 'Caller (M)', text: "I was thinking about the yoga class on Tuesdays, but a friend told me it's always full." },
        { speaker: 'Receptionist (F)', text: "I'm afraid your friend is right. The Tuesday class has a waiting list. But we've just started a pilates class on Thursday evenings, which is quite similar." },
        { speaker: 'Caller (M)', text: 'Oh, that sounds fine. What time does it start?' },
        { speaker: 'Receptionist (F)', text: 'It used to begin at half past six, but from this month it starts at seven fifteen and finishes at eight fifteen.' },
        { speaker: 'Caller (M)', text: 'Seven fifteen is better for me, actually. And how much does it cost?' },
        { speaker: 'Receptionist (F)', text: "For a block of ten sessions it's sixty-five pounds. If you're a member of the centre, it's forty-eight." },
        { speaker: 'Caller (M)', text: "I'm not a member yet, so I'll pay the full price for now." },
        { speaker: 'Receptionist (F)', text: "That's fine. Do you have any injuries or health conditions the instructor should know about?" },
        { speaker: 'Caller (M)', text: "Just an old knee injury from playing football. My back used to be a problem too, but that's fine now." },
        { speaker: 'Receptionist (F)', text: "I'll make a note of the knee. One more thing: you'll need to bring your own mat, as we stopped providing them last year. Towels are available at reception." },
        { speaker: 'Caller (M)', text: "No problem, I've got one. Where exactly is the class held?" },
        { speaker: 'Receptionist (F)', text: "In Studio 3, which is on the first floor, next to the café." },
        { speaker: 'Caller (M)', text: 'Great. Thanks very much.', pauseAfter: 1 },
      ],
      groups: [
        {
          range: [1, 7], type: 'gap', heading: 'Questions 1–7',
          instructions: 'Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.',
          formTitle: 'Riverside Sports Centre — Class Registration',
          questions: [
            { id: 1, text: 'Surname: Daniel ____', answer: ['hartley'], explain: 'Nama dieja: H-A-R-T-L-E-Y. Ejaan salah = jawaban salah.' },
            { id: 2, text: 'Class chosen: ____ (Thursday evenings)', answer: ['pilates'], explain: 'Yoga penuh (distractor) → beralih ke pilates.' },
            { id: 3, text: 'Start time: ____ p.m.', answer: ['7.15', '7:15', 'seven fifteen', '7 15'], explain: 'Distractor "half past six" adalah jadwal lama ("used to begin").' },
            { id: 4, text: 'Cost for non-members: £____', answer: ['65', 'sixty-five', 'sixty five'], explain: '£48 adalah harga member — bukan untuk caller.' },
            { id: 5, text: 'Health note: old ____ injury', answer: ['knee'], explain: 'Back problem sudah sembuh ("that\'s fine now") — distractor.' },
            { id: 6, text: 'Must bring own ____', answer: ['mat'], explain: 'Towels disediakan di reception; mat harus dibawa sendiri.' },
            { id: 7, text: 'Location: Studio 3, first floor, next to the ____', answer: ['café', 'cafe'], explain: '"next to the café".' },
          ],
        },
      ],
    },
    {
      title: 'Part 2',
      intro: 'You will hear a volunteer warden talking to visitors at a nature reserve. First, you have some time to look at questions 8 to 10.',
      readSeconds: 15,
      accent: 'en-GB',
      script: [
        { speaker: 'Narrator', text: 'Part 2. You will hear a volunteer warden talking to a group of visitors at a nature reserve. Listen and answer questions 8 to 10.', pauseAfter: 1 },
        { speaker: 'Warden (M)', text: "Welcome to Marsh Hollow Nature Reserve. My name's Peter, and I'm one of the volunteer wardens here. Before we set off, let me tell you a little about the site." },
        { speaker: 'Warden (M)', text: "Many visitors assume this was always farmland, and it's true that there were farms nearby. But until 1985, the land you're standing on was actually a gravel quarry. When the digging stopped, the pits filled with water, and that's how the lakes were formed." },
        { speaker: 'Warden (M)', text: "Now, a lot of people ask about our otters. Most visitors come in the afternoon, and some stay until the evening hoping to see them. But in fact your best chance is very early in the morning, before the paths get busy." },
        { speaker: 'Warden (M)', text: "Finally, please note that the eastern trail is closed this week. The sign at the gate says it's closed for repairs, but that's an old sign. The real reason is flooding after last week's storms. The birds nesting there are actually fine." },
        { speaker: 'Warden (M)', text: 'Right, if you follow me, we will start at the main hide.', pauseAfter: 1 },
      ],
      groups: [
        {
          range: [8, 10], type: 'mcq', heading: 'Questions 8–10',
          instructions: 'Choose the correct letter, A, B or C.',
          questions: [
            { id: 8, text: 'Before it became a reserve, the site was', options: ['farmland.', 'a gravel quarry.', 'a military base.'], answer: 1, explain: '"until 1985… was actually a gravel quarry". "Farmland" disebut sebagai asumsi yang salah.' },
            { id: 9, text: 'The best time to see otters is', options: ['early in the morning.', 'in the afternoon.', 'in the evening.'], answer: 0, explain: 'Afternoon/evening adalah kebiasaan pengunjung — distractor. Jawaban: "very early in the morning".' },
            { id: 10, text: 'The eastern trail is currently closed because of', options: ['repairs.', 'flooding.', 'nesting birds.'], answer: 1, explain: '"that\'s an old sign. The real reason is flooding" — pola koreksi klasik IELTS.' },
          ],
        },
      ],
    },
  ],
}

export const ieltsWritingChart = {
  title: 'Share of household energy from renewable sources (%)',
  years: ['2000', '2010', '2020'],
  series: [
    { name: 'Germany', values: [6, 17, 41] },
    { name: 'Brazil', values: [41, 45, 48] },
    { name: 'Japan', values: [3, 9, 20] },
    { name: 'Indonesia', values: [2, 4, 11] },
  ],
}

export const ieltsWriting = {
  id: 'ielts-writing',
  test: 'IELTS', skill: 'W',
  title: 'IELTS Writing — Task 1 & Task 2',
  minutes: 60,
  tasks: [
    {
      key: 'task1', evalTask: 'ielts-task1', label: 'Part 1', minWords: 150, suggestedMinutes: 20,
      prompt: 'The chart below shows the percentage of household energy obtained from renewable sources in four countries in 2000, 2010 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: true,
      keywords: [['renewable'], ['percentage', 'per cent', 'percent', '%', 'proportion', 'share'], ['germany'], ['brazil'], ['japan'], ['indonesia'], ['2000'], ['2020']],
    },
    {
      key: 'task2', evalTask: 'ielts-task2', label: 'Part 2', minWords: 250, suggestedMinutes: 40,
      prompt: 'Some people believe that governments should invest more money in public transport than in building new roads.\n\nTo what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
      keywords: [['public transport', 'buses', 'trains', 'railway', 'metro'], ['road'], ['government', 'authorities', 'state'], ['invest', 'funding', 'spend', 'budget'], ['traffic', 'congestion'], ['pollution', 'emission', 'environment']],
    },
  ],
}

export const ieltsWritingGeneralTask1 = {
  key: 'task1', evalTask: 'ielts-letter', label: 'Part 1', minWords: 150, suggestedMinutes: 20,
  prompt: 'You recently stayed at a hotel and left a valuable item in your room.\n\nWrite a letter to the hotel manager. In your letter:\n• describe the item you left behind\n• explain where you think you left it\n• say what you would like the manager to do\n\nBegin your letter as follows: Dear Sir or Madam,',
  keywords: [['dear'], ['hotel'], ['room'], ['left', 'forgot'], ['could you', 'would you', 'i would be grateful', 'please'], ['yours faithfully', 'yours sincerely']],
}

export const ieltsSpeaking = {
  id: 'ielts-speaking',
  test: 'IELTS', skill: 'S',
  title: 'IELTS Speaking — Parts 1, 2 & 3',
  steps: [
    { part: 'Part 1', task: 'ielts-part1', question: "Let's talk about where you live. What do you like most about your hometown?", prep: 0, respond: 30, keywords: ['hometown', 'like'] },
    { part: 'Part 1', task: 'ielts-part1', question: 'Do you prefer studying in the morning or in the evening? Why?', prep: 0, respond: 30, keywords: ['morning', 'evening', 'because'] },
    {
      part: 'Part 2', task: 'ielts-part2', prep: 60, respond: 120,
      question: "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish.",
      cueCard: { title: 'Describe a skill you learned that you are proud of.', points: ['what the skill is', 'when and how you learned it', 'what difficulties you had while learning it'], explain: 'and explain why you are proud of it.' },
      keywords: ['learn', 'skill', 'difficult', 'proud'],
    },
    { part: 'Part 3', task: 'ielts-part3', question: 'Why do you think some adults find it hard to learn new skills?', prep: 0, respond: 45, keywords: ['adult', 'time', 'because'] },
    { part: 'Part 3', task: 'ielts-part3', question: 'Should schools focus more on practical skills than on academic knowledge?', prep: 0, respond: 45, keywords: ['school', 'practical', 'academic'] },
  ],
}

// Questions inherit their group's type (e.g. 'tfng', 'gap', 'mcq').
export const withTypes = (groups) => groups.forEach(g => g.questions.forEach(q => { q.type = q.type || g.type; if (g.options && !q.options) q.options = g.options }))
withTypes(ieltsReading.groups)
ieltsListening.parts.forEach(p => withTypes(p.groups))
