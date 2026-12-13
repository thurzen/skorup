// Original practice content written for SkorUp, following the classic TOEFL iBT task design (0–120 scale).

export const toeflReading = {
  id: 'toefl-reading',
  test: 'TOEFL', skill: 'R',
  title: 'TOEFL iBT Reading — Academic Passage',
  minutes: 18,
  passage: {
    title: 'The Domestication of the Horse',
    paragraphs: [
      'For most of human history, the horse was hunted rather than ridden. Archaeological sites across the Eurasian steppe contain large quantities of horse bones bearing butchery marks, indicating that wild horses were an important source of meat for Paleolithic hunters. The transition from prey to partner, however, was gradual, and identifying exactly when and where it occurred has proven remarkably difficult.',
      "One obstacle is that early domestic horses looked almost identical to their wild relatives. Unlike cattle or sheep, whose skeletons changed noticeably within a few generations of domestication, horses retained much of their original size and shape. Archaeologists have therefore relied on indirect evidence. At Botai, a settlement in northern Kazakhstan dating to about 3500 BCE, researchers found traces of mare's milk fats on pottery fragments, along with wear on horse teeth that some interpreted as damage caused by a bit, the rope or metal mouthpiece used to control a ridden animal.",
      "For more than a decade, Botai was widely regarded as the earliest known site of horse domestication. [A] In 2018, however, genetic analysis complicated the picture. [B] Researchers found that the Botai horses were not the ancestors of modern domestic horses at all, but of Przewalski's horse, a population long assumed to be the last truly wild horses on Earth. [C] If the Botai horses were domesticated, their descendants must later have returned to the wild, a process known as feralization. [D]",
      'The ancestors of today\'s domestic horses appear instead to have originated in the western Eurasian steppe, in the region of the lower Volga and Don rivers. A large genetic study published in 2021 traced the modern lineage to around 2200 BCE and found that it spread across Asia and Europe within a few centuries, replacing almost all other horse populations. Two genetic changes seem to have been favored by early breeders: one associated with a more docile temperament and another linked to a stronger spine, which may have made the animals better suited to carrying riders.',
      'The rapid spread of domestic horses had profound consequences. Horses allowed people to travel several times faster than on foot, transforming trade, communication, and warfare. The light, spoked-wheel chariot, which appeared at roughly the same time, gave armies unprecedented mobility. Some historians argue that the horse was as transformative for ancient societies as the steam engine would later be for industrial ones, since it compressed distances that had previously taken weeks to cross.',
    ],
  },
  questions: [
    { id: 1, type: 'mcq', para: 1, text: 'According to paragraph 1, what do the horse bones found at steppe sites indicate?', options: ['Horses were first ridden by Paleolithic people.', 'Wild horses were hunted for food.', 'Horses were domesticated earlier than cattle.', 'Horse populations declined rapidly.'], answer: 1, category: 'Factual Information', explain: '"butchery marks… an important source of meat" → diburu untuk makanan.' },
    { id: 2, type: 'mcq', para: 1, highlight: 'remarkably', text: 'The word "remarkably" in the passage is closest in meaning to', options: ['unusually', 'occasionally', 'predictably', 'slightly'], answer: 0, category: 'Vocabulary', explain: 'remarkably = to an unusual degree.' },
    { id: 3, type: 'mcq', para: 2, text: 'According to paragraph 2, why is it difficult to identify early domestic horses?', options: ['Few horse bones have survived.', 'Their skeletons changed very little after domestication.', 'Domestic horses were smaller than wild horses.', 'Cattle and sheep remains are often confused with horse remains.'], answer: 1, category: 'Factual Information', explain: '"horses retained much of their original size and shape".' },
    { id: 4, type: 'mcq', para: 2, text: 'In paragraph 2, the author mentions all of the following as evidence found at Botai EXCEPT', options: ["traces of mare's milk on pottery", 'wear on horse teeth', 'remains of chariot wheels', 'a date of around 3500 BCE'], answer: 2, category: 'Negative Factual', explain: 'Chariot hanya muncul di paragraf 5, bukan sebagai bukti Botai.' },
    { id: 5, type: 'insert', para: 3, sentence: 'This finding raised an unexpected possibility.', text: 'Look at the four squares [A] [B] [C] [D] in paragraph 3 that indicate where the following sentence could be added. Where would the sentence best fit?', options: ['[A]', '[B]', '[C]', '[D]'], answer: 2, category: 'Insert Text', explain: '"This finding" merujuk temuan genetik di kalimat sebelumnya; "unexpected possibility" dijelaskan kalimat sesudahnya (feralization).' },
    { id: 6, type: 'mcq', para: 3, text: "What can be inferred from paragraph 3 about Przewalski's horse?", options: ['It is the direct ancestor of modern domestic horses.', 'It may not be as purely wild as scientists once believed.', 'It was first discovered at Botai.', 'It became extinct after 2018.'], answer: 1, category: 'Inference', explain: 'Jika kuda Botai pernah dijinakkan lalu kembali liar, maka Przewalski\'s horse bukan "truly wild".' },
    { id: 7, type: 'mcq', para: 4, highlight: 'docile', text: 'The word "docile" in the passage is closest in meaning to', options: ['energetic', 'easily managed', 'intelligent', 'aggressive'], answer: 1, category: 'Vocabulary', explain: 'docile = calm, easy to control.' },
    { id: 8, type: 'mcq', para: 4, text: 'According to paragraph 4, which of the following is true of the modern domestic horse lineage?', options: ['It originated in northern Kazakhstan.', 'It coexisted with other horse populations for thousands of years.', 'It spread widely within a few centuries of about 2200 BCE.', 'It was identified by tooth-wear analysis.'], answer: 2, category: 'Factual Information', explain: '"traced… to around 2200 BCE… spread across Asia and Europe within a few centuries".' },
    { id: 9, type: 'mcq', para: 5, text: 'Why does the author mention "the steam engine" in paragraph 5?', options: ['To explain how chariots were built', 'To emphasize the scale of the horse\'s impact on society', 'To argue that horses were replaced by machines', 'To compare ancient and modern methods of warfare'], answer: 1, category: 'Rhetorical Purpose', explain: 'Perbandingan untuk menekankan besarnya dampak transformatif kuda.' },
    {
      id: 10, type: 'summary', points: 2,
      text: 'An introductory sentence for a brief summary of the passage is provided below. Complete the summary by selecting the THREE answer choices that express the most important ideas in the passage.',
      intro: 'The domestication of the horse was a gradual process whose timing and location have been difficult to determine.',
      options: [
        'Evidence from Botai once suggested early domestication, but genetics showed those horses were linked to Przewalski\'s horse.',
        'Cattle and sheep were domesticated in Kazakhstan before horses.',
        'Modern domestic horses descend from a western steppe population that spread rapidly after about 2200 BCE.',
        'The bit was invented by people living near the Volga and Don rivers.',
        'Domestic horses dramatically changed travel, trade, and warfare.',
        "Przewalski's horses no longer exist in the wild.",
      ],
      answer: [0, 2, 4], category: 'Prose Summary',
      explain: 'Pilih ide utama (Botai→genetik, asal Volga-Don, dampak). B, D, F adalah detail yang tidak disebut/salah.',
    },
  ],
}

