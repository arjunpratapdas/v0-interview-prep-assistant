"use client"

import { useState } from "react"
import { Briefcase, Loader2, Sparkles, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface SetupViewProps {
  company: string
  setCompany: (company: string) => void
  role: string
  setRole: (role: string) => void
  experience: string
  setExperience: (experience: string) => void
  onStart: (questions: string[]) => void
}

export function SetupView({ company, setCompany, role, setRole, experience, setExperience, onStart }: SetupViewProps) {
  const [loading, setLoading] = useState(false)
  const [focusedInput, setFocusedInput] = useState<string | null>(null)

  const handleGenerate = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const questions = [
      `Tell me about yourself and why you want to work at ${company}.`,
      `What interests you about the ${role} position?`,
      `Describe a challenging project you worked on and how you overcame obstacles.`,
      `What are your greatest strengths and weaknesses?`,
      `How do you stay updated with the latest technologies in your field?`,
      `Describe a time when you had to work in a team to achieve a goal.`,
      `What do you know about ${company} and our products/services?`,
      `Where do you see yourself in 5 years?`,
      `How would you handle a disagreement with a team member?`,
      `Why should we hire you for this ${role} position?`,
    ]

    onStart(questions)
    setLoading(false)
  }

  return (
    <div className="flex min-h-[calc(100vh-200px)] items-center justify-center p-4">
      <div className="w-full max-w-2xl animate-in fade-in zoom-in-95 duration-700">
        <div className="group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/20 md:p-10">
          {/* Subtle gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative">
            <div className="mb-10 text-center">
              <div className="relative mb-5 flex justify-center">
                <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20 blur-2xl" />
                <div className="relative rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-4 shadow-lg shadow-blue-500/50">
                  <Briefcase className="h-12 w-12 text-white" />
                </div>
              </div>
              <h2 className="mb-3 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                Start Your Interview Practice
              </h2>
              <p className="text-lg text-slate-400">Get personalized AI feedback on your interview answers</p>
            </div>

            <div className="space-y-6">
              <div className="group/input">
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Zap className="h-4 w-4 text-blue-400" />
                  Company Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    onFocus={() => setFocusedInput("company")}
                    onBlur={() => setFocusedInput(null)}
                    placeholder="e.g., TCS, Google, Amazon, Microsoft"
                    className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 shadow-inner backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                  {focusedInput === "company" && (
                    <div className="absolute -inset-0.5 -z-10 animate-pulse rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 opacity-75 blur" />
                  )}
                </div>
              </div>

              <div className="group/input">
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Sparkles className="h-4 w-4 text-purple-400" />
                  Job Role
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    onFocus={() => setFocusedInput("role")}
                    onBlur={() => setFocusedInput(null)}
                    placeholder="e.g., Software Engineer, Data Analyst"
                    className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 shadow-inner backdrop-blur-sm transition-all duration-300 focus:border-purple-500 focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                  {focusedInput === "role" && (
                    <div className="absolute -inset-0.5 -z-10 animate-pulse rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-75 blur" />
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Experience Level</label>
                <Select value={experience} onValueChange={setExperience}>
                  <SelectTrigger className="h-14 rounded-xl border-slate-600/50 bg-slate-800/50 text-white shadow-inner backdrop-blur-sm transition-all hover:bg-slate-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fresher (0 years)">Fresher (0 years)</SelectItem>
                    <SelectItem value="1-2 Years">1-2 Years</SelectItem>
                    <SelectItem value="3-5 Years">3-5 Years</SelectItem>
                    <SelectItem value="5+ Years">5+ Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!company || !role || loading}
                className="group relative h-14 w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-base font-semibold text-white shadow-lg shadow-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/60 disabled:opacity-50 disabled:shadow-none"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Generating personalized questions...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Generate Interview Questions
                    </>
                  )}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
