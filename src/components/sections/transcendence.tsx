"use client"

import type React from "react"

import { useState, useEffect } from "react"

export default function TranscendenceSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [dailyPoem, setDailyPoem] = useState("")

  useEffect(() => {
    const poems = [
      "In the void, all possibilities breathe.",
      "Consciousness unfolds like light through prism.",
      "Being and nothingness dance as one.",
      "The universe dreams itself into existence.",
      "From silence, the cosmos speaks.",
    ]
    const dayIndex = new Date().getDate() % poems.length
    setDailyPoem(poems[dayIndex])
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    })
  }

  return (
    <section style={{ backgroundColor: "#0d0d0d" }} className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <h2 style={{ color: "#f5f5f0" }} className="text-4xl md:text-5xl font-serif mb-4">
            Transcendence
          </h2>
          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm tracking-widest">
            Living art that evolves with time and presence
          </p>
        </div>

        {/* Daily poem */}
        <div
          style={{
            borderColor: "rgba(216, 185, 121, 0.2)",
            backgroundColor: "rgba(216, 185, 121, 0.05)",
          }}
          className="mb-20 p-12 border rounded-lg"
        >
          <p style={{ color: "#f5f5f0" }} className="text-2xl font-serif text-center italic">
            "{dailyPoem}"
          </p>
          <p
            style={{ color: "rgba(216, 185, 121, 0.6)" }}
            className="text-center font-mono text-xs mt-6 tracking-widest"
          >
            Poem of the day
          </p>
        </div>

        {/* Interactive visual field */}
        <div
          onMouseMove={handleMouseMove}
          style={{
            borderColor: "rgba(216, 185, 121, 0.2)",
            background: "linear-gradient(to bottom right, rgba(216, 185, 121, 0.05), #0d0d0d, #0d0d0d)",
          }}
          className="relative w-full h-96 border rounded-lg overflow-hidden cursor-crosshair"
        >
          {/* Cursor-responsive elements */}
          <div
            style={{
              borderColor: "rgba(216, 185, 121, 0.3)",
              left: `${mousePos.x * 100}%`,
              top: `${mousePos.y * 100}%`,
            }}
            className="absolute w-32 h-32 rounded-full border transition-all duration-100 transform -translate-x-1/2 -translate-y-1/2"
          />

          <div
            style={{
              backgroundColor: "rgba(216, 185, 121, 0.1)",
              left: `${mousePos.x * 100}%`,
              top: `${mousePos.y * 100}%`,
            }}
            className="absolute w-16 h-16 rounded-full blur-xl transition-all duration-200 transform -translate-x-1/2 -translate-y-1/2"
          />

          {/* Center point */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{ backgroundColor: "rgba(216, 185, 121, 0.4)" }} className="w-1 h-1 rounded-full" />
          </div>
        </div>

        <p style={{ color: "rgba(245, 245, 240, 0.4)" }} className="text-center font-mono text-xs mt-6 tracking-widest">
          Move your cursor to interact with the field
        </p>

        {/* Ambient soundscape note */}
        <div
          style={{
            borderColor: "rgba(216, 185, 121, 0.2)",
          }}
          className="mt-20 p-8 border rounded-lg text-center"
        >
          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm mb-4">
            🔊 Ambient soundscape available
          </p>
          <button
            style={{
              borderColor: "rgba(216, 185, 121, 0.4)",
              color: "rgba(216, 185, 121, 0.6)",
            }}
            className="px-6 py-2 border rounded-lg hover:text-[#d8b979] hover:border-[#d8b979] transition-colors font-mono text-sm"
          >
            Enable Audio
          </button>
        </div>
      </div>
    </section>
  )
}