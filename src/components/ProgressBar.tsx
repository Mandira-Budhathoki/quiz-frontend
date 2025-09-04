"use client"

export default function ProgressBar({
  current,
  total,
  accent = "indigo-500",
}: {
  current: number
  total: number
  accent?: string
}) {
  const pct = ((current + 1) / total) * 100
  return (
    <div>
      <div className="mb-2 text-sm text-red-400">
        Question {current + 1} / {total}
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg">
        <div
          className={`h-full bg-${accent} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