export const toeflListening = {
  id: 'toefl-listening',
  test: 'TOEFL', skill: 'L',
  title: 'TOEFL iBT Listening — Academic Lecture',
  minutes: 8, // answering time after the lecture
  context: 'Listen to part of a lecture in a biology class.',
  image: 'biology',
  accent: 'en-US',
  script: [
    { speaker: 'Narrator', text: 'Listen to part of a lecture in a biology class.', pauseAfter: 1 },
    { speaker: 'Professor (M)', text: "OK, today we're going to look at bioluminescence, the production of light by living organisms. Now, most people think of fireflies, but the vast majority of bioluminescent species actually live in the ocean. Some estimates suggest that around three quarters of the animals in the deep sea produce their own light." },
    { speaker: 'Professor (M)', text: "So how does it work? Basically, it's a chemical reaction. A molecule called luciferin reacts with oxygen, and that reaction is sped up by an enzyme, luciferase. The energy is released as light rather than heat, which is why biologists sometimes call it cold light. Almost all of the energy becomes light. Compare that to an old incandescent bulb, where about ninety percent of the energy is lost as heat." },
    { speaker: 'Student (F)', text: "Professor, why would animals in the deep sea need light? Isn't it dark down there anyway?" },
    { speaker: 'Professor (M)', text: "Good question, and the darkness is exactly the point. Light is a valuable signal when there's no other light around. Let me give you three functions. First, finding food. The anglerfish has a glowing lure hanging in front of its mouth. Small fish swim toward it and, well, you can guess the rest." },
    { speaker: 'Professor (M)', text: 'Second, defense. Some squid release a cloud of glowing fluid instead of ink, which distracts predators while the squid escapes. Third, and this one is clever, camouflage. Many fish produce light on their bellies that matches the faint sunlight coming from above, so a predator looking up does not see a dark silhouette. This is called counter-illumination.' },
    { speaker: 'Professor (M)', text: "Interestingly, bioluminescence has evolved independently many times, at least forty separate times according to some researchers. It isn't something that appeared once and was passed down. Different groups of organisms arrived at the same solution separately, and that tells us something about how useful it is." },
    { speaker: 'Professor (M)', text: 'And there are practical applications for us, too. Scientists have borrowed the luciferase gene to track diseases in laboratory experiments. When cells containing the gene are active, they glow, so researchers can literally see where a tumor is growing.', pauseAfter: 1 },
  ],
  questions: [
    { id: 1, type: 'mcq', text: 'What is the lecture mainly about?', options: ['How fireflies produce light', 'The chemistry and purposes of light produced by living things', 'Why the deep ocean is dark', 'Medical uses of enzymes'], answer: 1, category: 'Gist-Content', explain: 'Topik utama: bioluminescence — cara kerja + fungsi.' },
    { id: 2, type: 'mcq', text: 'According to the professor, where do most bioluminescent species live?', options: ['In tropical forests', 'In freshwater lakes', 'In the ocean', 'In underground caves'], answer: 2, category: 'Detail', explain: '"the vast majority… actually live in the ocean".' },
    { id: 3, type: 'mcq', text: 'Why does the professor mention an incandescent bulb?', options: ['To explain how luciferase was discovered', 'To show how efficiently bioluminescence produces light', 'To describe an early experiment', 'To suggest a practical application'], answer: 1, category: 'Function/Purpose', explain: 'Kontras: hampir semua energi → cahaya vs. 90% hilang sebagai panas.' },
    { id: 4, type: 'multi', choose: 3, text: 'According to the professor, what are functions of bioluminescence? Choose 3 answers.', options: ['Attracting prey', 'Distracting predators', 'Regulating body temperature', 'Hiding from predators below', 'Communicating with mates'], answer: [0, 1, 3], category: 'Detail (multiple)', explain: 'Tiga fungsi: food (lure), defense (glowing fluid), camouflage (counter-illumination).' },
    { id: 5, type: 'mcq', replay: 'Small fish swim toward it and, well, you can guess the rest.', text: 'Listen again to part of the lecture. Then answer the question. What does the professor imply?', options: ['The anglerfish catches and eats the small fish.', 'Scientists do not know what happens next.', 'The small fish are not harmed.', 'Students should research the topic themselves.'], answer: 0, category: 'Inference / Attitude', explain: 'Implikasi humor: ikan kecil dimakan.' },
    { id: 6, type: 'mcq', text: 'What does the fact that bioluminescence evolved many times suggest?', options: ['It is a recent adaptation.', 'It offers a significant survival advantage.', 'It is difficult for organisms to produce.', 'It was inherited from a single ancestor.'], answer: 1, category: 'Inference', explain: '"tells us something about how useful it is".' },
  ],
}

