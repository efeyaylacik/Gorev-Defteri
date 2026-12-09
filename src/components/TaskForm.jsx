import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')

  function submit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    onAdd(cleanTitle)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="new-task">Yeni görev</label>
      <input
        id="new-task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Aklındaki işi buraya yaz..."
        maxLength={120}
      />
      <button className="add-button" type="submit" aria-label="Görev ekle">
        <Plus size={18} strokeWidth={2.5} /> <span>Ekle</span>
      </button>
    </form>
  )
}
