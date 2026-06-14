import { Sparkles, BookOpen, GitMerge, Shield } from 'lucide-react'
import type { CoCreationEvent, CoCreationOption, StoryDirection } from '@/types'

interface Props {
  event: CoCreationEvent
  onChoose: (opt: CoCreationOption, direction: StoryDirection) => void
}

const directionEmoji: Record<StoryDirection, string> = {
  '复仇': '⚔️',
  '姻缘': '💕',
  '神怪': '👻',
  '官场': '🏛️',
}

const directionColors: Record<StoryDirection, string> = {
  '复仇': 'from-red-500/20 to-orange-500/20 border-red-500/50',
  '姻缘': 'from-pink-500/20 to-rose-500/20 border-pink-500/50',
  '神怪': 'from-purple-500/20 to-indigo-500/20 border-purple-500/50',
  '官场': 'from-amber-500/20 to-yellow-500/20 border-amber-500/50',
}

export default function CoCreation({ event, onChoose }: Props) {
  return (
    <div className="fixed inset-0 bg-ink/60 z-50 flex items-center justify-center p-4 animate-unroll">
      <div className="scroll-panel max-w-xl w-full animate-unroll">
        <div className="flex items-start gap-3 mb-4">
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${directionColors[event.direction]} border-2 flex items-center justify-center text-3xl animate-shake`}>
            <span>{directionEmoji[event.direction]}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-xs text-gold font-semibold">观众共创 · {event.direction}方向</span>
            </div>
            <div className="font-song text-ink text-base leading-relaxed">{event.content}</div>
          </div>
        </div>

        <div className="divider-ancient text-sm font-brush flex items-center justify-center gap-2">
          <BookOpen className="w-4 h-4" />
          如何应对？
        </div>

        <div className="space-y-3">
          {event.options.map((opt, idx) => {
            const isAdapt = opt.id.includes('adapt')
            const isCompromise = opt.id.includes('compromise')
            const Icon = isAdapt ? Sparkles : isCompromise ? GitMerge : Shield
            const label = isAdapt ? '顺势改书' : isCompromise ? '折中圆场' : '坚持原本'
            const colorClass = isAdapt
              ? 'group-hover:border-gold group-hover:bg-gold/10'
              : isCompromise
              ? 'group-hover:border-tea group-hover:bg-tea/10'
              : 'group-hover:border-cinnabar group-hover:bg-cinnabar/10'

            return (
              <button
                key={opt.id}
                onClick={() => onChoose(opt, event.direction)}
                className={`w-full text-left p-4 rounded-xl bg-paper-dark/40 border-2 border-sandal/30 transition-all group ${colorClass}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isAdapt ? 'bg-gold/20 text-gold' : isCompromise ? 'bg-tea/20 text-tea' : 'bg-cinnabar/20 text-cinnabar'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        isAdapt ? 'bg-gold/20 text-gold' : isCompromise ? 'bg-tea/20 text-tea' : 'bg-cinnabar/20 text-cinnabar'
                      }`}>
                        {label}
                      </span>
                      <span className="text-xs text-ink-light font-brush">
                        {['甲', '乙', '丙'][idx]}
                      </span>
                    </div>
                    <div className="font-song text-sm text-ink group-hover:text-sandal font-medium leading-relaxed">
                      {opt.text}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      {opt.serialExpectEffect !== 0 && (
                        <span className={`px-2 py-0.5 rounded ${opt.serialExpectEffect > 0 ? 'bg-gold/10 text-gold' : 'bg-cinnabar/10 text-cinnabar'}`}>
                          连载期待 {opt.serialExpectEffect > 0 ? '+' : ''}{opt.serialExpectEffect}
                        </span>
                      )}
                      {opt.loyaltyEffect !== 0 && (
                        <span className={`px-2 py-0.5 rounded ${opt.loyaltyEffect > 0 ? 'bg-tea/10 text-tea' : 'bg-cinnabar/10 text-cinnabar'}`}>
                          客群忠诚 {opt.loyaltyEffect > 0 ? '+' : ''}{opt.loyaltyEffect}
                        </span>
                      )}
                      {opt.branchPoolEffect > 0 && (
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400">
                          分支池 +{opt.branchPoolEffect}
                        </span>
                      )}
                      {opt.satisfactionEffect !== 0 && (
                        <span className={`px-2 py-0.5 rounded ${opt.satisfactionEffect > 0 ? 'bg-green-500/10 text-green-400' : 'bg-cinnabar/10 text-cinnabar'}`}>
                          满意度 {opt.satisfactionEffect > 0 ? '+' : ''}{opt.satisfactionEffect}
                        </span>
                      )}
                      {opt.reputationEffect !== 0 && (
                        <span className={`px-2 py-0.5 rounded ${opt.reputationEffect > 0 ? 'bg-blue-500/10 text-blue-400' : 'bg-cinnabar/10 text-cinnabar'}`}>
                          声望 {opt.reputationEffect > 0 ? '+' : ''}{opt.reputationEffect}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-4 p-3 rounded-lg bg-paper-dark/30 border border-sandal/20">
          <div className="text-xs text-ink-light font-brush flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold" />
            <span>提示：高影响力顾客的共创请求会影响故事走向和客群粘性，慎重选择！</span>
          </div>
        </div>
      </div>
    </div>
  )
}
