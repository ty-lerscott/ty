"use client"

const entries = [
  {
    id: 1,
    date: "2025-01-15",
    title: "On the Nature of Void",
    excerpt: "The void is not absence, but potential. It is the canvas upon which all form emerges.",
    type: "reflection",
  },
  {
    id: 2,
    date: "2025-01-10",
    title: "Dimensional Consciousness",
    excerpt: "We perceive three dimensions, yet consciousness operates in infinite planes of being.",
    type: "philosophy",
  },
  {
    id: 3,
    date: "2025-01-05",
    title: "The Breath Between",
    excerpt: "In the space between thought and silence, truth emerges.",
    type: "poem",
  },
  {
    id: 4,
    date: "2024-12-28",
    title: "Emergence as Art",
    excerpt: "Art is the practice of making the invisible visible, the potential actual.",
    type: "reflection",
  },
]

export default function FormSection() {
  return (
    <section style={{ backgroundColor: "#0d0d0d" }} className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <h2 style={{ color: "#f5f5f0" }} className="text-4xl md:text-5xl font-serif mb-4">
            Form
          </h2>
          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm tracking-widest">
            Journal of thoughts, reflections, and poetic inquiry
          </p>
        </div>

        {/* Journal entries */}
        <div className="space-y-12">
          {entries.map((entry) => (
            <article
              key={entry.id}
              style={{
                borderBottomColor: "rgba(216, 185, 121, 0.1)",
              }}
              className="pb-12 border-b last:border-b-0 hover:border-[#d8b979]/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-4 md:gap-8">
                {/* Date */}
                <div className="flex-shrink-0 pt-1">
                  <time style={{ color: "rgba(216, 185, 121, 0.6)" }} className="font-mono text-xs tracking-widest">
                    {new Date(entry.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 style={{ color: "#f5f5f0" }} className="text-xl font-serif">
                      {entry.title}
                    </h3>
                    <span
                      style={{ color: "rgba(245, 245, 240, 0.4)" }}
                      className="text-xs font-mono uppercase tracking-widest"
                    >
                      {entry.type}
                    </span>
                  </div>
                  <p style={{ color: "rgba(245, 245, 240, 0.7)" }} className="leading-relaxed">
                    {entry.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}