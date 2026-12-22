\# DESIGN.md — Visual & Responsive Guidelines

\#\# 1\. Visual Aesthetic (Konsisten di Lock Screen & Halaman Ucapan)  
\- \*\*Theme:\*\* Romantic Korean Stationery & Warm Digital Scrapbook.  
\- \*\*Reference:\*\* Ikuti warna, whitespace, dan feel dari \`design-reference.png\` (khusus Lock Screen: tetap pakai palet & gaya tombol keypad yang sama, tapi ganti amplop dengan ikon gembok tipis, hapus teks romantis/hint, dan pakai 8 titik polos tanpa label \`DD/MM/YYYY\`).  
\- \*\*Mood:\*\* Intimate, warm, classy, playful-cute.

\#\# 2\. Color Palette (Diambil dari Tone 5 Foto)  
\- \*\*Canvas Background (Warm Cream Paper):\*\* \`\#FAF6F0\`  
\- \*\*Paper Card Surface:\*\* \`\#FFFDF9\`  
\- \*\*Primary Accent (Wine Burgundy):\*\* \`\#6E1E2A\`  
\- \*\*Secondary Accent (Soft Blush Rose):\*\* \`\#EFE0E2\` (tombol keypad & highlight halus)  
\- \*\*Delicate Trim / Divider (Antique Gold):\*\* \`\#C5A059\`  
\- \*\*Primary Text (Dark Espresso, bukan hitam pekat):\*\* \`\#2B2123\`  
\- \*\*Muted Text (Warm Taupe):\*\* \`\#7A6A6D\`  
\- \*\*Border Subtle:\*\* \`rgba(110, 30, 42, 0.14)\`

\#\# 3\. Typography (Google Fonts)  
\- \*\*Display / Headings:\*\* \`Playfair Display\` (weight 500, 600, italic)  
\- \*\*Body / UI / Keypad:\*\* \`Plus Jakarta Sans\` (weight 400, 500, 600\)  
\- \*\*Polaroid Captions:\*\* \`Caveat\` (weight 500, 600\)

\#\# 4\. Strict Anti-Slop Rules  
\- NO purple/pink/blue neon gradients.  
\- NO heavy dark drop shadows (gunakan shadow halus: \`0 8px 24px rgba(43, 33, 35, 0.06)\`).  
\- NO cluttered floating emojis or cheesy animated GIFs.  
\- NO glassmorphism berlebihan.  
\- Gunakan tekstur \*subtle paper grain\* (via CSS SVG noise opacity 0.03) dan garis 1px yang rapi.

\#\# 5\. Responsive Rules (iPhone 13 & Laptop)  
\#\#\# iPhone 13 (iOS Safari — 390×844px)  
\- Lock Screen wajib pakai \`min-h-\[100dvh\]\` (BUKAN \`100vh\`) agar tidak terpotong address bar Safari.  
\- Tambahkan safe-area padding (\`pt-\[env(safe-area-inset-top)\] pb-\[env(safe-area-inset-bottom)\]\`).  
\- Bungkus root container dengan \`overflow-x-hidden\` agar Polaroid miring tidak memicu horizontal scroll.  
\- Semua tombol keypad minimal ukuran \`60px × 60px\` dengan jarak nyaman (\`gap-3.5\`) dan \`touch-manipulation\` agar tidak double-tap zoom di iOS.  
\- Gunakan \`object-cover\` dengan rasio foto 4:5 atau 3:4 dan posisi crop (\`object-top\` / \`object-center\`) agar wajah di 5 foto portrait tidak terpotong.

\#\#\# Laptop / Desktop (\>= 768px)  
\- JANGAN melar full-width\! Gunakan pola \*\*Centered Stationery Sheet\*\*:  
  \- Background luar \`\#F3ECE2\` bertekstur kertas lembut.  
  \- Konten utama berada di tengah dengan \`max-w-\[440px\]\` untuk Lock Screen & Surat Ucapan, dan \`max-w-\[540px\]\` untuk grid Polaroid 2×2.  
  \- Beri bingkai kertas halus dengan shadow lembut di desktop sehingga terlihat seperti kartu ucapan fisik di atas meja.

