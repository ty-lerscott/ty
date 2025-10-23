"use client"

import { useState } from "react"

const laws = [
  { id: 1, arc: "Being", law: "Existence precedes essence", symbol: "◯" },
  { id: 2, arc: "Being", law: "All is interconnected", symbol: "∞" },
  { id: 3, arc: "Becoming", law: "Change is the only constant", symbol: "⟳" },
  { id: 4, arc: "Becoming", law: "Potential shapes reality", symbol: "◇" },
  { id: 5, arc: "Void", law: "Emptiness contains all", symbol: "◯" },
  { id: 6, arc: "Void", law: "Silence speaks truth", symbol: "—" },
  { id: 7, arc: "Emergence", law: "Form arises from formlessness", symbol: "⟡" },
]

export default function RelationSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section style={{ backgroundColor: "#0d0d0d" }} className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <h2 style={{ color: "#f5f5f0" }} className="text-4xl md:text-5xl font-serif mb-4">
            Relation
          </h2>
          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm tracking-widest">
            The 52 Laws of Ontology — Seven Arcs of Being
          </p>
        </div>

        {/* Laws grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {laws.map((item) => (
            <button
              key={item.id}
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              style={{
                borderColor: "rgba(216, 185, 121, 0.2)",
              }}
              className="text-left p-6 border rounded-lg hover:border-[#d8b979]/50 hover:bg-[#d8b979]/5 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-3">
                <span
                  style={{ color: "rgba(216, 185, 121, 0.4)" }}
                  className="text-3xl group-hover:text-[#d8b979]/60 transition-colors"
                >
                  {item.symbol}
                </span>
                <span
                  style={{ color: "rgba(245, 245, 240, 0.4)" }}
                  className="text-xs font-mono uppercase tracking-widest"
                >
                  {item.arc}
                </span>
              </div>

              <h3 style={{ color: "#f5f5f0" }} className="text-lg font-serif mb-2">
                {item.law}
              </h3>

              {expandedId === item.id && (
                <p
                  style={{ color: "rgba(245, 245, 240, 0.6)", borderTopColor: "rgba(216, 185, 121, 0.1)" }}
                  className="text-sm mt-4 pt-4 border-t"
                >
                  This law explores the fundamental nature of {item.arc.toLowerCase()} and its role in the ontological
                  framework.
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}