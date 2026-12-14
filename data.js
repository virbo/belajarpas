/**
 * Data kuis BelajarPas — 8 pertanyaan gaya belajar (Visual, Auditori, Kinestetik)
 * Target audiens: Siswa SMA dan Mahasiswa.
 */

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Saat baru mulai mempelajari bab atau materi kuliah yang sulit, cara mana yang paling membantumu cepat paham?",
    options: [
      {
        label: "Melihat diagram, mind map, video penjelasan, atau catatan berwarna.",
        style: "visual",
      },
      {
        label: "Mendengarkan penjelasan guru/dosen, podcast, atau berdiskusi dengan teman.",
        style: "auditori",
      },
      {
        label: "Langsung mencoba latihan soal, praktik, atau membuat simulasi sendiri.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 2,
    question: "Ketika mencatat pelajaran di kelas atau saat belajar mandiri, bagaimana bentuk catatanmu biasanya?",
    options: [
      {
        label: "Rapi dengan stabilo warna-warni, bagan, panah, atau sketsa kecil.",
        style: "visual",
      },
      {
        label: "Mencatat poin penting sambil merekam suara atau mengulang kalimatnya di kepala.",
        style: "auditori",
      },
      {
        label: "Cenderung singkat karena lebih fokus ikut mempraktikkan atau bergerak aktif.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 3,
    question: "Saat menghafal materi untuk ujian atau UTBK/UTS, metode apa yang paling efektif buatmu?",
    options: [
      {
        label: "Membayangkan letak tulisan di buku/slide atau membuat flashcard bergambar.",
        style: "visual",
      },
      {
        label: "Membaca materi dengan suara keras atau menjelaskannya kembali secara lisan.",
        style: "auditori",
      },
      {
        label: "Menulis ulang ringkasan berkali-kali atau belajar sambil berjalan mondar-mandir.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 4,
    question: "Jika harus merakit alat praktikum atau mempelajari software baru, apa yang pertama kali kamu lakukan?",
    options: [
      {
        label: "Melihat buku panduan bergambar atau menonton video tutorial langkah demi langkah.",
        style: "visual",
      },
      {
        label: "Meminta teman menjelaskan cara pakainya atau mendengarkan instruksi audio.",
        style: "auditori",
      },
      {
        label: "Langsung mencoba klik-klik atau merakitnya sendiri sambil trial and error.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 5,
    question: "Gangguan apa yang paling cepat membuyarkan fokusmu saat sedang belajar?",
    options: [
      {
        label: "Meja belajar yang berantakan atau tampilan slide/buku yang penuh teks tanpa gambar.",
        style: "visual",
      },
      {
        label: "Suara bising, obrolan orang di sekitar, atau notifikasi yang terus berbunyi.",
        style: "auditori",
      },
      {
        label: "Harus duduk diam terlalu lama tanpa jeda gerak atau aktivitas fisik.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 6,
    question: "Saat mengerjakan tugas kelompok di sekolah atau kampus, peran apa yang paling sering kamu ambil?",
    options: [
      {
        label: "Mendesain slide presentasi, merapikan layout, atau membuat infografis.",
        style: "visual",
      },
      {
        label: "Memimpin diskusi, melakukan wawancara, atau menjadi presenter utama.",
        style: "auditori",
      },
      {
        label: "Menyiapkan alat peraga, melakukan eksperimen, atau eksekusi teknis di lapangan.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 7,
    question: "Ketika mengingat kembali penjelasan materi dari minggu lalu, apa yang paling duluan muncul di pikiranmu?",
    options: [
      {
        label: "Wajah pengajar, warna slide presentasi, atau bentuk grafik yang ditampilkan.",
        style: "visual",
      },
      {
        label: "Nada suara pengajar, kalimat khas yang diucapkan, atau hasil diskusi kelas.",
        style: "auditori",
      },
      {
        label: "Pengalaman saat mengerjakan tugasnya atau perasaan ketika mempraktikkannya.",
        style: "kinestetik",
      },
    ],
  },
  {
    id: 8,
    question: "Di waktu senggang, aktivitas mana yang paling membuatmu betah berlama-lama?",
    options: [
      {
        label: "Menonton film/YouTube, membaca komik/artikel visual, atau mengatur estetika feed.",
        style: "visual",
      },
      {
        label: "Mendengarkan musik, podcast, audiobook, atau mengobrol santai bersama teman.",
        style: "auditori",
      },
      {
        label: "Berolahraga, bermain game aksi, memasak, atau membuat proyek DIY.",
        style: "kinestetik",
      },
    ],
  },
];

export const LEARNING_STYLES = {
  visual: {
    key: "visual",
    title: "Tipe Visual",
    badge: "Belajar Lewat Penglihatan",
    colorClass: "style-visual",
    summary:
      "Kamu paling cepat menyerap informasi ketika materi disajikan dalam bentuk gambar, grafik, warna, dan tata letak yang terstruktur. Otakmu bekerja optimal saat bisa 'melihat' gambaran besarnya.",
    tips: [
      "Gunakan mind map, diagram alur, atau tabel perbandingan untuk merangkum bab yang panjang.",
      "Pakai stabilo atau kode warna berbeda (misalnya: kuning untuk definisi, biru untuk rumus, hijau untuk contoh).",
      "Tonton video animasi edukasi atau infografis sebelum membaca buku teks yang padat.",
      "Pastikan meja belajarmu rapi agar fokus visualmu tidak terganggu.",
    ],
  },
  auditori: {
    key: "auditori",
    title: "Tipe Auditori",
    badge: "Belajar Lewat Pendengaran",
    colorClass: "style-auditori",
    summary:
      "Kamu sangat peka terhadap informasi lisan, ritme suara, dan diskusi. Mendengarkan penjelasan serta mengucapkannya kembali membantu materi menempel jauh lebih lama di ingatanmu.",
    tips: [
      "Gunakan teknik Feynman: jelaskan ulang materi yang baru dipelajari dengan suara lantang seolah mengajari teman.",
      "Bentuk kelompok belajar kecil untuk berdiskusi dan saling tanya jawab.",
      "Manfaatkan podcast edukasi, rekaman penjelasan dosen/guru, atau fitur text-to-speech saat mengulang materi.",
      "Cari suasana belajar yang tenang atau gunakan musik instrumental lembut tanpa lirik jika butuh fokus.",
    ],
  },
  kinestetik: {
    key: "kinestetik",
    title: "Tipe Kinestetik",
    badge: "Belajar Lewat Praktik & Gerak",
    colorClass: "style-kinestetik",
    summary:
      "Kamu belajar paling efektif ketika terlibat langsung secara fisik, mempraktikkan konsep, dan mengalami prosesnya. Duduk diam membaca teori berjam-jam justru membuatmu cepat bosan.",
    tips: [
      "Terapkan teknik Pomodoro (25 menit fokus, 5 menit peregangan atau jalan sebentar).",
      "Perbanyak latihan soal, studi kasus, simulasi, atau proyek praktik langsung daripada sekadar membaca ulang.",
      "Tulis ulang poin penting dengan tangan atau gunakan flashcard fisik yang bisa kamu pegang dan acak.",
      "Jangan ragu belajar sambil berdiri, menggenggam stress ball, atau berpindah posisi belajar secara berkala.",
    ],
  },
};
