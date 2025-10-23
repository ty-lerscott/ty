"use client"

import { useState } from "react"
import ProjectCard from "@/components/cards/project"

const projects = [
  {
    id: 1,
    title: "Ontological Mapping",
    subtitle: "The architecture of being",
    image: "/abstract-ontological-diagram.jpg",
    description: "An interactive exploration of dimensional consciousness and the nature of existence.",
    process: "Process: Philosophical inquiry → Visual abstraction → Interactive implementation",
  },
  {
    id: 2,
    title: "Void Resonance",
    subtitle: "Sound as emergence",
    image: "/abstract-sound-waves.png",
    description: "Sonic meditation on the space between silence and presence.",
    process: "Process: Ambient composition → Spatial audio → Immersive experience",
  },
  {
    id: 3,
    title: "Dimensional Shift",
    subtitle: "Perception and reality",
    image: "/abstract-dimensional-geometry.jpg",
    description: "A visual inquiry into how consciousness perceives and constructs reality.",
    process: "Process: Conceptual framework → Generative art → Interactive field",
  },
]

export default function EmergenceSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  return (
    <section style={{ backgroundColor: "#0d0d0d" }} className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <h2 style={{ color: "#f5f5f0" }} className="text-4xl md:text-5xl font-serif mb-4">
            Emergence
          </h2>
          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm tracking-widest">
            Portfolio of works exploring ontology and dimensionality
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>
      </div>

      {/* Project detail overlay */}
      {selectedProject && <ProjectOverlay project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}

function ProjectOverlay({
  project,
  onClose,
}: {
  project: (typeof projects)[0]
  onClose: () => void
}) {
  return (
    <div
      style={{ backgroundColor: "rgba(13, 13, 13, 0.95)" }}
      className="fixed inset-0 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#0d0d0d",
          borderColor: "rgba(216, 185, 121, 0.2)",
        }}
        className="border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 md:p-12">
          {/* Close button */}
          <button
            onClick={onClose}
            style={{ color: "rgba(216, 185, 121, 0.6)" }}
            className="float-right hover:text-[#d8b979] transition-colors mb-4"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Project image */}
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-64 object-cover rounded-lg mb-8"
          />

          {/* Project details */}
          <h3 style={{ color: "#f5f5f0" }} className="text-3xl font-serif mb-2">
            {project.title}
          </h3>
          <p style={{ color: "rgba(216, 185, 121, 0.8)" }} className="font-mono text-sm mb-6">
            {project.subtitle}
          </p>

          <p style={{ color: "rgba(245, 245, 240, 0.8)" }} className="leading-relaxed mb-6">
            {project.description}
          </p>

          <p style={{ color: "rgba(245, 245, 240, 0.6)" }} className="font-mono text-sm leading-relaxed">
            {project.process}
          </p>
        </div>
      </div>
    </div>
  )
}