export const toeflWritingIntegrated = {
  id: 'toefl-writing-integrated',
  test: 'TOEFL', skill: 'W',
  title: 'TOEFL iBT Writing — Integrated Task',
  evalTask: 'toefl-integrated',
  readSeconds: 180, writeMinutes: 20,
  reading: {
    title: 'Online Degree Programs',
    paragraphs: [
      'In recent years, many universities have expanded their fully online degree programs. Supporters argue that online learning is not only as effective as traditional classroom instruction but in several ways superior to it.',
      'First, online programs offer flexibility that leads to higher completion rates. Because students can study whenever and wherever they choose, they are less likely to drop out when work or family obligations change. Students who might otherwise abandon their studies can simply adjust their schedules.',
      'Second, online degrees are far less expensive. Students save money on housing, transportation, and textbooks, and universities save on classroom space. These savings make higher education accessible to people who could not otherwise afford it.',
      'Third, recorded lectures improve learning. In a classroom, a student who misses an important point cannot go back. Online students, by contrast, can pause and rewatch lectures as many times as they need, which allows them to master difficult material.',
    ],
  },
  lecture: [
    { speaker: 'Professor (F)', text: "The reading makes online degrees sound ideal, but the evidence doesn't really support those claims." },
    { speaker: 'Professor (F)', text: "Let's start with completion rates. Flexibility sounds great, but in practice, completion rates for fully online programs are actually lower than for campus programs, in some studies only about fifteen percent for open online courses. Why? Accountability. Without fixed class times and a teacher who notices when you're absent, many students simply fall behind and never catch up." },
    { speaker: 'Professor (F)', text: "Second, cost. Yes, students save on housing. But most universities charge exactly the same tuition for online degrees, and tuition is the biggest expense. On top of that, students need a reliable computer and fast internet, which are hidden costs that hit low-income students the hardest. So the savings are much smaller than the reading suggests." },
    { speaker: 'Professor (F)', text: "Finally, recorded lectures. In theory, students can rewatch them. But data from learning platforms show that most students watch a lecture once, and many don't finish it. More importantly, research shows that passive watching is less effective than active discussion. In a classroom, students ask questions and debate ideas, and that interaction is what really helps them master difficult material.", pauseAfter: 1 },
  ],
  prompt: 'Summarize the points made in the lecture, being sure to explain how they cast doubt on the specific points made in the reading passage.',
  sourcePoints: [['completion', 'drop out', 'dropout'], ['accountab', 'fall behind', 'fixed class', 'deadline'], ['tuition'], ['computer', 'internet', 'hidden cost'], ['once', 'rewatch', 're-watch', 'watch'], ['passive', 'interaction', 'discussion', 'active']],
}

