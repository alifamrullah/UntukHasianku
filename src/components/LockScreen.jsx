import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOCK_SCREEN, PASSCODE } from '../data/content'

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
]

const DATE_GROUPS = [
  { label: 'DD', start: 0, length: 2 },
  { label: 'MM', start: 2, length: 2 },
  { label: 'YYYY', start: 4, length: 4 },
]

const PASSCODE_LENGTH = PASSCODE.length

function LockIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-burgundy"
    >
      <path
        d="M15 19.5V14.5C15 10.634 18.134 7.5 22 7.5C25.866 7.5 29 10.634 29 14.5V19.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="10.5"
        y="19.5"
        width="23"
        height="17.5"
        rx="4"
        fill="#EFE0E2"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="22" cy="26.75" r="1.65" fill="currentColor" />
      <path
        d="M22 28.4V31.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BackspaceIcon() {
  return (
    <svg
      width="28"
      height="24"
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-burgundy"
    >
      <path
        d="M10.2 4.75H22.25A2 2 0 0 1 24.25 6.75V17.25A2 2 0 0 1 22.25 19.25H10.2A1.75 1.75 0 0 1 8.88 18.65L3.85 12.88A1.35 1.35 0 0 1 3.85 11.12L8.88 5.35A1.75 1.75 0 0 1 10.2 4.75Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M14.25 9.5L19.25 14.5M19.25 9.5L14.25 14.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function LockScreen({ onUnlock }) {
  const [digits, setDigits] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'error' | 'success'
  const [shakeCount, setShakeCount] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')

  const lastErrorIndexRef = useRef(-1)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const pickRandomError = useCallback(() => {
    const messages = LOCK_SCREEN.errorMessages
    if (!messages.length) return ''
    if (messages.length === 1) return messages[0]

    let nextIndex = Math.floor(Math.random() * messages.length)
    if (nextIndex === lastErrorIndexRef.current) {
      nextIndex = (nextIndex + 1) % messages.length
    }
    lastErrorIndexRef.current = nextIndex
    return messages[nextIndex]
  }, [])

  const handleDigit = useCallback(
    (digit) => {
      if (status !== 'idle') return

      setErrorMessage('')
      const next = digits + digit
      if (next.length > PASSCODE_LENGTH) return
      setDigits(next)

      if (next.length === PASSCODE_LENGTH) {
        if (next === PASSCODE) {
          setStatus('success')
          timerRef.current = setTimeout(() => {
            onUnlock()
          }, 180)
        } else {
          setStatus('error')
          setShakeCount((count) => count + 1)
          setErrorMessage(pickRandomError())
          timerRef.current = setTimeout(() => {
            setDigits('')
            setStatus('idle')
          }, 800)
        }
      }
    },
    [digits, onUnlock, pickRandomError, status],
  )

  const handleBackspace = useCallback(() => {
    if (status !== 'idle' || digits.length === 0) return
    setDigits((prev) => prev.slice(0, -1))
  }, [digits.length, status])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault()
        handleDigit(event.key)
      } else if (event.key === 'Backspace') {
        event.preventDefault()
        handleBackspace()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleBackspace, handleDigit])

  const isLockedInput = status !== 'idle'

  return (
    <motion.main
      key="lock-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.985, transition: { duration: 0.42, ease: 'easeInOut' } }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-[100dvh] w-full overflow-x-clip flex items-center justify-center bg-cream md:bg-desk pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:px-6 md:py-10"
    >
      <section
        aria-label={LOCK_SCREEN.heading}
        className="relative w-full max-w-[440px] flex flex-col items-center justify-center px-7 py-8 md:bg-cream md:rounded-[28px] md:border md:border-[rgba(110,30,42,0.14)] md:stationery-shadow md:px-11 md:py-12"
      >
        {/* Subtle stationery inner hairline on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-3 rounded-[20px] border border-[rgba(197,160,89,0.2)]"
        />

        {/* Padlock icon */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-5 flex items-center justify-center"
        >
          <LockIcon />
        </motion.div>

        {/* Innocent heading */}
        <h1 className="font-serif text-[27px] sm:text-[29px] font-medium tracking-[-0.01em] text-burgundy text-center leading-tight">
          {LOCK_SCREEN.heading}
        </h1>

        {/* Date-formatted passcode indicator (DD / MM / YYYY) */}
        <motion.div
          animate={
            status === 'error'
              ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.46, ease: 'easeInOut' }}
          role="status"
          aria-live="polite"
          aria-label={`${digits.length} dari ${PASSCODE_LENGTH} digit tanggal terisi`}
          className="mt-7 flex items-start justify-center gap-2.5"
        >
          {DATE_GROUPS.map((group, groupIndex) => {
            const isGroupComplete = digits.length >= group.start + group.length
            return (
              <Fragment key={group.label}>
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center gap-2.5 px-1.5 pb-2.5">
                    {Array.from({ length: group.length }).map((_, offset) => {
                      const index = group.start + offset
                      const isFilled = index < digits.length
                      return (
                        <motion.span
                          key={index}
                          initial={false}
                          animate={{
                            scale: isFilled ? [0.85, 1.18, 1] : 1,
                            backgroundColor: isFilled
                              ? status === 'error'
                                ? '#9B2C3B'
                                : '#6E1E2A'
                              : 'rgba(110, 30, 42, 0.2)',
                          }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="block h-3 w-3 rounded-full"
                        />
                      )
                    })}
                  </div>
                  <div
                    className={`h-px w-full transition-colors duration-200 ${
                      status === 'error'
                        ? 'bg-[#9B2C3B]/45'
                        : isGroupComplete
                          ? 'bg-burgundy/40'
                          : 'bg-[rgba(110,30,42,0.18)]'
                    }`}
                  />
                  <span className="mt-1.5 font-sans text-[11px] font-medium tracking-[0.14em] text-taupe">
                    {group.label}
                  </span>
                </div>

                {groupIndex < DATE_GROUPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="flex h-3 select-none items-center justify-center px-0.5 font-sans text-[16px] font-light leading-none text-burgundy/60"
                  >
                    /
                  </span>
                )}
              </Fragment>
            )
          })}
        </motion.div>

        {/* Fixed-height error message slot (prevents layout shift) */}
        <div className="mt-2.5 mb-4 flex min-h-[36px] w-full max-w-[300px] items-center justify-center px-2">
          <AnimatePresence mode="wait">
            {errorMessage && (
              <motion.p
                key={errorMessage + shakeCount}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
                role="alert"
                className="text-center text-[13.5px] font-medium leading-snug text-burgundy/90"
              >
                {errorMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Custom numeric keypad (no HTML input, iOS keyboard never pops up) */}
        <div
          role="group"
          aria-label="Keypad angka"
          className="grid w-full max-w-[300px] grid-cols-3 gap-3.5"
        >
          {KEYPAD_ROWS.flat().map((num) => (
            <motion.button
              key={num}
              type="button"
              disabled={isLockedInput}
              onClick={() => handleDigit(num)}
              whileTap={isLockedInput ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.1 }}
              aria-label={`Angka ${num}`}
              className="flex h-[60px] min-w-[60px] w-full touch-manipulation select-none items-center justify-center rounded-full border border-[rgba(110,30,42,0.22)] bg-blush font-sans text-[22px] font-medium tabular-nums text-espresso transition-colors duration-150 hover:bg-[#E8D4D7] active:bg-[#E1C6CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy/50 disabled:cursor-default"
            >
              {num}
            </motion.button>
          ))}

          {/* Bottom-left empty spacer */}
          <div aria-hidden="true" className="h-[60px]" />

          {/* Digit 0 */}
          <motion.button
            type="button"
            disabled={isLockedInput}
            onClick={() => handleDigit('0')}
            whileTap={isLockedInput ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.1 }}
            aria-label="Angka 0"
            className="flex h-[60px] min-w-[60px] w-full touch-manipulation select-none items-center justify-center rounded-full border border-[rgba(110,30,42,0.22)] bg-blush font-sans text-[22px] font-medium tabular-nums text-espresso transition-colors duration-150 hover:bg-[#E8D4D7] active:bg-[#E1C6CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy/50 disabled:cursor-default"
          >
            0
          </motion.button>

          {/* Backspace button */}
          <motion.button
            type="button"
            disabled={isLockedInput || digits.length === 0}
            onClick={handleBackspace}
            whileTap={
              isLockedInput || digits.length === 0 ? undefined : { scale: 0.92 }
            }
            transition={{ duration: 0.1 }}
            aria-label="Hapus satu digit"
            className="flex h-[60px] min-w-[60px] w-full touch-manipulation select-none items-center justify-center rounded-full text-burgundy transition-colors duration-150 hover:bg-blush/55 active:bg-blush/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy/50 disabled:opacity-35 disabled:hover:bg-transparent"
          >
            <BackspaceIcon />
          </motion.button>
        </div>
      </section>
    </motion.main>
  )
}
