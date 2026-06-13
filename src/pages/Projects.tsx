import { useNavigate } from 'react-router-dom'
import { Plus, Film, Trash2, Pencil, Clock } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from '../components/layout/Header'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { useEditorStore } from '../store/editorStore'
import { useGrammarStore } from '../store/grammarStore'

export function Projects() {
  const navigate = useNavigate()
  const { projects, deleteProject, updateProjectTitle } = useEditorStore()
  const { getById } = useGrammarStore()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editId, setEditId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  return (
    <div>
      <Header
        title="My Projects"
        subtitle={`${projects.length} project${projects.length !== 1 ? 's' : ''}`}
        actions={
          <button
            onClick={() => navigate('/create')}
            className="flex items-center gap-1 text-xs text-accent hover:text-accent-dim transition-colors font-medium"
          >
            <Plus size={14} /> New
          </button>
        }
      />

      <div className="px-4 pt-4 pb-4">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-20 gap-4 text-slate-600">
            <Film size={48} strokeWidth={1.25} className="opacity-40" />
            <div className="text-center">
              <p className="font-medium text-slate-400">No projects yet</p>
              <p className="text-sm text-slate-600 mt-1">Create your first JLPT N1 video</p>
            </div>
            <Button variant="primary" icon={<Plus size={16} />} onClick={() => navigate('/create')}>
              Create First Video
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {projects.map((project) => {
                const grammar = getById(project.grammarId)
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                    className="bg-surface-1 border border-surface-2/50 rounded-2xl p-3 flex items-center gap-3"
                  >
                    {/* Thumbnail */}
                    <div
                      className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/30 to-surface-2 flex items-center justify-center shrink-0 cursor-pointer"
                      onClick={() => navigate(`/editor/${project.id}`)}
                    >
                      <Film size={20} className="text-accent/60" />
                    </div>

                    {/* Info */}
                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => navigate(`/editor/${project.id}`)}
                    >
                      <p className="text-sm font-semibold text-slate-200 truncate">{project.title}</p>
                      {grammar && (
                        <p className="text-xs font-jp text-accent/80 truncate">{grammar.pattern}</p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-600 flex items-center gap-1">
                          <Clock size={10} />
                          {new Date(project.updatedAt).toLocaleDateString()}
                        </span>
                        <span className="text-[10px] bg-surface-2/60 text-slate-500 px-1.5 py-0.5 rounded-md">
                          {project.mode}
                        </span>
                        <span className="text-[10px] bg-surface-2/60 text-slate-500 px-1.5 py-0.5 rounded-md">
                          {project.scenes.length}sc
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => { setEditId(project.id); setEditTitle(project.title) }}
                        className="w-8 h-8 flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-300 hover:bg-surface-2 transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteId(project.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-xl text-slate-600 hover:text-red-400 hover:bg-red-900/20 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Delete confirm */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Project" size="sm">
        <div className="p-5 space-y-4">
          <p className="text-sm text-slate-400">
            Are you sure? This cannot be undone.
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" fullWidth onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="danger"
              fullWidth
              onClick={() => { if (deleteId) { deleteProject(deleteId); setDeleteId(null) } }}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* Rename */}
      <Modal open={!!editId} onClose={() => setEditId(null)} title="Rename Project" size="sm">
        <div className="p-5 space-y-4">
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && editId) {
                updateProjectTitle(editId, editTitle)
                setEditId(null)
              }
            }}
            className="w-full bg-surface border border-surface-2/50 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-accent/50"
            autoFocus
          />
          <div className="flex gap-2">
            <Button variant="ghost" fullWidth onClick={() => setEditId(null)}>Cancel</Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => { if (editId) { updateProjectTitle(editId, editTitle); setEditId(null) } }}
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
