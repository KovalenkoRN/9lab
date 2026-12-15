import { validateTodoTitle } from '../utils/todoValidation'

function highlight(text, query) {
  const pos = text.toLowerCase().indexOf(query.toLowerCase())
  if (!query || pos < 0) return text
  const end = pos + query.length
  return <>{text.slice(0, pos)}<mark>{text.slice(pos, end)}</mark>{text.slice(end)}</>
}
import { useState } from 'react'
import { useTodos } from '../context/TodoContext'

export default function TodoItem({ todo, query }) {
  const { toggleTodo, editTodo, deleteTodo } = useTodos()
  const [draft, setDraft] = useState(null)

  const error = draft === null ? '' : validateTodoTitle(draft)
  const errorId = 'edit-' + todo.id
  function save() {
    if (error) return
    if (draft.trim()) editTodo(todo.id, draft.trim())
    setDraft(null)
  }

  return (
    <li>
      <input type="checkbox" checked={todo.completed} aria-label={todo.text}
        onChange={() => toggleTodo(todo.id)} />
      {draft === null ? (
        <>
          <span onDoubleClick={() => setDraft(todo.text)}>{highlight(todo.text, query)}</span>
          <button title="Редактировать" aria-label="Редактировать" onClick={() => setDraft(todo.text)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>
            </svg>
          </button>
        </>
      ) : (
        <div className="editor"><input aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} autoFocus aria-label="Текст задачи" value={draft} onBlur={save}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') setDraft(null)
          }} />
        {error && <p role="alert" id={errorId}>{error}</p>}</div>
      )}
      <button className="delete" onClick={() => deleteTodo(todo.id)}>Удалить</button>
    </li>
  )
}
