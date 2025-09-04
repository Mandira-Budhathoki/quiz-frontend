"use client"

export default function ResultCard({
  title = "Results",
  score,
  total,
  accent = "indigo-500",
  onRetry,
  onBack,
}: {
  title?: string
  score: number
  total: number
  accent?: string
  onRetry: () => void
  onBack: () => void
}) {
  const pct = Math.round((score / total) * 100)

  return (
    <section className="rounded-xl border border-b-amber-400 bg-blue-300 p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <div className="text-4xl font-bold">{score}/{total}</div>
          <div className="text-sm text-cyan-700">{pct}% correct</div>
        </div>
        <div className="min-w-[140px]">
          <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-200">
            <div className={`h-full bg-${accent}`} style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={onRetry}
          className={`rounded-lg border border-${accent} bg-fuchsia-200 px-4 py-2 font-medium hover:bg-blue-400`}
        >
          Try Again
        </button>
        <button
          onClick={onBack}
          className="rounded-lg border border-b-orange-300 bg-rose-200 px-4 py-2 hover:bg-red-300"
        >
          Back to Categories
        </button>
      </div>
    </section>
  )
}
