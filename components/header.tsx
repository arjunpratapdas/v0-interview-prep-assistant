import { Mic, Sparkles } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/80 shadow-xl shadow-slate-900/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse rounded-lg bg-blue-500/30 blur-lg" />
              <div className="relative rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 shadow-lg shadow-blue-500/50">
                <Mic className="h-6 w-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
                Interview Prep Assistant
              </h1>
              <p className="text-sm text-slate-400">Practice with AI-powered feedback</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 shadow-lg shadow-blue-500/10 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 animate-pulse" />
            Powered by AI
          </div>
        </div>
      </div>
    </header>
  )
}