export const toeflWritingDiscussion = {
  id: 'toefl-writing-discussion',
  test: 'TOEFL', skill: 'W',
  title: 'TOEFL iBT Writing — Academic Discussion',
  evalTask: 'toefl-discussion',
  writeMinutes: 10,
  professor: { name: 'Dr. Rivera', text: "This week we're discussing urban policy. Several European cities have banned private cars from their historic centers, allowing only pedestrians, bicycles, and public transport. Supporters say this makes cities healthier and more pleasant; critics say it hurts local businesses and people with limited mobility. Should more cities ban private cars from their city centers? Why or why not?" },
  students: [
    { name: 'Claire', text: "I think it's a great idea. Air pollution from traffic is a serious health problem, and city centers become much quieter and safer without cars. When my hometown closed its main square to traffic, people started spending more time there." },
    { name: 'Andrew', text: "I see the benefits, but a total ban seems unfair. Elderly residents and people with disabilities rely on cars, and delivery trucks need access to shops. I'd rather see high parking fees or congestion charges than an outright ban." },
  ],
  keywords: [['car'], ['city', 'center', 'centre'], ['pollution', 'air', 'health'], ['business', 'shop'], ['claire', 'andrew']],
}

export const toeflSpeaking = {
  id: 'toefl-speaking',
  test: 'TOEFL', skill: 'S',
  title: 'TOEFL iBT Speaking — Tasks 1, 2 & 4',
  tasks: [
    {
      label: 'Question 1 of 3', name: 'Independent Speaking', evalTask: 'toefl-independent',
      question: 'Some people prefer to work on projects as part of a team, while others prefer to work alone. Which do you prefer and why? Use specific reasons and examples to support your answer.',
      prep: 15, respond: 45, keywords: ['team', 'alone', 'because', 'example'],
    },
    {
      label: 'Question 2 of 3', name: 'Integrated Speaking — Campus Situation', evalTask: 'toefl-campus',
      reading: {
        seconds: 45,
        title: 'Weekend Hours for the Library Study Hall to End',
        text: 'Starting next semester, the 24-hour study hall in Morton Library will close at 10 p.m. on Fridays and Saturdays. University records show that very few students use the study hall late on weekend nights, and the savings in staffing and electricity costs will be used to extend the hours of the writing center during the week. Students who need a late-night study space on weekends may use the lounges in their residence halls.',
      },
      conversation: [
        { speaker: 'Narrator', text: 'Now listen to two students discussing the announcement.' },
        { speaker: 'Student (M)', text: 'Did you see this? They are closing the study hall early on weekends.' },
        { speaker: 'Student (F)', text: "Yeah, and honestly I think it's a bad idea. First of all, the records are misleading. During midterms and finals, the study hall is packed on weekend nights. Those are exactly the times students need it most." },
        { speaker: 'Student (M)', text: 'But they said you can use the residence hall lounges.' },
        { speaker: 'Student (F)', text: "Have you been in those lounges on a Saturday night? People are watching movies and playing music. It's impossible to concentrate. So that alternative doesn't really work.", pauseAfter: 1 },
      ],
      question: 'The woman expresses her opinion about the announcement. Briefly summarize the change and explain her reasons for disagreeing with it.',
      prep: 30, respond: 60,
      sourcePoints: [['close', '10'], ['midterm', 'final', 'exam', 'packed', 'busy'], ['lounge', 'noisy', 'noise', 'movie', 'music', 'concentrate']],
    },
    {
      label: 'Question 3 of 3', name: 'Integrated Speaking — Academic Lecture', evalTask: 'toefl-lecture',
      conversation: [
        { speaker: 'Narrator', text: 'Now listen to part of a lecture in a marketing class.' },
        { speaker: 'Professor (M)', text: 'People often decide what to do by looking at what others are doing. Psychologists call this social proof, and marketers use it in two main ways.' },
        { speaker: 'Professor (M)', text: "The first is showing popularity. Think of an online store that says 'best seller' or 'two thousand people bought this today.' Customers assume that if so many people chose the product, it must be good, so they're more likely to buy it themselves." },
        { speaker: 'Professor (M)', text: "The second is using people similar to the customer. A hotel I stayed in once had a card in the bathroom saying that most guests who stayed in this room reused their towels. Not most people in general, but guests in this very room. Towel reuse went up significantly, because people identify with others in the same situation.", pauseAfter: 1 },
      ],
      question: 'Using the points and examples from the lecture, explain the concept of social proof and the two ways marketers use it.',
      prep: 20, respond: 60,
      sourcePoints: [['social proof', 'what others'], ['popular', 'best seller', 'bought'], ['similar', 'same room', 'towel', 'identify']],
    },
  ],
}
