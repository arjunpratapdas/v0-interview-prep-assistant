"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { QuestionPanel } from "@/components/question-panel"
import { AnalysisPanel } from "@/components/analysis-panel"
import type { Answer } from "@/app/page"

interface PracticeViewProps {
  questions: string[]
  currentQuestion: number
  setCurrentQuestion: (index: number) => void
  answers: Answer[]
  setAnswers: (answers: Answer[]) => void
  onFinish: () => void
  company: string
  role: string
}

export function PracticeView({
  questions,
  currentQuestion,
  setCurrentQuestion,
  answers,
  setAnswers,
  onFinish,
}: PracticeViewProps) {
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [analyzing, setAnalyzing] = useState(false)
  const [currentScores, setCurrentScores] = useState<Answer | null>(null)

  const handleSubmit = async () => {
    setAnalyzing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const scores = {
      confidence: Math.floor(Math.random() * 30) + 70,
      technical: Math.floor(Math.random() * 30) + 70,
      communication: Math.floor(Math.random() * 30) + 70,
      overall: 0,
    }
    scores.overall = Math.floor((scores.confidence + scores.technical + scores.communication) / 3)

    const result: Answer = {
      question: questions[currentQuestion],
      answer: currentAnswer,
      scores,
      summary:
        "Your response demonstrates good understanding of the topic with clear communication. You showed confidence in your delivery and provided relevant examples.",
      strengths: ["Clear and structured communication", "Relevant examples provided", "Good technical knowledge"],
      improvements: [
        "Could elaborate more on specific technical details",
        "Consider adding more quantifiable achievements",
      ],
      suggestedAnswer:
        "Consider starting with a brief overview, then diving into specific examples with measurable outcomes. End with what you learned from the experience and how it applies to this role.",
    }

    setCurrentScores(result)
    setAnswers([...answers, result])
    setAnalyzing(false)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setCurrentAnswer("")
      setCurrentScores(null)
    } else {
      onFinish()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setCurrentAnswer("")
      setCurrentScores(answers[currentQuestion - 1] || null)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid gap-6 lg:grid-cols-[45%_55%]">
        <div className="animate-in slide-in-from-left duration-700">
          <QuestionPanel
            question={questions[currentQuestion]}
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            answer={currentAnswer}
            setAnswer={setCurrentAnswer}
            onSubmit={handleSubmit}
            analyzing={analyzing}
            hasSubmitted={!!currentScores}
          />
        </div>
        <div className="animate-in slide-in-from-right duration-700">
          <AnalysisPanel analyzing={analyzing} scores={currentScores} />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-slate-700/50 bg-slate-900/80 p-5 shadow-xl backdrop-blur-xl">
        <Button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          variant="outline"
          className="group h-11 rounded-xl border-slate-600/50 bg-slate-800/50 backdrop-blur-sm transition-all hover:scale-105 hover:border-blue-500/50 hover:bg-slate-800 disabled:opacity-40 disabled:hover:scale-100"
        >
          <ChevronLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
          Previous
        </Button>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-400">
            {answers.length} / {questions.length}
          </span>
          <div className="flex gap-1.5">
            {Array.from({ length: questions.length }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  idx < answers.length
                    ? "w-6 bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/50"
                    : idx === currentQuestion
                      ? "w-6 bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50"
                      : "bg-slate-700"
                }`}
              />
            ))}
          </div>
        </div>

        <Button
          onClick={handleNext}
          disabled={!currentScores}
          className={`group h-11 rounded-xl font-semibold shadow-lg transition-all hover:scale-105 disabled:opacity-40 disabled:shadow-none disabled:hover:scale-100 ${
            currentQuestion === questions.length - 1
              ? "bg-gradient-to-r from-green-600 to-emerald-600 shadow-green-500/50 hover:shadow-xl hover:shadow-green-500/60"
              : "bg-gradient-to-r from-blue-600 to-cyan-600 shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60"
          }`}
        >
          {currentQuestion === questions.length - 1 ? "View Results" : "Next"}
          <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}
