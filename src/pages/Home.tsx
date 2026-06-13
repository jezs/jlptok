import { useNavigate } from 'react-router-dom'
import { Plus, BookOpen, Film, TrendingUp, Zap, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useEditorStore } from '../store/editorStore'
import { useGrammarStore } from '../store/grammarStore'

export function Home() {
  const navigate = useNavigate()
  const { projects } = useEditorStore()
  const { patterns } = useGrammarStore()

  const recent = projects.slice(0, 3)

  return (
    <div className="min-h-screen">
      <Header title="JLPTok" subtitle="N1 Video Creator" />

      <div className="px-4 pt-5 pb-4 space-y-6">
        {/* Hero CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/90 via-accent to-accent-dim p-5 shadow-xl shadow-accent-glow">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/5 rounded-full" />
            <div className="absolute -right-2 bottom-0 w-24 h-24 bg-white/5 rounded-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-white/80" />
                <span className="text-xs text-white/80 font-medium">Quick Create</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">Create your first N1 video</h2>
              <p className="text-sm text-white/75 mb-4 leading-relaxed">
                Turn any JLPT N1 grammar pattern into a short study video in seconds.
              </p>
              <Button
                variant="primary"
                size="lg"
                icon={<Plus size={18} />}
                onClick={() => navigate('/create')}
                className="bg-white text-accent hover:bg-white/90 shadow-none"
              >
                New Video
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Patterns', value: patterns.length, icon: BookOpen, color: 'text-blue-400' },
            { label: 'Projects', value: projects.length, icon: Film, color: 'text-purple-400' },
            { label: 'Videos', value: projects.filter((p) => p.thumbnailDataUrl).length, icon: TrendingUp, color: 'text-green-400' },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label} className="p-3 text-center">
              <Icon size={20} className={`${color} mx-auto mb-1`} />
              <p className="text-xl font-bold text-slate-100">{value}</p>
              <p className="text-[10px] text-slate-500">{label}</p>
            </Card>
          ))}
        </div>

        {/* Recent Projects */}
        {recent.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-300">Recent Projects</h3>
              <button onClick={() => navigate('/projects')} className="text-xs text-accent hover:underline">
                See all
              </button>
            </div>
            <div className="space-y-2">
              {recent.map((project) => (
                <Card
                  key={project.id}
                  interactive
                  className="p-3 flex items-center gap-3"
                  onClick={() => navigate(`/editor/${project.id}`)}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-accent-dim/20 flex items-center justify-center shrink-0">
                    <Film size={18} className="text-accent/70" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{project.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {project.mode === 'basic' ? '⚡ Basic' : '🎛 Advanced'} ·{' '}
                      {project.scenes.length} scenes ·{' '}
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-slate-600 text-xs">›</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Mode cards */}
        <div>
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Create Mode</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/create?mode=basic')}
              className="p-4 rounded-2xl bg-surface-1 border border-surface-2/50 text-left hover:border-accent/40 hover:bg-accent/5 active:scale-95 transition-all"
            >
              <Zap size={24} className="text-yellow-400 mb-2" />
              <p className="text-sm font-semibold text-slate-200">Basic</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Pick a grammar + template. Ready in 30 seconds.
              </p>
            </button>
            <button
              onClick={() => navigate('/create?mode=advanced')}
              className="p-4 rounded-2xl bg-surface-1 border border-surface-2/50 text-left hover:border-accent/40 hover:bg-accent/5 active:scale-95 transition-all"
            >
              <Sparkles size={24} className="text-purple-400 mb-2" />
              <p className="text-sm font-semibold text-slate-200">Advanced</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Full timeline, layers, and custom animations.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
