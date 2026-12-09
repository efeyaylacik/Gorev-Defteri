import { useState } from 'react'
import { Check, Pencil, Trash2, X } from 'lucide-react'

export default function TaskItem({ task, onToggle, onDelete, onRename }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)

  function save(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (cleanTitle) onRename(task.id, cleanTitle)
    setEditing(false)
  }

  return (
    <li className={`task-item ${task.done ? 'is-done' : ''}`}>
      <button className="check-button" onClick={() => onToggle(task.id)} aria-label={task.done ? 'Tamamlandı işaretini kaldır' : 'Tamamlandı işaretle'}>
        {task.done && <Check size={15} strokeWidth={3} />}
      </button>
      {editing ? (
        <form className="edit-form" onSubmit={save}>
          <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} aria-label="Görev adını düzenle" />
          <button className="icon-button" aria-label="Kaydet"><Check size={17} /></button>
          <button type="button" className="icon-button" onClick={() => { setTitle(task.title); setEditing(false) }} aria-label="Vazgeç"><X size={17} /></button>
        </form>
      ) : (
        <>
          <span className="task-title">{task.title}</span>
          <div className="task-actions">
            <button className="icon-button" onClick={() => setEditing(true)} aria-label="Görevi düzenle"><Pencil size={16} /></button>
            <button className="icon-button delete-button" onClick={() => onDelete(task.id)} aria-label="Görevi sil"><Trash2 size={16} /></button>
          </div>
        </>
      )}
    </li>
  )
}
