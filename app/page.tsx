"use client"

import { useEffect, useState } from "react"
import { Presentation, ArrowLeft } from "lucide-react"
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

// Presentation Viewer Component
const PresentationViewer = ({ onBack }: { onBack: () => void }) => {
  const [currentSlide, setCurrentSlide] = useState(1)
  const totalSlides = 12

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        previousSlide()
      } else if (e.key === 'Escape') {
        onBack()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide, onBack])

  const nextSlide = () => {
    setCurrentSlide(prev => prev < totalSlides ? prev + 1 : 1)
  }

  const previousSlide = () => {
    setCurrentSlide(prev => prev > 1 ? prev - 1 : totalSlides)
  }

  const progress = (currentSlide / totalSlides) * 100

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-600 to-purple-900 z-50 overflow-auto">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300" style={{ width: `${progress}%` }} />
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="fixed top-5 left-5 z-50 bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-100 transition-all shadow-lg flex items-center gap-2"
      >
        <ArrowLeft size={20} />
        Back to Main
      </button>

      {/* Print Button */}
      <button
        onClick={() => window.print()}
        className="fixed top-5 right-5 z-50 bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-all shadow-lg"
      >
        🖨️ Print/Save PDF
      </button>

      {/* Slides Container */}
      <div className="flex items-center justify-center min-h-screen p-8">
        <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Slide Content */}
          <div className="min-h-[600px]">
            {currentSlide === 1 && (
              <div className="bg-gradient-to-br from-purple-600 to-purple-900 text-white min-h-[600px] flex flex-col items-center justify-center p-16 text-center">
                <h1 className="text-6xl font-bold mb-6 drop-shadow-lg">HoloEdu AI</h1>
                <h2 className="text-3xl mb-8 font-light">Building an Extraordinary Generation with AI and Holograms</h2>
                <p className="text-2xl mb-8">A Revolutionary Platform for Holistic Education<br />from Age 4 to University</p>
                <div className="bg-white/20 px-8 py-6 rounded-2xl backdrop-blur-sm">
                  <p className="text-xl italic">"From Screen Time to Supreme Minds: Educate, Inspire, Transform."</p>
                </div>
              </div>
            )}

            {currentSlide === 2 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">The Problem</h1>
                <h2 className="text-3xl text-red-600 font-semibold mb-8">Today's Children Are Overwhelmed and Undirected</h2>
                
                <div className="grid grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">7+</h3>
                    <p className="text-lg">Hours daily on screens</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">20%</h3>
                    <p className="text-lg">Screen time is educational</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">250M</h3>
                    <p className="text-lg">Children out of school</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">40%</h3>
                    <p className="text-lg">Drop out of Quran programs</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Fragmented education:</span> School, homework, and extracurriculars lack integration
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Digital distractions:</span> Kids spend most screen time on non-educational content
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Cultural and spiritual gaps:</span> Quran memorization and Islamic teachings sidelined
                  </li>
                </ul>
              </div>
            )}

            {currentSlide === 3 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Our Vision</h1>
                <h2 className="text-3xl text-green-600 font-semibold mb-8">Creating a Super Generation: Committed, Successful, Educated</h2>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🎯 Mission</h3>
                    <p className="text-lg text-gray-800">Use AI and holograms to deliver personalized, immersive education that blends academics, Islamic teachings, and life skills</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🚀 Core Goal</h3>
                    <p className="text-lg text-gray-800">Produce "extraordinary" individuals—intellectually sharp, spiritually grounded, and time-efficient</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">💡 Unique Angle</h3>
                    <p className="text-lg text-gray-800">Parents scan child's face to create personalized hologram avatar, making learning interactive and familial</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">⭐ Result</h3>
                    <p className="text-lg text-gray-800">Kids from 4 to university become leaders, innovators, and faithful contributors to society</p>
                  </div>
                </div>
              </div>
            )}

            {currentSlide === 4 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">The Solution: HoloEdu AI Platform</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">One Platform, Infinite Possibilities</h2>
                
                <ul className="space-y-4 mb-8">
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">All-in-one app and hardware:</span> Mobile/web platform integrated with a compact hologram projector box (affordable, ~$100-200 unit cost)
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Parent Setup:</span> Scan Parents face to generate a custom hologram avatar that "lives" in the child's daily routine
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">AI-Powered Scheduling:</span> Intelligent time management—Quran memorization sessions, hologram-guided prayers, documentary viewing
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Holistic Curriculum:</span> School study support, unique Quran teaching/recitation methods, life skills via immersive holograms
                  </li>
                </ul>

                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-2xl text-center">
                  <h3 className="text-3xl text-purple-600 font-semibold">HoloEdu turns every moment into mastery</h3>
                </div>
              </div>
            )}

            {currentSlide === 5 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Key Features</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">Innovative Tools for Transformative Learning</h2>
                
                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">🎭 Personalized Hologram Avatars</h3>
                    <p className="text-gray-800">Child's face scanned for relatable, interactive projections—avatar leads prayer or recites Quran in a gamified way</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">⏰ AI Time Controller</h3>
                    <p className="text-gray-800">Automates daily routines: After school, AI shifts to Quran preservation; includes breaks for educational documentaries</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">📖 Quran & Islamic Focus</h3>
                    <p className="text-gray-800">Unique recitation methods with interactive tajweed corrections via AI voice analysis</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">🎓 Academic Support</h3>
                    <p className="text-gray-800">AI tutors for school subjects, progress tracking, adaptive quizzes</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">👨‍👩‍👧 Parental Controls</h3>
                    <p className="text-gray-800">Real-time reports on child's engagement, commitment, and success metrics</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">📈 Scalable Content</h3>
                    <p className="text-gray-800">From preschool basics to university prep, with community features for peer learning</p>
                  </div>
                </div>
              </div>
            )}

            {currentSlide === 6 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Technology Stack</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">Cutting-Edge AI Meets Immersive Holograms</h2>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🤖 AI Model</h3>
                    <p className="text-lg text-gray-800">Custom-built for time management, content personalization, and Quran recitation feedback with real-time analysis</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🔮 Hologram Technology</h3>
                    <p className="text-lg text-gray-800">Portable projector box creates 3D projections for face-to-face-like interactions and better engagement</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🔗 Integration</h3>
                    <p className="text-lg text-gray-800">App scans face → AI generates avatar behaviors → Projector beams content in real-time</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-2xl font-bold text-purple-600 mb-4">🔒 Security</h3>
                    <p className="text-lg text-gray-800">End-to-end encryption for child data; compliant with global privacy standards</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-2xl text-center">
                  <p className="text-2xl text-purple-600 font-semibold">Tech that's futuristic yet accessible—proven in education today</p>
                </div>
              </div>
            )}

            {currentSlide === 7 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Market Opportunity</h1>
                <h2 className="text-3xl text-green-600 font-semibold mb-8">Tapping into a Booming $200B+ EdTech Market</h2>
                
                <div className="grid grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">$200B</h3>
                    <p className="text-lg">Global EdTech Market 2025</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">18-20%</h3>
                    <p className="text-lg">Annual Growth Rate</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">$27B</h3>
                    <p className="text-lg">MEA EdTech by 2033</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">500M+</h3>
                    <p className="text-lg">Target Muslim Youth</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Global EdTech:</span> Growing to $700B+ by 2035
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Islamic/MEA Focus:</span> Middle East EdTech from $11-12B to $27B by 2033
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Saudi Arabia:</span> From $2.3B to $6.8B in EdTech investment
                  </li>
                  <li className="bg-gradient-to-r from-gray-50 to-white p-5 border-l-4 border-purple-600 rounded-lg">
                    <span className="font-bold text-purple-600">Underserved Niche:</span> Few platforms combine AI, holograms, and Islamic education—huge first-mover advantage
                  </li>
                </ul>
              </div>
            )}

            {currentSlide === 8 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Business Model & Monetization</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">Sustainable Growth with Multiple Revenue Streams</h2>
                
                <div className="grid grid-cols-4 gap-6 mb-8">
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">💎 Freemium Model</h3>
                    <p className="text-gray-800">Basic app free; premium features at $5-10/month per child</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">📦 Hardware Sales</h3>
                    <p className="text-gray-800">Hologram projector: $150-250/unit, bundled with subscriptions</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">🤝 Partnerships</h3>
                    <p className="text-gray-800">Schools/mosques institutional licensing; content affiliates</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-600 transition-all">
                    <h3 className="text-xl font-bold text-purple-600 mb-3">📊 Upsell</h3>
                    <p className="text-gray-800">Advanced modules and personalized coaching</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">Year 1</h3>
                    <p className="text-lg">10K users → $1M revenue</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                    <h3 className="text-5xl font-bold mb-3">Year 3</h3>
                    <p className="text-lg">1M users via viral referrals</p>
                  </div>
                </div>
              </div>
            )}

            {currentSlide === 9 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Competitive Advantage</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">Why HoloEdu Wins</h2>
                
                <table className="w-full mb-8 shadow-xl">
                  <thead>
                    <tr className="bg-gradient-to-r from-purple-600 to-purple-800 text-white">
                      <th className="p-5 text-left text-lg">Feature</th>
                      <th className="p-5 text-left text-lg">HoloEdu AI</th>
                      <th className="p-5 text-left text-lg">Competitors (Khan Academy, Duolingo)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b border-gray-200">
                      <td className="p-4 font-bold text-gray-800">AI Time Management</td>
                      <td className="p-4 text-green-600 font-bold text-xl">✓ Yes</td>
                      <td className="p-4 text-red-600 font-bold text-xl">✗ No</td>
                    </tr>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td className="p-4 font-bold text-gray-800">Hologram Immersion</td>
                      <td className="p-4 text-green-600 font-bold text-xl">✓ Yes</td>
                      <td className="p-4 text-red-600 font-bold text-xl">✗ No</td>
                    </tr>
                    <tr className="bg-white border-b border-gray-200">
                      <td className="p-4 font-bold text-gray-800">Islamic Curriculum</td>
                      <td className="p-4 text-green-600 font-bold text-xl">✓ Full Integration</td>
                      <td className="p-4 text-red-600 font-bold text-xl">✗ Limited/None</td>
                    </tr>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <td className="p-4 font-bold text-gray-800">Personalized Avatars</td>
                      <td className="p-4 text-green-600 font-bold text-xl">✓ Yes</td>
                      <td className="p-4 text-red-600 font-bold text-xl">✗ No</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-4 font-bold text-gray-800">Engagement Boost</td>
                      <td className="p-4 text-green-600 font-bold text-xl">✓ 30-50% higher retention</td>
                      <td className="p-4 text-red-600 font-bold text-xl">✗ Standard 2D apps</td>
                    </tr>
                  </tbody>
                </table>

                <div className="bg-gray-50 p-8 rounded-2xl text-center">
                  <p className="text-2xl text-purple-600 font-semibold">We're not competing—we're redefining the game</p>
                </div>
              </div>
            )}

            {currentSlide === 10 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">Roadmap & Milestones</h1>
                <h2 className="text-3xl text-purple-600 font-semibold mb-8">From Idea to Impact: Our Path Forward</h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg min-w-[150px] text-center">Q4 2025</div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-xl border-l-4 border-purple-600">
                      <strong className="text-xl text-gray-800 block mb-2">MVP Development</strong>
                      <p className="text-gray-700">App + prototype hologram development and initial testing</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg min-w-[150px] text-center">Q1 2026</div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-xl border-l-4 border-purple-600">
                      <strong className="text-xl text-gray-800 block mb-2">Beta Testing</strong>
                      <p className="text-gray-700">500 families pilot program; AI model training and refinement</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg min-w-[150px] text-center">Q2 2026</div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-xl border-l-4 border-purple-600">
                      <strong className="text-xl text-gray-800 block mb-2">MEA Launch</strong>
                      <p className="text-gray-700">Launch in Middle East markets; partnerships with schools and mosques</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg min-w-[150px] text-center">Q3 2026</div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-xl border-l-4 border-purple-600">
                      <strong className="text-xl text-gray-800 block mb-2">Global Expansion</strong>
                      <p className="text-gray-700">International rollout; hologram hardware production at scale</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-2xl text-center shadow-xl">
                  <h3 className="text-5xl font-bold mb-3">50K Users</h3>
                  <p className="text-lg">Target by end of Year 1 with 80% Quran retention rate</p>
                </div>
              </div>
            )}

            {currentSlide === 11 && (
              <div className="p-16">
                <h1 className="text-5xl font-bold text-purple-600 mb-8 border-b-4 border-purple-600 pb-4">The Ask</h1>
                <h2 className="text-3xl text-green-600 font-semibold mb-8">Join the Revolution: Invest in the Future</h2>
                
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-10 rounded-2xl text-center mb-8 shadow-xl">
                  <h3 className="text-4xl font-bold mb-4">Seeking: $500K Seed Funding</h3>
                  <p className="text-2xl">For MVP build, AI development, and initial marketing</p>
                </div>

                <div className="grid grid-cols-4 gap-6 mb-8">
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200">
                    <h3 className="text-4xl font-bold text-purple-600 mb-3">40%</h3>
                    <p className="font-bold text-gray-800 mb-2">Tech Development</p>
                    <p className="text-sm text-gray-600">AI models, app development, platform infrastructure</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200">
                    <h3 className="text-4xl font-bold text-purple-600 mb-3">30%</h3>
                    <p className="font-bold text-gray-800 mb-2">Hardware Prototyping</p>
                    <p className="text-sm text-gray-600">Hologram projector development and testing</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200">
                    <h3 className="text-4xl font-bold text-purple-600 mb-3">20%</h3>
                    <p className="font-bold text-gray-800 mb-2">Marketing</p>
                    <p className="text-sm text-gray-600">User acquisition and brand building</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200">
                    <h3 className="text-4xl font-bold text-purple-600 mb-3">10%</h3>
                    <p className="font-bold text-gray-800 mb-2">Operations</p>
                    <p className="text-sm text-gray-600">Team building and infrastructure</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-2xl text-center">
                  <h3 className="text-3xl text-purple-600 font-bold mb-4">ROI Potential</h3>
                  <p className="text-2xl text-gray-800">Projected <strong className="text-green-600">10x return in 3-5 years</strong> amid EdTech boom</p>
                </div>
              </div>
            )}

            {currentSlide === 12 && (
              <div className="bg-gradient-to-br from-purple-600 to-purple-900 text-white min-h-[600px] flex flex-col items-center justify-center p-16 text-center">
                <h1 className="text-6xl font-bold mb-8 drop-shadow-lg">Thank You!</h1>
                <h2 className="text-3xl mb-12 font-light">Let's Build the Future Together</h2>
                
                <div className="bg-white/20 px-12 py-10 rounded-2xl backdrop-blur-sm mb-8">
                  <h3 className="text-3xl font-semibold mb-6">Questions & Discussion</h3>
                  <p className="text-2xl mb-4">Contact: +21621021867</p>
                  <p className="text-xl">HoloEdu AI — AI + Holograms for an Unbeatable Generation</p>
                </div>

                <div className="bg-white/20 px-8 py-6 rounded-2xl backdrop-blur-sm">
                  <p className="text-xl italic">"Your investment today creates legends tomorrow"</p>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="bg-gray-50 px-16 py-6 flex justify-between items-center border-t-2 border-gray-200">
            <button
              onClick={previousSlide}
              className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all"
            >
              ← Previous
            </button>
            <span className="text-xl font-semibold text-gray-700">
              {currentSlide} / {totalSlides}
            </span>
            <button
              onClick={nextSlide}
              className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showPresentation, setShowPresentation] = useState(false)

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

  if (showPresentation) {
    return <PresentationViewer onBack={() => setShowPresentation(false)} />
  }

  return (
    <main className="bg-black text-white overflow-x-hidden">
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Presentation Button */}
      <button
        onClick={() => setShowPresentation(true)}
        className="fixed top-8 right-8 z-50 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-all flex items-center gap-3 animate-pulse hover:animate-none"
      >
        <Presentation size={24} />
        View Presentation
      </button>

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