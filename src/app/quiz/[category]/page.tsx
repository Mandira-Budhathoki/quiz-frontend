"use client"

import { useMemo, useState, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { QUIZ_CATEGORIES, type CategoryKey, type Question } from "@/lib/questions"
import ProgressBar from "@/components/ProgressBar"
import QuestionCard from "@/components/QuestionCard"
import ResultCard from "@/components/ResultCard"
import Timer from "@/components/timer"

const CATEGORY_THEMES: Record<CategoryKey, { accent: string; gradient: string }> = {
  sports: { accent: "emerald-500", gradient: "from-emerald-200 to-emerald-50" },
  entertainment: { accent: "rose-500", gradient: "from-rose-200 to-rose-50" },
  brainy: { accent: "indigo-500", gradient: "from-indigo-200 to-indigo-50" },
  science: { accent: "cyan-500", gradient: "from-cyan-200 to-cyan-50" },
  funny: { accent: "amber-500", gradient: "from-amber-200 to-amber-50" },
}

export default function CategoryQuizPage() {
  const router = useRouter()
  const params = useParams<{ category: CategoryKey }>()
  const category = params.category

  const theme = CATEGORY_THEMES[category] ?? CATEGORY_THEMES.sports
  const questions: Question[] = useMemo(() => QUIZ_CATEGORIES[category] ?? [], [category])

  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [locked, setLocked] = useState(false)
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null)

  const current = questions[index]

  const goNext = useCallback(() => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1)
      setLocked(false)
      setLastCorrect(null)
    } else {
      setFinished(true)
    }
  }, [index, questions.length])

  const goPrev = () => {
    if (index > 0) {
      setIndex((i) => i - 1)
      setLocked(false)
      setLastCorrect(null)
    }
  }

  const onAnswer = (correct: boolean) => {
    if (locked) return
    setLocked(true)
    setLastCorrect(correct)
    if (correct) setScore((s) => s + 1)
    setTimeout(goNext, 900)
  }

  const onTimeUp = () => {
    if (locked) return
    setLocked(true)
    setLastCorrect(false)
    setTimeout(goNext, 600)
  }

  const onRetry = () => {
    setIndex(0)
    setScore(0)
    setFinished(false)
    setLocked(false)
    setLastCorrect(null)
  }

  if (!questions.length) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Unknown category</h1>
        <button
          onClick={() => router.push("/")}
          className="rounded-lg border border-blue-300 bg-pink-300 px-4 py-2 hover:bg-amber-500 transition"
        >
          Back to Categories
        </button>
      </div>
    )
  }

  if (finished) {
    return (
      <ResultCard
        title={`${category.toUpperCase()} — Results`}
        score={score}
        total={questions.length}
        accent={theme.accent}
        onRetry={onRetry}
        onBack={() => router.push("/")}
      />
    )
  }

  return (
    <section className={`min-h-screen bg-gradient-to-br ${theme.gradient} p-6 rounded-xl`}>
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold capitalize">{category} Quiz</h1>
          <p className="text-sm text-gray-700">
            10s per question · {questions.length} total
          </p>
        </div>
        <div className={`h-3 w-3 rounded-full bg-${theme.accent} shadow-md`}></div>
      </header>

      {/* Progress */}
      <div className="mt-4">
        <ProgressBar current={index} total={questions.length} accent={theme.accent} />
      </div>

      {/* Timer + Question */}
      <div className="mt-6 rounded-2xl border bg-white p-6 shadow-xl transition hover:shadow-2xl">
        <Timer key={current.id} duration={10} onTimeUp={onTimeUp} accent={theme.accent} />
        <div className="mt-5">
          <QuestionCard
            question={current}
            onAnswer={onAnswer}
            locked={locked}
            lastCorrect={lastCorrect}
            accent={theme.accent}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-6 flex items-center justify-between">
        <button
          onClick={goPrev}
          disabled={index === 0}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:bg-gray-100 disabled:opacity-40"
        >
          ← Previous
        </button>
        <div className="text-sm font-semibold text-gray-800">
          Score: {score}
        </div>
        <button
          onClick={goNext}
          className={`rounded-lg border border-${theme.accent} bg-${theme.accent} px-4 py-2 text-sm font-medium text-white shadow-md transition hover:brightness-90`}
        >
          Next →
        </button>
      </footer>
    </section>
  )
}
