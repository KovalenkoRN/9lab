import { useRef, useState } from 'react'
import { useTodos } from '../context/TodoContext'
import { MAX_TODO_LENGTH, validateTodoTitle } from '../utils/todoValidation'

export default function TodoForm({ onAdded }) {
  const { addTodo } = useTodos()
  const input = useRef(null)
  const [text, setText] = useState('')
  const [touched, setTouched] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const error = validateTodoTitle(text)
  const isTooLong = text.length > MAX_TODO_LENGTH
  const showError = Boolean(error) && (touched || hasSubmitted || isTooLong)
  const color = isTooLong ? 'is-over' : text.length >= MAX_TODO_LENGTH - 15 ? 'is-near' : ''

  function submit(e) {
    e.preventDefault()
    if (error) {
      setHasSubmitted(true)
      input.current.focus()
      return
    }
    addTodo(text.trim())
    setText('')
    setTouched(false)
    setHasSubmitted(false)
    onAdded()
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="row">
        <input ref={input} value={text} placeholder="Что нужно сделать?" aria-label="Текст новой задачи"
          aria-invalid={showError} aria-describedby={showError ? 'todo-form-error todo-form-counter' : 'todo-form-counter'}
          onChange={e => setText(e.target.value)} onBlur={() => setTouched(true)} />
        <button disabled={isTooLong}>＋ Добавить</button>
      </div>
      <div className="todo-form-meta">
        {showError && <p id="todo-form-error" role="alert">{error}</p>}
        <span id="todo-form-counter" className={color}>{text.length} / {MAX_TODO_LENGTH}</span>
      </div>
    </form>
  )
}
