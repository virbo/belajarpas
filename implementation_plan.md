# Rencana Implementasi: Aplikasi & Landing Page BelajarPas

## Deskripsi Tujuan
Membangun aplikasi web sederhana **BelajarPas — Kuis Gaya Belajar** sesuai kebutuhan pada **Bagian 3 (3A & 3B/3B+)** dalam dokumen tugas:
- **3A (Aplikasi Mini - Wajib):** Kuis interaktif berisi **8 pertanyaan** untuk menentukan gaya belajar (**Visual**, **Auditori**, atau **Kinestetik**), formulir **Nama & Email** (bersifat *dummy* tanpa database/login) sebelum hasil ditampilkan, serta halaman hasil lengkap dengan tips belajar singkat.
- **3B & 3B+ (Landing Page - Nilai Plus):** Halaman *landing page* yang responsif (ramah HP dan desktop) dengan bagian Judul, Masalah, Manfaat, Cara Kerja, dan tombol CTA yang mengarah langsung ke kuis.
- **Keselarasan dengan Bagian 2:** Menyertakan simulasi pelacakan parameter UTM dan event Meta Pixel (`PageView`, `ViewContent`, `Lead`, `QuizComplete`) pada sisi client.

---

## Keputusan Desain
**Pilihan Teknologi (Static Web: HTML5 + CSS3 + Vanilla JavaScript)**
1. Sangat ringan, cepat, dan mudah dijalankan dengan server lokal sederhana.
2. Dapat langsung di-*deploy* ke VPS (Nginx/Docker) maupun layanan hosting statis gratis (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
3. Kode mudah dibaca dan dijelaskan kembali pada bagian refleksi dokumen tugas.

---

## Perubahan yang Diusulkan

Seluruh file aplikasi dibuat di root proyek:

1. **`index.html`**
   - **Navbar:** Brand logo `BelajarPas`, link navigasi (`Masalah`, `Manfaat`, `Cara Kerja`), dan tombol CTA cepat `Mulai Kuis`.
   - **View Landing Page (`#landing-view`):** Hero section, Problem section, Benefits section, How It Works, Tipe Gaya Belajar, Final CTA, dan Footer.
   - **View Kuis (`#quiz-view`):** *Progress bar* (`Pertanyaan X dari 8`), kontainer pertanyaan & 3 kartu pilihan jawaban, serta tombol `Sebelumnya`.
   - **View Form Lead (`#lead-view`):** Formulir Nama Lengkap & Email dengan validasi sederhana dan catatan transparan bahwa data bersifat simulasi (*dummy*).
   - **View Hasil (`#result-view`):** Sapaan personal (`Halo, [Nama]!`), tipe gaya belajar dominan, grafik batang breakdown skor, dan daftar tips belajar praktis.

2. **`styles.css`**
   - Desain *mobile-first* yang nyaman di layar HP (≥ 360px) maupun desktop menggunakan Google Fonts (`Plus Jakarta Sans`).

3. **`data.js`**
   - Data **8 pertanyaan** kontekstual untuk siswa SMA & mahasiswa beserta profil hasil untuk tipe `Visual`, `Auditori`, dan `Kinestetik`.

4. **`app.js`**
   - Pengelolaan *state* tampilan (`landing` → `quiz` → `lead` → `result`), perhitungan skor, validasi form, serta simulasi tracking UTM & Meta Pixel (`PageView`, `ViewContent`, `Lead`, `QuizComplete`).

---

## Rencana Verifikasi

1. Menjalankan server lokal statis:
   ```bash
   python3 -m http.server 8765
   ```
2. Membuka URL simulasi UTM di browser (`http://localhost:8765/?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_launch`) dan menguji seluruh alur dari Landing Page → 8 Pertanyaan Kuis → Validasi Form Nama & Email → Halaman Hasil & Tips.
