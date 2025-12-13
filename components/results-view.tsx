"use client"

import type React from "react"
import { Trophy, TrendingUp, Target, Award, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Answer } from "@/app/page"

interface ResultsViewProps {
  answers: Answer[]
  onRestart: () => void
}

export function ResultsView({ answers, onRestart }: ResultsViewProps) {
  const totalScore = answers.reduce((sum, answer) => sum + answer.scores.overall, 0) / answers.length
  const avgConfidence = answers.reduce((sum, answer) => sum + answer.scores.confidence, 0) / answers.length
  const masteredQuestions = answers.filter((a) => a.scores.overall >= 80).length

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="animate-in fade-in zoom-in-95 text-center duration-700">
        <div className="relative mb-6 inline-block">
          <div className="absolute inset-0 animate-pulse rounded-full bg-yellow-500/30 blur-3xl" />
          <Trophy className="relative h-20 w-20 text-yellow-500 drop-shadow-2xl" />
        </div>
        <h2 className="mb-3 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          Session Complete!
        </h2>
        <p className="text-xl text-slate-400">Amazing work! You answered all {answers.length} questions</p>
      </div>

      <div className="animate-in fade-in zoom-in-95 duration-700" style={{ animationDelay: "200ms" }}>
        <div className="group relative overflow-hidden rounded-3xl border-2 border-blue-500/50 bg-gradient-to-br from-blue-900/30 via-slate-900/50 to-purple-900/30 p-10 text-center shadow-2xl backdrop-blur-xl transition-all hover:border-blue-400/70 hover:shadow-blue-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-3 text-sm font-bold uppercase tracking-widest text-slate-400">Average Overall Score</div>
            <div className="mb-2 bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-8xl font-bold text-transparent drop-shadow-2xl">
              {Math.round(totalScore)}
            </div>
            <div className="text-slate-400">Out of 100</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            icon: <TrendingUp className="h-10 w-10 text-green-400" />,
            title: "Average Confidence",
            value: Math.round(avgConfidence),
            color: "green",
            delay: 300,
          },
          {
            icon: <Target className="h-10 w-10 text-blue-400" />,
            title: "Questions Completed",
            value: answers.length,
            color: "blue",
            delay: 400,
          },
          {
            icon: <Award className="h-10 w-10 text-amber-400" />,
            title: "Questions Mastered",
            value: masteredQuestions,
            subtitle: "(Score ≥ 80)",
            color: "amber",
            delay: 500,
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${stat.delay}ms`, animationFillMode: "both" }}
          >
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div
        className="animate-in fade-in slide-in-from-bottom-4 rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        style={{ animationDelay: "600ms", animationFillMode: "both" }}
      >
        <h3 className="mb-6 text-2xl font-bold">Your Performance Breakdown</h3>
        <div className="space-y-4">
          {answers.map((answer, index) => (
            <div
              key={index}
              className="group animate-in fade-in slide-in-from-left overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/50 p-5 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/30 hover:shadow-xl"
              style={{ animationDelay: `${700 + index * 50}ms`, animationFillMode: "both" }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl font-bold shadow-lg transition-all ${
                    answer.scores.overall >= 71
                      ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-green-500/50"
                      : answer.scores.overall >= 41
                        ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-amber-500/50"
                        : "bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-red-500/50"
                  }`}
                >
                  {answer.scores.overall}
                </div>
                <div className="flex-1">
                  <p className="mb-3 font-semibold leading-relaxed text-slate-200">
                    Q{index + 1}: {answer.question}
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-400">
                      Confidence: {answer.scores.confidence}
                    </span>
                    <span className="rounded-full bg-purple-500/10 px-3 py-1 text-purple-400">
                      Technical: {answer.scores.technical}
                    </span>
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
                      Communication: {answer.scores.communication}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="animate-in fade-in zoom-in-95"
        style={{ animationDelay: `${700 + answers.length * 50 + 100}ms`, animationFillMode: "both" }}
      >
        <Button
          onClick={onRestart}
          className="group relative h-16 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-lg font-bold shadow-2xl shadow-blue-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-blue-500/70"
          size="lg"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="relative z-10 flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6" />
            Start New Practice Session
          </span>
        </Button>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: React.ReactNode
  title: string
  value: number
  subtitle?: string
  color: "green" | "blue" | "amber"
}) {
  const colorClasses = {
    green: "border-green-500/30 bg-green-900/10 hover:border-green-500/50 hover:shadow-green-500/20",
    blue: "border-blue-500/30 bg-blue-900/10 hover:border-blue-500/50 hover:shadow-blue-500/20",
    amber: "border-amber-500/30 bg-amber-900/10 hover:border-amber-500/50 hover:shadow-amber-500/20",
  }

  return (
    <div
      className={`group rounded-2xl border p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl ${colorClasses[color]}`}
    >
      <div className="mb-4 flex justify-center transition-transform duration-300 group-hover:scale-110">{icon}</div>
      <div className="text-center">
        <div className="mb-2 text-4xl font-bold">{value}</div>
        <div className="text-sm font-medium text-slate-300">
          {title}
          {subtitle && <div className="mt-1 text-xs text-slate-500">{subtitle}</div>}
        </div>
      </div>
    </div>
  )
}
