import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ChevronIcon({ direction = 'left' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={direction === 'right' ? 'rotate-180' : undefined}
    >
      <path
        d="M12.25 4.75L7 10L12.25 15.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PolaroidLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const isOpen = activeIndex !== null && photos[activeIndex]
  const currentPhoto = isOpen ? photos[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length)
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, isOpen, onClose, onNavigate, photos.length])

  const handlePrev = () => {
    if (!isOpen) return
    onNavigate((activeIndex - 1 + photos.length) % photos.length)
  }

  const handleNext = () => {
    if (!isOpen) return
    onNavigate((activeIndex + 1) % photos.length)
  }

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto: ${currentPhoto.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 px-4 py-6 backdrop-blur-[3px] pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <motion.div
            key={currentPhoto.id}
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-[380px] flex-col items-center rounded-[6px] border border-[rgba(255,253,249,0.5)] bg-paper p-3 pb-5 shadow-[0_16px_44px_rgba(43,33,35,0.28)] sm:max-w-[420px] sm:p-4 sm:pb-6"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup foto"
              className="absolute -top-3.5 -right-3.5 z-10 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[rgba(110,30,42,0.18)] bg-cream text-burgundy shadow-[0_4px_14px_rgba(43,33,35,0.14)] transition-colors hover:bg-blush active:scale-95"
            >
              <CloseIcon />
            </button>

            {/* Full uncropped portrait photo */}
            <div className="flex w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#EFE8DF]">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="max-h-[65dvh] w-full object-contain"
              />
            </div>

            {/* Handwritten caption */}
            <p className="mt-4 px-2 text-center font-hand text-[23px] font-medium leading-snug text-espresso sm:text-[25px]">
              {currentPhoto.caption}
            </p>

            {/* Navigation controls */}
            {photos.length > 1 && (
              <div className="mt-3.5 flex w-full items-center justify-between px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-[rgba(110,30,42,0.16)] bg-cream text-burgundy transition-colors hover:bg-blush active:scale-95"
                >
                  <ChevronIcon direction="left" />
                </button>

                <span className="font-sans text-[12px] font-medium tracking-[0.12em] text-taupe">
                  {activeIndex + 1} / {photos.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-[rgba(110,30,42,0.16)] bg-cream text-burgundy transition-colors hover:bg-blush active:scale-95"
                >
                  <ChevronIcon direction="right" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
