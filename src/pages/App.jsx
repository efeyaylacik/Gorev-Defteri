import { useEffect, useMemo, useState } from 'react'
import { CheckCheck, ClipboardList, Leaf, Sparkles } from 'lucide-react'
import TaskForm from '../components/TaskForm.jsx'
import TaskItem from '../components/TaskItem.jsx'
import { TASK_STORAGE_KEY } from '../interfaces/task.js'

const filters = [
  { id: 'all', label: 'Tümü' },
  { id: 'active', label: 'Devam eden' },
  { id: 'done', label: 'Tamamlanan' },
]

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(TASK_STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const completed = tasks.filter((task) => task.done).length
  const remaining = tasks.length - completed
  const visibleTasks = useMemo(() => tasks.filter((task) => (
    filter === 'active' ? !task.done : filter === 'done' ? task.done : true
  )), [tasks, filter])

  function addTask(title) {
    setTasks((current) => [{ id: crypto.randomUUID(), title, done: false, createdAt: Date.now() }, ...current])
  }
  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task))
  }
  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }
  function renameTask(id, title) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, title } : task))
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Görev Defteri ana sayfa">
          <span className="brand-mark"><ClipboardList size={20} /></span>
          <span>görev<span className="brand-light">defteri</span></span>
        </a>
        <span className="local-badge"><span /> Kişisel çalışma alanın</span>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><Sparkles size={14} /> BUGÜNÜN PLANI</div>
        <h1>Azar azar,<br /><em>adım adım.</em></h1>
        <p className="hero-copy">Aklındaki işleri sıraya koy. Bir tanesini bitir, gerisi gelir.</p>
        <div className="progress-card">
          <div className="progress-copy">
            <div className="progress-label"><span>GÜNLÜK İLERLEME</span><strong>{tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%</strong></div>
            <div className="progress-track"><span style={{ width: `${tasks.length ? (completed / tasks.length) * 100 : 0}%` }} /></div>
            <p>{remaining === 0 && tasks.length > 0 ? 'Harika iş çıkardın, hepsi tamam!' : `${remaining} küçük adım seni bekliyor.`}</p>
          </div>
          <div className="progress-icon"><Leaf size={23} /></div>
        </div>
      </section>

      <section className="task-panel" aria-label="Görev listesi">
        <div className="panel-heading">
          <div><span className="section-kicker">YAPILACAKLAR</span><h2>Görevlerin <span>{tasks.length}</span></h2></div>
          <div className="done-count"><CheckCheck size={15} /> {completed} bitti</div>
        </div>
        <TaskForm onAdd={addTask} />
        <div className="list-toolbar">
          <div className="filters" role="tablist" aria-label="Görev filtresi">
            {filters.map((item) => <button key={item.id} className={filter === item.id ? 'filter active' : 'filter'} onClick={() => setFilter(item.id)} role="tab" aria-selected={filter === item.id}>{item.label}</button>)}
          </div>
          <span className="remaining-label">{remaining} KALDI</span>
        </div>
        {visibleTasks.length ? (
          <ul className="task-list">
            {visibleTasks.map((task) => <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} onRename={renameTask} />)}
          </ul>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><ClipboardList size={23} /></div>
            <strong>{tasks.length === 0 ? 'Burada güzel şeyler başlayacak.' : 'Bu listede görev yok.'}</strong>
            <span>{tasks.length === 0 ? 'Yukarıya ilk görevini ekleyerek başla.' : 'Başka bir filtre seçebilir ya da yeni görev ekleyebilirsin.'}</span>
          </div>
        )}
        {tasks.some((task) => task.done) && <button className="clear-done" onClick={() => setTasks((current) => current.filter((task) => !task.done))}>Tamamlananları temizle</button>}
      </section>

      <footer className="footer"><span>Her büyük iş, küçük bir adımla başlar.</span><span>GÖREV DEFTERİ <i>·</i> 2026</span></footer>
    </main>
  )
}
