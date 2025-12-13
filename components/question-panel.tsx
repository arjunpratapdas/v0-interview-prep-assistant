"use client"

import { Loader2, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

interface QuestionPanelProps {
  question: string
  currentQuestion: number
  totalQuestions: number
  answer: string
  setAnswer: (answer: string) => void
  onSubmit: () => void
  analyzing: boolean
  hasSubmitted: boolean
}

export function QuestionPanel({
  question,
  currentQuestion,
  totalQuestions,
  answer,
  setAnswer,
  onSubmit,
  analyzing,
  hasSubmitted,
}: QuestionPanelProps) {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  return (
    <div className="group h-full rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-blue-500/30 md:p-8">
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">
            Question {currentQuestion + 1} of {totalQuestions}
          </span>
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="relative h-2.5 overflow-hidden rounded-full bg-slate-800 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 shadow-lg shadow-blue-500/50 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="relative mb-8 overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-slate-800 to-slate-800/50 p-6 shadow-xl">
        <div className="absolute right-4 top-4 opacity-10">
          <MessageSquare className="h-16 w-16" />
        </div>
        <p className="relative text-lg font-semibold leading-relaxed text-slate-100">{question}</p>
      </div>

      <div className="mb-6">
        <label className="mb-3 block text-sm font-medium text-slate-300">Your Answer:</label>
        <div className="group/textarea relative">
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here... Think out loud as if answering the interviewer"
            className="h-56 w-full resize-none rounded-xl border border-slate-600/50 bg-slate-800/50 p-4 text-white placeholder-slate-500 shadow-inner backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-60"
            disabled={hasSubmitted}
          />
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 blur transition-opacity duration-300 group-focus-within/textarea:opacity-20" />
        </div>
      </div>

      <Button
        onClick={onSubmit}
        disabled={!answer || analyzing || hasSubmitted}
        className="group relative h-12 w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 font-semibold shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/50 disabled:opacity-50 disabled:shadow-none disabled:hover:scale-100"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {analyzing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : hasSubmitted ? (
            "Answer Submitted ✓"
          ) : (
            "Submit Answer"
          )}
        </span>
      </Button>
    </div>
  )
}
