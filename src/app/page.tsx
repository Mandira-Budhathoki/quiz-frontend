"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const categories = [
  { key: "sports", label: "Sports", accent: "emerald", gradient: "from-emerald-500/20 to-emerald-700/10" },
  { key: "entertainment", label: "Entertainment", accent: "rose", gradient: "from-rose-500/20 to-rose-700/10" },
  { key: "brainy", label: "Brainy", accent: "indigo", gradient: "from-indigo-500/20 to-indigo-700/10" },
  { key: "science", label: "Science", accent: "cyan", gradient: "from-cyan-500/20 to-cyan-700/10" },
  { key: "funny", label: "Funny", accent: "amber", gradient: "from-amber-500/20 to-amber-700/10" },
] as const

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-neutral-800 backdrop-blur-md sticky top-0 z-50">
        <Link
          href="/"
          className="text-lg font-bold bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent"
        >
          QuizMaster
        </Link>
        <a
          href="https://github.com/your-github-Mandiraa"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-neutral-400 hover:text-white transition"
        >
          GitHub ↗
        </a>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center py-16 space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 via-violet-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Test Your Knowledge, Have Fun 🚀
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-neutral-400 max-w-md"
        >
          Pick a category and challenge yourself with 10 hand-picked questions.  
          You’ll have limited time for each — can you beat the clock?
        </motion.p>
      </header>

      {/* Categories Grid */}
      <main className="flex-1 container mx-auto px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <motion.div
              key={c.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={i >= 3 ? "lg:col-span-1 lg:col-start-2" : ""}
            >
              <Link
                href={`/quiz/${c.key}`}
                className={`relative block rounded-2xl border border-neutral-800 p-6 shadow-lg backdrop-blur-md transition bg-gradient-to-br ${c.gradient}`}
              >
                {/* Accent Glow */}
                <span
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-${c.accent}-500/30 to-transparent opacity-0 transition hover:opacity-100`}
                ></span>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">{c.label}</h2>
                    <span className={`h-3 w-3 rounded-full bg-${c.accent}-400`}></span>
                  </div>
                  <p className="mt-2 text-sm text-neutral-300">Start {c.label} quiz</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-b-blue-300 py-6 text-center text-sm text-blue-200">
        © {new Date().getFullYear()}{" "}
        <span className="text-violet-400 font-semibold">Mandira Budhathoki</span> · Built with Next.js & Tailwind
      </footer>
    </div>
  )
}
