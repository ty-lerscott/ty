"use client"

import { useEffect, useState } from "react"

export default function VoidSection() {
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    setOpacity(1)
  }, [])

  return (
    <section
      style={{ backgroundColor: "#0d0d0d" }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Subtle animated background shimmer */}
      <div className="absolute inset-0 opacity-30">
        <div
          style={{
            background: "linear-gradient(to bottom, rgba(216, 185, 121, 0.05), transparent, transparent)",
          }}
          className="absolute inset-0 animate-pulse"
        />
      </div>

      {/* Central content */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        <h1
          style={{ color: "#f5f5f0", opacity }}
          className="text-5xl md:text-7xl font-serif mb-8 transition-opacity duration-1000"
        >
          From nothing, everything.
        </h1>

        <p style={{ color: "rgba(245, 245, 240, 0.7)" }} className="text-lg md:text-xl font-mono mb-16 tracking-wide">
          Tyler Scott Williams
        </p>

        {/* Scroll cue */}
        <div className="flex flex-col items-center gap-4 animate-bounce">
          <p style={{ color: "rgba(216, 185, 121, 0.6)" }} className="text-sm font-mono">
            scroll to enter
          </p>
          <svg
            style={{ color: "rgba(216, 185, 121, 0.6)" }}
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Breathing border accent */}
      <div
        style={{
          background: "linear-gradient(to right, transparent, #d8b979, transparent)",
          opacity: 0.4,
        }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/3 h-px"
      />
    </section>
  )
}