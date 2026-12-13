import { ieltsListening, ieltsReading, ieltsSpeaking, ieltsWriting } from './ielts.js'
import { ieltsListening2, ieltsReading2, ieltsSpeaking2, ieltsWriting2 } from './ielts2.js'
import { toeflListening, toeflReading, toeflSpeaking, toeflWritingDiscussion, toeflWritingIntegrated } from './toefl.js'
import { toeflListening2, toeflReading2, toeflSpeaking2, toeflWritingDiscussion2, toeflWritingIntegrated2 } from './toefl2.js'

// Each entry is one practice set. `runner` picks the exam engine, `data` is the set's content.
export const catalog = [
  { id: 'ielts-listening', runner: 'ielts-listening', data: ieltsListening, set: 1, test: 'IELTS', skill: 'L', title: 'Listening — Parts 1 & 2', topic: 'Sports centre booking · Nature reserve tour', duration: '~8 menit + 2 menit review', questions: 10, desc: 'Audio diputar sekali, tanpa pause/replay. Review 2 menit di akhir.' },
  { id: 'ielts-listening-2', runner: 'ielts-listening', data: ieltsListening2, set: 2, test: 'IELTS', skill: 'L', title: 'Listening — Parts 1 & 3', topic: 'Bike tour booking · Student presentation', duration: '~7 menit + 2 menit review', questions: 10, desc: 'Form completion + diskusi akademik 3 pembicara (Part 3).' },
  { id: 'ielts-reading', runner: 'ielts-reading', data: ieltsReading, set: 1, test: 'IELTS', skill: 'R', title: 'Academic Reading — Passage 1', topic: 'Urban heat islands', duration: '20 menit', questions: 13, desc: 'T/F/NG, multiple choice, sentence completion. Highlighter & notes.' },
  { id: 'ielts-reading-2', runner: 'ielts-reading', data: ieltsReading2, set: 2, test: 'IELTS', skill: 'R', title: 'Academic Reading — Passage 2', topic: 'Citizen science', duration: '20 menit', questions: 13, desc: 'Matching headings, Yes/No/Not Given, summary completion.' },
  { id: 'ielts-writing', runner: 'ielts-writing', data: ieltsWriting, set: 1, test: 'IELTS', skill: 'W', title: 'Writing — Task 1 & Task 2', topic: 'Bar chart: renewable energy · Essay: public transport', duration: '60 menit', questions: 2, desc: 'Bar chart (GT: surat) + opinion essay, word counter, evaluasi 4 kriteria.' },
  { id: 'ielts-writing-2', runner: 'ielts-writing', data: ieltsWriting2, set: 2, test: 'IELTS', skill: 'W', title: 'Writing — Task 1 & Task 2', topic: 'Line graph: museum visitors · Essay: school starting age', duration: '60 menit', questions: 2, desc: 'Line graph (GT: surat ke tetangga) + discuss-both-views essay.' },
  { id: 'ielts-speaking', runner: 'ielts-speaking', data: ieltsSpeaking, set: 1, test: 'IELTS', skill: 'S', title: 'Speaking — Parts 1, 2 & 3', topic: 'Hometown · A skill you are proud of', duration: '~11 menit', questions: 5, desc: 'Examiner virtual, cue card 1 menit persiapan, rekaman & waveform.' },
  { id: 'ielts-speaking-2', runner: 'ielts-speaking', data: ieltsSpeaking2, set: 2, test: 'IELTS', skill: 'S', title: 'Speaking — Parts 1, 2 & 3', topic: 'Music · A time you helped someone', duration: '~11 menit', questions: 5, desc: 'Topik baru dengan alur dan timer yang sama dengan tes asli.' },
  { id: 'toefl-reading', runner: 'toefl-reading', data: toeflReading, set: 1, test: 'TOEFL', skill: 'R', title: 'Reading — Academic Passage', topic: 'Domestication of the horse', duration: '18 menit', questions: 10, desc: 'Linear Next/Back, review screen, Insert Text & Prose Summary.' },
  { id: 'toefl-reading-2', runner: 'toefl-reading', data: toeflReading2, set: 2, test: 'TOEFL', skill: 'R', title: 'Reading — Academic Passage', topic: 'Seafloor spreading', duration: '18 menit', questions: 10, desc: 'Geologi: vocabulary, inference, rhetorical purpose, summary.' },
  { id: 'toefl-listening', runner: 'toefl-listening', data: toeflListening, set: 1, test: 'TOEFL', skill: 'L', title: 'Listening — Academic Lecture', topic: 'Bioluminescence', duration: '~4 menit audio + 8 menit', questions: 6, desc: 'Catat selama lecture. Navigasi satu arah (tanpa Back).' },
  { id: 'toefl-listening-2', runner: 'toefl-listening', data: toeflListening2, set: 2, test: 'TOEFL', skill: 'L', title: 'Listening — Campus Conversation', topic: 'Student & librarian', duration: '~3 menit audio + 6 menit', questions: 5, desc: 'Percakapan kampus: purpose, detail, function (replay), inference.' },
  { id: 'toefl-writing-integrated', runner: 'toefl-writing-integrated', data: toeflWritingIntegrated, set: 1, test: 'TOEFL', skill: 'W', title: 'Writing — Integrated Task', topic: 'Online degree programs', duration: '3 + ~3 + 20 menit', questions: 1, desc: 'Baca 3 menit → teks hilang → lecture → beep → tulis 20 menit.' },
  { id: 'toefl-writing-integrated-2', runner: 'toefl-writing-integrated', data: toeflWritingIntegrated2, set: 2, test: 'TOEFL', skill: 'W', title: 'Writing — Integrated Task', topic: 'Four-day school week', duration: '3 + ~3 + 20 menit', questions: 1, desc: 'Reading pro vs lecture kontra, 3 poin bantahan.' },
  { id: 'toefl-writing-discussion', runner: 'toefl-writing-discussion', data: toeflWritingDiscussion, set: 1, test: 'TOEFL', skill: 'W', title: 'Writing — Academic Discussion', topic: 'Banning cars from city centers', duration: '10 menit', questions: 1, desc: 'Respons forum diskusi kelas, 100+ kata.' },
  { id: 'toefl-writing-discussion-2', runner: 'toefl-writing-discussion', data: toeflWritingDiscussion2, set: 2, test: 'TOEFL', skill: 'W', title: 'Writing — Academic Discussion', topic: 'Mandatory personal finance course', duration: '10 menit', questions: 1, desc: 'Respons forum diskusi kelas, 100+ kata.' },
  { id: 'toefl-speaking', runner: 'toefl-speaking', data: toeflSpeaking, set: 1, test: 'TOEFL', skill: 'S', title: 'Speaking — Independent & Integrated', topic: 'Teamwork · Study hall hours · Social proof', duration: '~9 menit', questions: 3, desc: 'Preparation & Response timer, beep, waveform, transkrip otomatis.' },
  { id: 'toefl-speaking-2', runner: 'toefl-speaking', data: toeflSpeaking2, set: 2, test: 'TOEFL', skill: 'S', title: 'Speaking — Independent & Integrated', topic: 'Online classes · Reusable containers · Dormancy', duration: '~9 menit', questions: 3, desc: 'Tiga tugas baru dengan alur read → listen → prep → respond.' },
]

export const catalogById = (id) => catalog.find(c => c.id === id)
export const skillName = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' }

// Next set to practise for a skill: the first one never attempted, else the least recently attempted.
export function nextSet(test, skill, attempts) {
  const sets = catalog.filter(c => c.test === test && c.skill === skill)
  const last = (id) => attempts.find(a => a.examId === id)?.date || ''
  return sets.find(s => !last(s.id)) || [...sets].sort((a, b) => last(a.id).localeCompare(last(b.id)))[0]
}
