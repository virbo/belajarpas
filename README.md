# BelajarPas — Kuis Gaya Belajar

Aplikasi web sederhana dan *landing page* untuk **BelajarPas**, sebuah kuis gaya belajar yang ditujukan bagi siswa SMA dan mahasiswa untuk mengenali tipe gaya belajar dominan (**Visual**, **Auditori**, atau **Kinestetik**) beserta tips belajar praktis.

## Fitur Utama

- **Landing Page Responsif:** Mencakup bagian judul (*hero*), masalah umum pelajar, manfaat, cara kerja, ringkasan 3 tipe gaya belajar, serta tombol CTA menuju kuis.
- **Kuis 8 Pertanyaan:** Dilengkapi *progress bar*, navigasi kembali ke soal sebelumnya, dan penyimpanan jawaban sementara selama sesi berlangsung.
- **Formulir Nama & Email (Simulasi):** Pengisian nama dan email dengan validasi format sebelum hasil ditampilkan (bersifat *dummy*, tanpa database atau penyimpanan server).
- **Halaman Hasil & Tips:** Menampilkan sapaan personal, tipe gaya belajar dominan, rincian persentase skor (Visual, Auditori, Kinestetik), serta 4 tips belajar praktis.
- **Simulasi Tracking (UTM & Meta Pixel):** Membaca parameter `utm_source`, `utm_medium`, dan `utm_campaign` dari URL serta mencatat simulasi event `PageView`, `ViewContent`, `Lead`, dan `QuizComplete` di console browser (tanpa mengirim data pribadi/PII).

## Struktur File

```text
.
├── index.html   # Struktur landing page, kuis, form lead, dan halaman hasil
├── styles.css   # Styling responsif mobile-first (HP & desktop)
├── data.js      # Data 8 pertanyaan kuis dan profil hasil gaya belajar
└── app.js       # Logika alur kuis, validasi form, skor, dan simulasi tracking
```

## Menjalankan Secara Lokal

Karena aplikasi ini berbasis HTML, CSS, dan JavaScript statis (ES Modules), jalankan melalui server HTTP lokal:

```bash
python3 -m http.server 8765
```

Kemudian buka di browser:

```text
http://localhost:8765
```

Untuk menguji simulasi UTM, tambahkan parameter pada URL:

```text
http://localhost:8765/?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_launch
```

## Deploy ke VPS (Ringkas)

1. Salin `index.html`, `styles.css`, `data.js`, dan `app.js` ke direktori web server di VPS (misalnya `/var/www/belajarpas`).
2. Sajikan menggunakan **Nginx** atau container Docker:
   ```bash
   docker run -d --name belajarpas -p 80:80 -v /var/www/belajarpas:/usr/share/nginx/html:ro nginx:alpine
   ```
3. Pasang SSL/HTTPS (misalnya via Certbot / Let's Encrypt) apabila menggunakan domain.
