latihan-matematika-web/
├── client/                         # Front-end (React + Vite)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                 # Pengatur alur screen (Menu -> Pilihan Soal -> Quiz -> Hasil)
│       ├── index.css               # Styling (diadaptasi dari style.css lama Anda)
│       ├── utils/
│       │   └── mathUtils.js        # Generator soal perkalian 1x1 digit & formatter waktu
│       └── components/
│           ├── HomeScreen.jsx      # Menu utama: Prisma (Coming Soon) & Latihan Perkalian
│           ├── QuestionCountScreen.jsx # Pilihan jumlah soal: 10, 20, 30, 40, 50
│           ├── QuizScreen.jsx      # Layar pengerjaan soal, timer, & instant feedback
│           └── ResultScreen.jsx    # Layar skor akhir, akurasi, & riwayat jawaban
│
└── server/                         # Back-end (Express - kerangka siap pakai)
    ├── package.json
    └── src/
        ├── index.js                # Entry point server Express
        ├── routes/
        │   └── api.js              # Endpoint API (misal: simpan riwayat skor / data Prisma)
        └── controllers/
            └── sessionController.js