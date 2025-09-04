import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Quiz — Portfolio",
  description: "Multi-category quiz with timer, navigation, and results.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
      </body>
    </html>
  )
}
