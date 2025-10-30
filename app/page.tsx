"use client"

import { useEffect, useState } from "react"
import PlatformArchitecture from "@/components/sections/platform-architecture"
import DailyScheduleFlow from "@/components/sections/daily-schedule-flow"
import AISystemsVisualization from "@/components/sections/ai-systems-visualization"
import ContentLayers from "@/components/sections/content-layers"
import HardwareSpecification from "@/components/sections/hardware-specification"
import MarketOpportunity from "@/components/sections/market-opportunity"
import BusinessModel from "@/components/sections/business-model"
import CurriculumStructure from "@/components/sections/curriculum-structure"
import TeamAndResources from "@/components/sections/team-and-resources"
import SuccessMetrics from "@/components/sections/success-metrics"
import InvestmentCTA from "@/components/sections/investment-cta"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(scrolled)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="bg-black text-white overflow-x-hidden">
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Integrated 3D-Text Sections */}
      <PlatformArchitecture />
      <DailyScheduleFlow />
      <AISystemsVisualization />
      <ContentLayers />
      <HardwareSpecification />
      <MarketOpportunity />
      <BusinessModel />
      <CurriculumStructure />
      <TeamAndResources />
      <SuccessMetrics />
      <InvestmentCTA />
    </main>
  )
}
