# Latihan Berhitung Cepat (Matematika Dasar)

Aplikasi web interaktif untuk melatih kecepatan dan ketepatan berhitung matematika dasar dalam sesi 10 soal. Dibangun dengan **HTML5**, **CSS3 modern (*dark mode*)**, dan **Vanilla JavaScript** tanpa framework atau dependensi eksternal.

## Fitur Utama

- **5 Mode Operasi Hitung :** 
  - **Penjumlahan (`+`)**: dua bilangan acak pada rentang `25–499`.
  - **Pengurangan (`−`)**: bilangan acak `25–999` dan `15–999` dengan pengurutan otomatis sehingga hasil selalu non-negatif.
  - **Perkalian (`×`)**: bilangan 3 digit (`100–999`) × 2 digit (`10–99`).
  - **Pembagian (`÷`)**: bilangan 3 digit (`100–999`) ÷ 1 digit (`2–9`) yang dijamin habis dibagi bulat tanpa sisa.
  - **Mode Campuran (`±`)**: kombinasi acak dari keempat operasi di atas pada setiap soal.
- **Sesi Latihan 10 Soal:** soal dibuat secara acak setiap kali sesi dimulai, dilengkapi *progress bar*, penghitung skor langsung, dan tombol **Batalkan Sesi**.
- **Timer Kecepatan Real-time:** mengukur total waktu sesi (`MM:SS.d`) serta durasi pengerjaan per soal menggunakan `performance.now()`.
- **Ringkasan Skor Akhir:** menampilkan skor (`X / 10`), persentase akurasi, total waktu, rata-rata waktu per soal, predikat hasil, dan rincian pembahasan untuk seluruh 10 soal.
- **Antarmuka Dark Mode Responsif:** nyaman digunakan di desktop maupun perangkat mobile, dengan `tabular-nums` agar angka timer dan soal tetap stabil saat berubah.

## Struktur Proyek

```text
latihan-matematika/
├── index.html   # Struktur halaman (layar pengaturan, kuis, dan hasil)
├── style.css    # Desain dark mode responsif tanpa framework
├── app.js       # Generator soal acak, timer, state sesi, dan evaluasi jawaban
└── README.md    # Dokumentasi proyek
```

## Cara Menjalankan di Lokal

### 1. Clone Repositori

```bash
git clone https://github.com/Rofiq354/latihan-matematika-web.git
cd latihan-matematika-web
```

### 2. Jalankan Server Lokal (Direkomendasikan)

Gunakan Python HTTP server bawaan:

```bash
python3 -m http.server 8000
```

Lalu buka browser dan kunjungi:

```text
http://localhost:8000
```

### 3. Alternatif Tanpa Server

Karena aplikasi ini tidak memakai modul ES eksternal maupun panggilan jaringan, Anda juga dapat membuka file `index.html` secara langsung di browser (klik dua kali dari file manager).

## Cara Menggunakan

1. Pilih salah satu mode operasi hitung (**Penjumlahan**, **Pengurangan**, **Perkalian**, **Pembagian**, atau **Mode Campuran**).
2. Klik **Mulai Sesi (10 Soal)**.
3. Ketik jawaban pada kolom input lalu tekan **Enter** atau klik tombol **Jawab**.
4. Setelah soal ke-10 selesai, tinjau skor, kecepatan rata-rata, dan ringkasan jawaban pada layar hasil, lalu pilih **Ulangi Mode Ini** atau **Pilih Mode Lain**.
