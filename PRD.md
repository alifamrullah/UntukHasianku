\# PRD — UntukHasianku (Interactive Birthday Note)

\#\# 1\. Overview  
Website kartu ucapan ulang tahun interaktif berbentuk single-page digital stationery & scrapbook. Diakses via scan QR Code, dioptimalkan untuk iPhone 13 (iOS Safari) sekaligus rapi di laptop/desktop.  
\- \*\*Lock Screen:\*\* Menggunakan tema warna & tipografi hangat yang sama, tetapi teksnya dibuat polos/innocent agar orang lain yang tidak tahu password-nya tidak langsung tahu bahwa ini kartu ucapan ulang tahun.  
\- \*\*Unlocked Page:\*\* Setelah passcode benar, halaman bertransisi menjadi kartu ucapan ulang tahun lengkap dengan 5 foto Polaroid.

\#\# 2\. Tech Stack & Deployment  
\- \*\*Framework:\*\* Vite \+ React \+ Tailwind CSS \+ Framer Motion \+ canvas-confetti  
\- \*\*Deployment:\*\* GitHub Pages (\`https\://alifamrullah.github.io/UntukHasianku/\`)  
\- \*\*Vite Base Path:\*\* \`base: '/UntukHasianku/'\` di \`vite.config.js\`  
\- \*\*No Backend:\*\* 100% static client-side app.

\#\# 3\. Centralized Editable Content (\`src/data/content.js\`)  
Semua teks & konfigurasi yang mungkin diubah di akhir HARUS dipisahkan ke \`src/data/content.js\`:  
\- \`PASSCODE\`: \`"19082026"\` (8 digit, gampang diubah)  
\- \`LOCK\_SCREEN\`:  
  \- \`pageTitle\`: \`"Locked"\` (untuk \`\<title\>\` tab browser sebelum unlock)  
  \- \`heading\`: \`"Masukkan Passcode"\`  
  \- \`errorMessages\`: array pesan godaan kecil saat salah ketik, misal:  
    \- \`"Masa lupa sih? Coba ingat-ingat lagi 👀"\`  
    \- \`"Salah tuh, fokus dulu coba 🤭"\`  
    \- \`"Yakin nggak inget? Coba lagi deh"\`  
\- \`UNLOCKED\`:  
  \- \`pageTitle\`: \`"Happy Birthday\!"\` (mengubah \`\<title\>\` tab browser setelah unlock)  
  \- \`heading\`, \`subtitle\`, \`greeting\`, array \`paragraphs\`, \`closing\`, \`signOff\`  
\- \`PHOTOS\`: daftar 5 foto (\`hero-smile.jpg\`, \`mem-1-pout.jpg\`, \`mem-2-selfie.jpg\`, \`mem-3-couple.jpg\`, \`mem-4-mirror.jpg\`) lengkap dengan path & caption masing-masing.

\#\# 4\. User Flow & Fitur  
\#\#\# A. Lock Screen (Innocent Copy, Warm Theme)  
1\. Tampilan minimalis dengan ikon gembok tipis warna burgundy (tanpa amplop/hati) dan judul singkat \`"Masukkan Passcode"\`. Tidak ada subjudul romantis, tidak ada hint.  
2\. Indikator \*\*8 titik polos\*\* (TANPA label \`DD / MM / YYYY\` atau garis miring).  
3\. Custom numeric keypad (0–9 \+ tombol backspace) di layar — TIDAK memakai \`\<input type="text"\>\` agar keyboard bawaan iPhone tidak menutupi layar.  
4\. \*\*Validasi:\*\*  
   \- Jika 8 digit salah: indikator bergetar (\*shake animation\*), muncul 1 pesan godaan random dari \`LOCK\_SCREEN.errorMessages\`, lalu titik otomatis reset setelah 800ms.  
   \- Jika 8 digit benar: lock screen \*fade out\* halus, muncul confetti lembut warna burgundy/cream/gold, judul tab browser berubah menjadi \`"Happy Birthday\!"\`, lalu Halaman Ucapan muncul.

\#\#\# B. Halaman Ucapan (Unlocked Stationery)  
1\. \*\*Header:\*\* Judul \*"Happy Birthday\!"\* \+ subjudul singkat.  
2\. \*\*Hero Polaroid:\*\* Menampilkan \`hero-smile.jpg\` dalam bingkai Polaroid putih gading miring tipis (\`-1.5deg\`) dengan tempelan \*washi tape\* krem transparan di atasnya \+ caption tulisan tangan.  
3\. \*\*Kartu Surat Ucapan:\*\* Kertas stationery bertekstur lembut dengan garis halus tipis, tipografi rapi & nyaman dibaca, berisi teks dari \`src/data/content.js\`.  
4\. \*\*Galeri Kenangan (4 Foto Lainnya):\*\*  
   \- Tampilkan 4 foto (\`mem-1-pout.jpg\`, \`mem-2-selfie.jpg\`, \`mem-3-couple.jpg\`, \`mem-4-mirror.jpg\`) sebagai \*\*Interactive Polaroid Cards\*\* yang bisa di-tap untuk membesar (\*lightbox modal\*).  
   \- Setiap Polaroid punya caption 1 baris pakai font tulisan tangan.  
5\. \*\*Footer Penutup:\*\* Pesan singkat \+ tombol interaktif \*"Tap for confetti ✨"\* untuk memicu ulang animasi confetti lembut.

\#\# 5\. Template Draf Ucapan Sementara (Masukkan ke \`src/data/content.js\`)  
\- \*\*Greeting:\*\* "Untuk Hasianku,"  
\- \*\*Paragraf 1:\*\* "Selamat ulang tahun ya, sayang. Terima kasih sudah lahir ke dunia, bertumbuh sejauh ini, dan jadi alasan kenapa hari-hariku selalu terasa lebih hangat dan penuh tawa."  
\- \*\*Paragraf 2:\*\* "Di umur yang baru ini, semoga semua hal baik selalu pelan-pelan datang menghampirimu. Semoga kamu selalu sehat, selalu dikelilingi hal-hal yang bikin kamu tenang, dan semua impian yang lagi kamu kejar satu per satu terwujud."  
\- \*\*Paragraf 3:\*\* "Terima kasih sudah selalu sabar, selalu jadi tempat pulang paling nyaman, dan mau bikin banyak kenangan seru bareng aku. Aku mungkin nggak selalu sempurna, tapi aku bakal selalu usahakan yang terbaik buat bikin kamu senyum."  
\- \*\*Penutup:\*\* "Happy birthday once again. Semoga kita masih bisa ngerayain banyak ulang tahun berikutnya bareng-bareng ya."  
\- \*\*Sign-off:\*\* "With all my love, Alif"

\#\#\# Template Caption 5 Foto (Editable di \`content.js\`):  
1\. \`hero-smile.jpg\`: "the prettiest smile on your special day ✨"  
2\. \`mem-1-pout.jpg\`: "even your pouty face is my favorite view"  
3\. \`mem-2-selfie.jpg\`: "my favorite partner in crime"  
4\. \`mem-3-couple.jpg\`: "matching outfits, matching hearts"  
5\. \`mem-4-mirror.jpg\`: "always grateful it's you & me"  
