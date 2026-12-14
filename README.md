# SkorUp — Simulator IELTS & TOEFL iBT

Aplikasi web persiapan IELTS (Academic/General) dan TOEFL iBT dengan simulasi antarmuka ujian berbasis komputer, modul taktik, diagnostik, dan evaluasi Writing/Speaking berbasis rubrik.

**Coba langsung (gratis, tanpa install):** https://thurzen.github.io/skorup/

Di iPhone/Android: buka link di browser, lalu pilih *Add to Home Screen*. Untuk mendapatkan versi terbaru, buka **Pengaturan → Info aplikasi → Cek update**.

## Menjalankan

```powershell
cd F:\Aplikasi\skorup
npm install
npm run dev      # http://localhost:5180 (termasuk mock API /api/evaluate/*)
npm run build && npm run preview
```

## Struktur

| Folder | Isi |
| --- | --- |
| `src/exams/` | Engine tiap section: IELTS Reading/Listening/Writing/Speaking, TOEFL Reading/Listening/Writing (Integrated & Academic Discussion)/Speaking |
| `src/components/exam/` | Split pane resizable, highlighter + sticky notes, question palette + flag, audio player ketat, recorder + waveform, timer dial |
| `src/data/` | Bank soal orisinal, modul pembelajaran, diagnostik, katalog |
| `src/lib/evaluator/` | Mesin rubrik (IELTS TR/CC/LR/GRA, FC/LR/GRA/P; TOEFL 0–5 / 0–4), dipakai server dan fallback browser |
| `server/mockApi.js` | Endpoint `POST /api/evaluate/writing`, `POST /api/evaluate/speaking`, `GET /api/health` |
| `src/store/` | LocalStorage (profil, skor, progres, catatan, draf) + IndexedDB (rekaman Speaking) |

## Menghubungkan model AI sungguhan

`server/mockApi.js` memilih provider dari `EVAL_PROVIDER`. Tambahkan provider yang mengekspor
`evaluateWriting(payload)` dan `evaluateSpeaking(payload)` dengan bentuk respons yang sama
(`overall`, `scaled`, `criteria[]`, `feedback.tips[]`, `upgrades[]`). Untuk backend terpisah,
isi base URL di halaman **Pengaturan → Endpoint evaluasi AI**. Jika endpoint tidak terjangkau,
aplikasi otomatis memakai mesin rubrik lokal.

## Catatan

- Skor Writing/Speaking dari mesin rubrik adalah **estimasi heuristik**, bukan skor resmi.
- Audio memakai Web Speech API (TTS). Isi `src` pada baris skrip untuk memakai file audio asli.
- Transkrip Speaking otomatis butuh Chrome/Edge; tanpa mikrofon, jawaban bisa diketik.
- Format TOEFL mengikuti iBT klasik (skala 0–120, Integrated tasks) sesuai spesifikasi proyek.
