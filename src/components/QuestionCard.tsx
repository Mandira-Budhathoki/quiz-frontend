"use client"

import OptionButton from "./OptionButton"
import type { Question } from "@/lib/questions"

export default function QuestionCard({
  question,
  onAnswer,
  locked,
  lastCorrect,
  accent = "indigo-500",
}: {
  question: Question
  onAnswer: (correct: boolean) => void
  locked: boolean
  lastCorrect: boolean | null
  accent?: string
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-md">
      {/* Question */}
      <h2 className="mb-6 text-lg font-semibold text-gray-800">
        {question.text}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt) => (
          <OptionButton
            key={opt.id}
            text={opt.text}
            state={
              locked
                ? opt.correct && lastCorrect
                  ? "selected-correct"
                  : "locked-idle"
                : "idle"
            }
            onClick={() => onAnswer(opt.correct)}
          />
        ))}
      </div>

      {/* Feedback */}
      {lastCorrect !== null && (
        <div
          className={`mt-6 rounded-lg border px-4 py-3 text-sm font-medium ${
            lastCorrect
              ? "border-green-500 bg-green-50 text-green-700"
              : "border-red-500 bg-red-50 text-red-700"
          }`}
        >
          {lastCorrect ? "✅ Well done!" : "⏱️ Missed or incorrect."}
        </div>
      )}
    </div>
  )
}
