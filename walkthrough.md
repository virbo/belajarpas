# Walkthrough: Aplikasi & Landing Page BelajarPas

Aplikasi mini dan landing page **BelajarPas — Kuis Gaya Belajar** telah selesai dibuat dan diverifikasi sesuai spesifikasi pada **Bagian 3** dokumen tugas.

## Perubahan yang Dibuat

1. **[`data.js`](./data.js)**
   - Berisi **8 pertanyaan** kuis gaya belajar yang kontekstual untuk siswa SMA dan mahasiswa (masing-masing dengan 3 pilihan jawaban untuk tipe **Visual**, **Auditori**, dan **Kinestetik**).
   - Berisi profil lengkap masing-masing gaya belajar (`Visual`, `Auditori`, `Kinestetik`) beserta deskripsi singkat dan 4 tips belajar praktis.

2. **[`index.html`](./index.html)**
   - **Landing Page (3B / 3B+):** Navbar dengan CTA cepat, Hero section beserta pratinjau kartu hasil, bagian Masalah Umum, Manfaat BelajarPas, Cara Kerja (3 langkah), Ringkasan 3 Tipe Gaya Belajar, Final CTA, dan Footer.
   - **Kuis Interaktif (3A):** Progress bar (`Pertanyaan 1 dari 8`), opsi jawaban pilihan ganda, dan tombol `Sebelumnya`.
   - **Formulir Nama & Email Dummy (3A):** Muncul sebelum hasil ditampilkan, disertai keterangan transparan bahwa data bersifat simulasi dan tidak disimpan ke server.
   - **Halaman Hasil (3A):** Menyapa pengguna dengan nama yang diisi, menampilkan tipe gaya belajar dominan, grafik batang persentase skor, daftar tips belajar, serta tombol `Ulangi Kuis` dan `Kembali ke Beranda`.

3. **[`styles.css`](./styles.css)**
   - Tata letak *mobile-first* yang responsif untuk layar HP maupun desktop, menggunakan font `Plus Jakarta Sans` dan tombol/kartu yang nyaman disentuh.

4. **[`app.js`](./app.js)**
   - Mengelola navigasi antar-tampilan (`landing` → `quiz` → `lead` → `result`), perhitungan skor, serta validasi form nama dan email.
   - Menyertakan simulasi tracking UTM (`utm_source`, `utm_medium`, `utm_campaign`) dan event Meta Pixel (`PageView`, `ViewContent`, `Lead`, `QuizComplete`) yang selaras dengan rancangan **Bagian 2** tanpa mengirim data pribadi (PII).

---

## Hasil Verifikasi

Pengujian *end-to-end* dijalankan melalui server lokal `python3 -m http.server 8765` pada URL simulasi UTM (`http://localhost:8765/?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_launch`):

- **Landing Page:** Seluruh bagian (Navbar, Hero, Masalah, Manfaat, Cara Kerja, Tipe Gaya Belajar, CTA, Footer) tampil dengan HTTP `200` dan **0 error JavaScript**.
- **Alur Kuis & Navigasi Balik:** Menjawab 8 pertanyaan berjalan lancar, tombol `← Sebelumnya` kembali ke soal sebelumnya dengan pilihan yang tetap tersimpan.
- **Validasi Form Lead:** Pengiriman form kosong memunculkan pesan error pada field nama dan email; pengisian `Raka Pratama` dan `raka@example.com` berhasil membuka halaman hasil.
- **Halaman Hasil:** Menampilkan sapaan `Halo, Raka Pratama!`, hasil dominan `Tipe Visual`, rincian persentase (`Visual 75%`, `Auditori 13%`, `Kinestetik 13%`), serta 4 tips belajar.
