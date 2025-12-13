"use client"

import { useState } from "react"
import { SetupView } from "@/components/setup-view"
import { PracticeView } from "@/components/practice-view"
import { ResultsView } from "@/components/results-view"
import { Header } from "@/components/header"

export type Step = "setup" | "practice" | "results"

export interface Answer {
  question: string
  answer: string
  scores: {
    confidence: number
    technical: number
    communication: number
    overall: number
  }
  summary: string
  strengths: string[]
  improvements: string[]
  suggestedAnswer: string
}

export default function InterviewPrepApp() {
  const [step, setStep] = useState<Step>("setup")
  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [experience, setExperience] = useState("Fresher (0 years)")
  const [questions, setQuestions] = useState<string[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Animated background mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-[10%] top-[20%] h-96 w-96 animate-pulse rounded-full bg-blue-600/20 blur-3xl" />
        <div
          className="absolute right-[15%] top-[40%] h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"
          style={{ animation: "pulse 4s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[10%] left-[30%] h-72 w-72 rounded-full bg-cyan-600/20 blur-3xl"
          style={{ animation: "pulse 6s ease-in-out infinite" }}
        />
      </div>

      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div key={step} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {step === "setup" && (
              <SetupView
                company={company}
                setCompany={setCompany}
                role={role}
                setRole={setRole}
                experience={experience}
                setExperience={setExperience}
                onStart={(generatedQuestions) => {
                  setQuestions(generatedQuestions)
                  setStep("practice")
                }}
              />
            )}
            {step === "practice" && (
              <PracticeView
                questions={questions}
                currentQuestion={currentQuestion}
                setCurrentQuestion={setCurrentQuestion}
                answers={answers}
                setAnswers={setAnswers}
                onFinish={() => setStep("results")}
                company={company}
                role={role}
              />
            )}
            {step === "results" && (
              <ResultsView
                answers={answers}
                onRestart={() => {
                  setStep("setup")
                  setCurrentQuestion(0)
                  setAnswers([])
                  setCompany("")
                  setRole("")
                  setExperience("Fresher (0 years)")
                }}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
