// Semua konten, passcode, teks ucapan, dan daftar foto terpusat di sini
// agar mudah diubah kapan saja tanpa menyentuh kode komponen.

const BASE_URL = import.meta.env.BASE_URL

export const PASSCODE = '18082026'

export const LOCK_SCREEN = {
  pageTitle: 'Locked',
  heading: 'Masukkan Passcode',
  errorMessages: ['Passcode salah'],
}

export const UNLOCKED = {
  pageTitle: 'Happy Birthday!',
  heading: 'Happy Birthday!',
  subtitle: 'For my Hasian, with love',
  greeting: 'Untuk Hasianku,',
  paragraphs: [
    'Selamat ulang tahun sayanggg. Seneng banget rasanya kemarin bisa ketemu dan dinner buat ngerayain early birthday kamuu. Walaupun cuma sebentar, rasanya udah cukup banget buat ngobatin rasa kangen aku. Walaupun sekarang kita harus LDR lagi, aku yakin kita pasti bisa kok sayang sebulan mah kecil pastii bagi kitaa, empat bulan kemarin aja bisa kita lewatin bersama.',
    'Di umur kamu yang baru ini, aku doain kamu selalu sehat, di lancarin segala urusannya, dan semua hal yang lagi kamu kejar pelan-pelan bisa tercapai. Aku selalu bangga sama kamu yang selalu kuat, mandiri, dan nggak pernah setengah-setengah sama apa yang lagi kamu jalanin. Semoga tahun ini bawa jauh lebih banyak hal baik dan bikin kamu makin bahagia yaaa.',
    'Makasih yaaa udah selalu mau ngertiin aku, dan selalu bisa jadi yang paling dewasa tiap kita lagi ada masalah walaupun kamu selalu isengin aku setiap hari😁. Mungkin aku masih banyak kurangnya sayangg, tapi makasih yaaa udah selalu mau bertahan dan jalanin semuanya bareng aku sejauh ini. semoga kita bisa sama-sama terus yaa sayanggg, jangan pernah ragu atau khawatir sama hubungan kita yaaa. aku selalu sayangg sama kamuu setiap hari, selalu sayanggg tidak lepas satu detik punn.',
  ],
  closing:
    'Sekali lagi, selamat ulang tahun cintaku yang cantikkk. Semangat terus buat hari-harinya, see you akhir Januari nanti sayanggg.',
  signOff: 'With all my love, Ayang Lope',
  footerNote:
    'Semoga kamu suka kadonya yaaa, dan semoga tahun ini jadi tahun terbaik buat kamu.',
  confettiButtonLabel: 'Tap for confetti ✨',
}

export const PHOTOS = {
  hero: {
    id: 'hero-smile',
    src: `${BASE_URL}photos/hero-smile.jpg`,
    filename: 'hero-smile.jpg',
    caption: 'nothing beats seeing you this happy',
    alt: 'Senyum terindah bersama bunga dan kue ulang tahun',
    objectPosition: 'object-[50%_72%]',
  },
  memories: [
    {
      id: 'mem-1-pout',
      src: `${BASE_URL}photos/mem-1-pout.jpg`,
      filename: 'mem-1-pout.jpg',
      caption: 'even your pouty face is my favorite view',
      alt: 'Ekspresi cemberut lucu dengan kue dan bunga',
      objectPosition: 'object-[50%_70%]',
    },
    {
      id: 'mem-2-selfie',
      src: `${BASE_URL}photos/mem-2-selfie.jpg`,
      filename: 'mem-2-selfie.jpg',
      caption: "still can't stop looking at you",
      alt: 'Selfie berdua dengan baju senada',
      objectPosition: 'object-[50%_55%]',
    },
    {
      id: 'mem-3-couple',
      src: `${BASE_URL}photos/mem-3-couple.jpg`,
      filename: 'mem-3-couple.jpg',
      caption: "a night I'll always want to relive",
      alt: 'Foto berdua mengenakan pakaian burgundy senada',
      objectPosition: 'object-[50%_92%]',
    },
    {
      id: 'mem-4-mirror',
      src: `${BASE_URL}photos/mem-4-mirror.jpg`,
      filename: 'mem-4-mirror.jpg',
      caption: 'right where I always want to be',
      alt: 'Mirror selfie berdua di cermin bingkai emas',
      objectPosition: 'object-[50%_75%]',
    },
  ],
}
