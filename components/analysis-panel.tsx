"use client"

import type React from "react"

import { Brain, Loader2, ChevronDown, Copy } from "lucide-react"
import { useState } from "react"
import type { Answer } from "@/app/page"
import { cn } from "@/lib/utils"

interface AnalysisPanelProps {
  analyzing: boolean
  scores: Answer | null
}

export function AnalysisPanel({ analyzing, scores }: AnalysisPanelProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    strengths: true,
    improvements: true,
    suggested: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const getScoreColor = (score: number) => {
    if (score >= 71) return "text-green-400 border-green-400"
    if (score >= 41) return "text-amber-400 border-amber-400"
    return "text-red-400 border-red-400"
  }

  const getScoreBg = (score: number) => {
    if (score >= 71) return "bg-green-900/10 border-green-400/30"
    if (score >= 41) return "bg-amber-900/10 border-amber-400/30"
    return "bg-red-900/10 border-red-400/30"
  }

  if (!analyzing && !scores) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">
        <div className="text-center">
          <div className="relative mb-4 inline-block">
            <div className="absolute inset-0 animate-pulse rounded-full bg-slate-600/20 blur-xl" />
            <Brain className="relative h-16 w-16 text-slate-600" />
          </div>
          <p className="text-lg text-slate-400">Submit your answer to see AI feedback</p>
        </div>
      </div>
    )
  }

  if (analyzing) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">
        <div className="text-center">
          <div className="relative mb-4 inline-block">
            <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20 blur-2xl" />
            <Loader2 className="relative h-16 w-16 animate-spin text-blue-500" />
          </div>
          <p className="mb-2 text-lg font-medium text-slate-200">Analyzing your response...</p>
          <p className="text-sm text-slate-400">Our AI is evaluating your answer</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl md:p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "CONFIDENCE", score: scores!.scores.confidence, desc: "Speaking clarity", delay: 0 },
          { title: "TECHNICAL", score: scores!.scores.technical, desc: "Accuracy", delay: 100 },
          { title: "COMMUNICATION", score: scores!.scores.communication, desc: "Structure", delay: 200 },
        ].map((item, idx) => (
          <div
            key={idx}
            className="animate-in fade-in zoom-in-95"
            style={{ animationDelay: `${item.delay}ms`, animationFillMode: "both" }}
          >
            <ScoreCard title={item.title} score={item.score} description={item.desc} />
          </div>
        ))}
      </div>

      <div
        className={cn(
          "group relative overflow-hidden rounded-2xl border-2 p-8 text-center transition-all duration-500 animate-in fade-in zoom-in-95",
          getScoreBg(scores!.scores.overall),
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-400">Overall Score</div>
          <div className={cn("text-7xl font-bold transition-all duration-500", getScoreColor(scores!.scores.overall))}>
            {scores!.scores.overall}
          </div>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-2 rounded-xl border border-slate-700/50 bg-slate-800/50 p-5 shadow-lg backdrop-blur-sm duration-500">
        <p className="leading-relaxed text-slate-200">{scores!.summary}</p>
      </div>

      <CollapsibleSection
        title="💪 Key Strengths"
        isExpanded={expandedSections.strengths}
        onToggle={() => toggleSection("strengths")}
        color="green"
      >
        <div className="space-y-3">
          {scores!.strengths.map((strength, index) => (
            <div
              key={index}
              className="animate-in slide-in-from-left rounded-xl border border-green-400/30 bg-green-900/10 p-4 text-sm font-medium text-green-300 shadow-sm backdrop-blur-sm transition-all hover:scale-[1.02] hover:border-green-400/50 hover:bg-green-900/20"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
            >
              {strength}
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        title="🎯 Areas to Improve"
        isExpanded={expandedSections.improvements}
        onToggle={() => toggleSection("improvements")}
        color="amber"
      >
        <div className="space-y-3">
          {scores!.improvements.map((improvement, index) => (
            <div
              key={index}
              className="animate-in slide-in-from-left rounded-xl border border-amber-400/30 bg-amber-900/10 p-4 text-sm font-medium text-amber-300 shadow-sm backdrop-blur-sm transition-all hover:scale-[1.02] hover:border-amber-400/50 hover:bg-amber-900/20"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
            >
              {improvement}
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        title="✨ Better Approach"
        isExpanded={expandedSections.suggested}
        onToggle={() => toggleSection("suggested")}
        color="slate"
      >
        <div className="relative rounded-xl border border-slate-600/50 bg-slate-800/50 p-5 shadow-lg backdrop-blur-sm">
          <p className="italic leading-relaxed text-slate-200">{scores!.suggestedAnswer}</p>
          <button className="absolute right-3 top-3 rounded-lg bg-slate-700/50 p-2 text-slate-400 backdrop-blur-sm transition-all hover:scale-110 hover:bg-slate-700 hover:text-white">
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </CollapsibleSection>
    </div>
  )
}

function ScoreCard({ title, score, description }: { title: string; score: number; description: string }) {
  const getScoreColor = (score: number) => {
    if (score >= 71) return "from-green-500 to-emerald-500 text-green-400"
    if (score >= 41) return "from-amber-500 to-orange-500 text-amber-400"
    return "from-red-500 to-rose-500 text-red-400"
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-800/50 p-5 text-center shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-10", getScoreColor(score))} />
      <div className="relative">
        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">{title}</div>
        <div className={cn("mb-1 text-5xl font-bold transition-all duration-500", getScoreColor(score).split(" ")[2])}>
          {score}
        </div>
        <div className="text-xs text-slate-500">{description}</div>
      </div>
    </div>
  )
}

function CollapsibleSection({
  title,
  isExpanded,
  onToggle,
  color,
  children,
}: {
  title: string
  isExpanded: boolean
  onToggle: () => void
  color: "green" | "amber" | "slate"
  children: React.ReactNode
}) {
  const colorClasses = {
    green: "text-green-400 hover:bg-green-500/5",
    amber: "text-amber-400 hover:bg-amber-500/5",
    slate: "text-slate-300 hover:bg-slate-700/30",
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/30 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-slate-600">
      <button
        onClick={onToggle}
        className={cn(
          "flex w-full items-center justify-between p-5 text-left font-semibold transition-all duration-300",
          colorClasses[color],
        )}
      >
        <span className="text-base">{title}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 transition-all duration-500",
            isExpanded ? "rotate-180 text-current" : "text-slate-500",
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-500",
          isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="border-t border-slate-700/50 p-5">{children}</div>
      </div>
    </div>
  )
}
