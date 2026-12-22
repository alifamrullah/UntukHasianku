import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PHOTOS, UNLOCKED } from '../data/content'
import PolaroidCard from './PolaroidCard'
import PolaroidLightbox from './PolaroidLightbox'

const MEMORY_TILTS = [-1.5, 1.4, 1.2, -1.6]
const MEMORY_TAPE_TILTS = [-2, 1.8, -1.4, 2.2]

function DelicateHeartIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 18 16"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 14.6C8.73 14.6 8.47 14.5 8.27 14.32C3.31 9.93 1.25 7.59 1.25 4.86C1.25 2.48 3.12 0.75 5.42 0.75C6.81 0.75 8.12 1.43 9 2.52C9.88 1.43 11.19 0.75 12.58 0.75C14.88 0.75 16.75 2.48 16.75 4.86C16.75 7.59 14.69 9.93 9.73 14.32C9.53 14.5 9.27 14.6 9 14.6Z" />
    </svg>
  )
}

function GoldDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[320px] items-center justify-center gap-3.5"
    >
      <span className="h-px flex-1 bg-gold/45" />
      <DelicateHeartIcon className="h-3 w-3.5 text-gold/85" />
      <span className="h-px flex-1 bg-gold/45" />
    </div>
  )
}

export default function UnlockedPage({ onTriggerConfetti, onRelock }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const allPhotos = useMemo(
    () => [PHOTOS.hero, ...PHOTOS.memories],
    [],
  )

  return (
    <motion.main
      key="unlocked-stationery"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="min-h-[100dvh] w-full overflow-x-clip bg-cream md:bg-desk pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:px-6 md:py-12"
    >
      {/* Centered Stationery Sheet (seamless on mobile, physical card on desktop) */}
      <article className="relative mx-auto w-full md:max-w-[604px] md:rounded-[28px] md:border md:border-[rgba(110,30,42,0.14)] md:bg-cream md:stationery-shadow md:px-8 md:py-14">
        {/* Delicate inner stationery frame on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-3 rounded-[20px] border border-[rgba(197,160,89,0.2)]"
        />

        <div className="relative z-10 px-5 pt-10 pb-14 md:px-0 md:pt-0 md:pb-0">
          {/* 1. Header */}
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="mx-auto w-full max-w-[440px] text-center"
          >
            <h1 className="font-serif text-[36px] font-medium leading-tight tracking-[-0.015em] text-burgundy sm:text-[40px]">
              {UNLOCKED.heading}
            </h1>
            <p className="mt-2 flex items-center justify-center gap-1.5 font-sans text-[14.5px] font-normal text-taupe">
              <span>{UNLOCKED.subtitle}</span>
              <DelicateHeartIcon className="h-3 w-3 text-gold" />
            </p>
          </motion.header>

          {/* 2. Hero Polaroid */}
          <section
            aria-label="Foto utama"
            className="mx-auto mt-9 w-full max-w-[310px] sm:max-w-[332px]"
          >
            <PolaroidCard
              photo={PHOTOS.hero}
              variant="hero"
              tilt={-1.5}
              tapeTilt={1.2}
              delay={0.16}
              onClick={() => setLightboxIndex(0)}
            />
          </section>

          {/* Gold Heart Divider */}
          <div className="my-9">
            <GoldDivider />
          </div>

          {/* 3. Kartu Surat Ucapan (Stationery Letter) */}
          <motion.section
            aria-label="Surat ucapan ulang tahun"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mx-auto w-full max-w-[440px] rounded-[20px] border border-[rgba(110,30,42,0.12)] bg-paper px-6 py-7 stationery-shadow sm:px-8 sm:py-9"
          >
            <p className="font-serif text-[20px] font-medium italic text-burgundy sm:text-[21px]">
              {UNLOCKED.greeting}
            </p>

            <div className="letter-ruled-lines mt-4 space-y-[30px] pb-1 font-sans text-[14.5px] font-normal leading-[30px] text-espresso/90 sm:text-[15px]">
              {UNLOCKED.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p>{UNLOCKED.closing}</p>
            </div>

            <div className="mt-6 flex flex-col items-end">
              <span
                aria-hidden="true"
                className="mb-2.5 h-px w-16 bg-gold/50"
              />
              <p className="font-hand text-[25px] font-medium leading-none text-burgundy sm:text-[27px]">
                {UNLOCKED.signOff}
              </p>
            </div>
          </motion.section>

          {/* 4. Galeri Kenangan (4 Interactive Polaroid Cards in 2x2 Grid) */}
          <section
            aria-label="Galeri kenangan"
            className="mx-auto mt-12 w-full max-w-[540px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mb-7 text-center"
            >
              <h2 className="font-serif text-[24px] font-medium text-burgundy sm:text-[26px]">
                Little Memories
              </h2>
              <p className="mt-1 font-sans text-[12.5px] text-taupe">
                Tap foto untuk melihat lebih dekat
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-1 sm:gap-x-6 sm:gap-y-8">
              {PHOTOS.memories.map((photo, index) => (
                <PolaroidCard
                  key={photo.id}
                  photo={photo}
                  variant="memory"
                  tilt={MEMORY_TILTS[index % MEMORY_TILTS.length]}
                  tapeTilt={MEMORY_TAPE_TILTS[index % MEMORY_TAPE_TILTS.length]}
                  delay={index * 0.08}
                  onClick={() => setLightboxIndex(index + 1)}
                />
              ))}
            </div>
          </section>

          {/* 5. Footer Penutup */}
          <footer className="mx-auto mt-14 w-full max-w-[440px] text-center">
            <GoldDivider />

            <p className="mt-7 font-serif text-[15px] italic leading-relaxed text-taupe">
              {UNLOCKED.footerNote}
            </p>

            <div className="mt-5 flex justify-center">
              <motion.button
                type="button"
                onClick={onTriggerConfetti}
                whileTap={{ scale: 0.95 }}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
                className="inline-flex min-h-[48px] cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border border-[rgba(110,30,42,0.22)] bg-blush px-7 py-2.5 font-sans text-[14.5px] font-medium text-burgundy transition-colors duration-150 hover:bg-[#E8D4D7] active:bg-[#E1C6CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy/50"
              >
                {UNLOCKED.confettiButtonLabel}
              </motion.button>
            </div>

            {onRelock && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onRelock}
                  className="cursor-pointer touch-manipulation px-3 py-1.5 font-sans text-[12px] text-taupe underline-offset-4 transition-colors hover:text-burgundy hover:underline"
                >
                  Kunci kembali
                </button>
              </div>
            )}
          </footer>
        </div>
      </article>

      {/* Lightbox Modal for tapped Polaroid */}
      <PolaroidLightbox
        photos={allPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </motion.main>
  )
}
