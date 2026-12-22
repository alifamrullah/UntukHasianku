import { motion } from 'framer-motion'

export default function PolaroidCard({
  photo,
  variant = 'memory', // 'hero' | 'memory'
  tilt = -1.5,
  tapeTilt = 1,
  onClick,
  delay = 0,
}) {
  const isHero = variant === 'hero'

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 18, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.08 }}
      whileHover={{ rotate: 0, y: -4, transition: { duration: 0.25, ease: 'easeOut' } }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      aria-label={`Perbesar foto: ${photo.caption}`}
      className={`group relative block w-full cursor-pointer touch-manipulation select-none text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy/50 ${
        isHero
          ? 'rounded-[4px] border border-[rgba(43,33,35,0.08)] bg-paper p-3 pb-5 sm:p-3.5 sm:pb-6 polaroid-shadow'
          : 'rounded-[3px] border border-[rgba(43,33,35,0.08)] bg-paper p-2 pb-3.5 sm:p-2.5 sm:pb-4 polaroid-shadow'
      }`}
    >
      {/* Translucent cream washi tape */}
      <span
        aria-hidden="true"
        style={{ transform: `translateX(-50%) rotate(${tapeTilt}deg)` }}
        className={`washi-tape pointer-events-none absolute left-1/2 z-10 block ${
          isHero ? '-top-3.5 h-7 w-24' : '-top-2.5 h-5 w-14 sm:h-6 sm:w-16'
        }`}
      />

      {/* Portrait photo frame (4:5 aspect ratio with tuned crop per photo) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#EFE8DF]">
        <img
          src={photo.src}
          alt={photo.alt}
          loading={isHero ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${photo.objectPosition}`}
        />
        {/* Ultra-subtle warm vignette sheen inside photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[rgba(43,33,35,0.06)]"
        />
      </div>

      {/* Handwritten Polaroid caption */}
      <p
        className={`font-hand text-center font-medium text-espresso/90 ${
          isHero
            ? 'mt-3.5 px-1 text-[22px] leading-snug sm:text-[24px]'
            : 'mt-2.5 px-0.5 text-[16px] leading-[1.2] sm:mt-3 sm:text-[18px]'
        }`}
      >
        {photo.caption}
      </p>
    </motion.button>
  )
}
