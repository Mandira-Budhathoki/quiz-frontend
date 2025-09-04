"use client"

import { useEffect, useState } from "react"

export default function Timer({
  duration,
  onTimeUp,
  accent = "indigo-500",
}: {
  duration: number
  onTimeUp: () => void
  accent?: string // tailwind color token like "emerald-500"
}) {
  const [timeLeft, setTimeLeft] = useState(duration)

  useEffect(() => {
    if (timeLeft <= 0) return
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [timeLeft])

  useEffect(() => {
    if (timeLeft === 0) onTimeUp()
  }, [timeLeft, onTimeUp])

  const pct = Math.max(0, (timeLeft / duration) * 100)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs text-red-500">
        <span>Time</span>
        <span>{timeLeft}s</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-red-300">
        <div
          className={`h-full bg-${accent} transition-all duration-1000 ease-linear`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
