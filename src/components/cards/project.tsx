"use client"

import { useState } from "react"

type Project = {
  id: number
  title: string
  subtitle: string
  image: string
  description: string
  process: string
}

export default function ProjectCard({
  project,
  onSelect,
}: {
  project: Project
  onSelect: (project: Project) => void
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={() => onSelect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group text-left"
    >
      <div
        style={{
          backgroundColor: "rgba(216, 185, 121, 0.05)",
          borderColor: isHovered ? "rgba(216, 185, 121, 0.3)" : "rgba(216, 185, 121, 0.1)",
        }}
        className="relative overflow-hidden rounded-lg mb-6 aspect-video border transition-all duration-300"
      >
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? "scale-105" : "scale-100"
          }`}
        />

        {/* Overlay on hover */}
        <div
          style={{
            backgroundColor: isHovered ? "rgba(216, 185, 121, 0.1)" : "rgba(216, 185, 121, 0)",
          }}
          className="absolute inset-0 backdrop-blur-sm transition-all duration-300"
        />
      </div>

      <div className="space-y-2">
        <h3
          style={{
            color: isHovered ? "#d8b979" : "#f5f5f0",
          }}
          className="text-2xl font-serif transition-colors duration-300"
        >
          {project.title}
        </h3>
        <p style={{ color: "rgba(216, 185, 121, 0.6)" }} className="font-mono text-sm tracking-wide">
          {project.subtitle}
        </p>
      </div>
    </button>
  )
}