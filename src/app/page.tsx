"use client"

import { useEffect, useState } from "react"
import VoidSection from "@/components/sections/void"
import EmergenceSection from "@/components/sections/emergence"
import FormSection from "@/components/sections/form"
import RelationSection from "@/components/sections/relation"
import TranscendenceSection from "@/components/sections/transcendence"
import Footer from "@/components/sections/footer"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollTop = window.scrollY
      const totalScroll = documentHeight - windowHeight
      const progress = totalScroll > 0 ? scrollTop / totalScroll : 0
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main style={{ backgroundColor: "#0d0d0d", color: "#f5f5f0" }} className="overflow-x-hidden">
      {/* Scroll progress indicator */}
      <div
        style={{ backgroundColor: "#d8b979", width: `${scrollProgress * 100}%` }}
        className="fixed top-0 left-0 h-1 z-50 transition-all duration-300"
      />

      <VoidSection />
      <EmergenceSection />
      <FormSection />
      <RelationSection />
      <TranscendenceSection />
      <Footer />
    </main>
  )
}