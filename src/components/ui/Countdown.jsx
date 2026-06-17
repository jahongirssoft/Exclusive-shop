import { useEffect, useState } from 'react'

function getTimeLeft(target) {
  const diff = Math.max(0, target - Date.now())
  const seconds = Math.floor(diff / 1000) % 60
  const minutes = Math.floor(diff / 1000 / 60) % 60
  const hours = Math.floor(diff / 1000 / 60 / 60) % 24
  const days = Math.floor(diff / 1000 / 60 / 60 / 24)
  return { days, hours, minutes, seconds }
}

export function useCountdown(durationMs) {
  const [target] = useState(() => Date.now() + durationMs)
  const [time, setTime] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}

const pad = (n) => String(n).padStart(2, '0')

export default function Countdown({ durationMs, variant = 'light' }) {
  const { days, hours, minutes, seconds } = useCountdown(durationMs)
  const units = [
    ['Days', days],
    ['Hours', hours],
    ['Minutes', minutes],
    ['Seconds', seconds],
  ]

  const isDark = variant === 'dark'

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      {units.map(([label, value], i) => (
        <div key={label} className="flex items-center gap-2 sm:gap-4">
          <div className="flex flex-col items-center gap-1">
            <span
              className={
                isDark
                  ? 'text-[10px] sm:text-xs text-white'
                  : 'text-[10px] sm:text-xs text-dark'
              }
            >
              {label}
            </span>
            <span
              className={
                isDark
                  ? 'w-12 sm:w-14 text-center text-lg sm:text-2xl font-bold bg-white text-dark rounded py-1'
                  : 'text-2xl sm:text-3xl font-bold text-dark'
              }
            >
              {pad(value)}
            </span>
          </div>
          {i < units.length - 1 && (
            <span
              className={`text-xl sm:text-2xl font-bold text-primary ${
                isDark ? 'self-end mb-1' : 'self-end mb-1'
              }`}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
