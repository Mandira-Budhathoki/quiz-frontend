"use client"

type Props = {
  text: string
  onClick: () => void
  state: "idle" | "selected-correct" | "selected-wrong" | "locked-idle"
}

export default function OptionButton({ text, onClick, state }: Props) {
  const base =
    "w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-200 ease-in-out shadow-sm disabled:cursor-not-allowed"

  const styles =
    state === "selected-correct"
      ? "border-green-500 bg-green-100 text-green-800 shadow-md"
      : state === "selected-wrong"
      ? "border-red-500 bg-red-100 text-red-800 shadow-md"
      : state === "locked-idle"
      ? "border-gray-300 bg-gray-100 text-gray-500"
      : "border-gray-300 bg-white hover:bg-gray-50 hover:shadow-md text-gray-800"

  return (
    <button
      onClick={onClick}
      disabled={state !== "idle"}
      className={`${base} ${styles}`}
    >
      {text}
    </button>
  )
}
