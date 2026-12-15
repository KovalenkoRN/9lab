import { useDebounce } from './hooks/useDebounce'
import { searchTodos } from './api/todosApi'
import { useState, useMemo, useEffect } from 'react'
import { useTodos } from './context/TodoContext'
import TodoFilters from './components/TodoFilters'
import TodoSearch from './components/TodoSearch'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

export default function App() {
  const { todos, clearCompleted, storageError } = useTodos()
  const [filter, setFilter] = useState('all')
  const active = todos.filter(t => !t.completed).length
  const completed = todos.length - active
  const [searchQuery, setSearchQuery] = useState('')
  const [instant, setInstant] = useState(false)
  const [history, setHistory] = useState([])
  const [result, setResult] = useState(null)
  const trimmedQuery = searchQuery.trim()
  // Повторный ввод того же слова после очистки создаёт новый запрос.
  const request = useMemo(() => ({ text: trimmedQuery, instant }), [trimmedQuery, instant])
  const debouncedQuery = useDebounce(request, 300)

  function changeQuery(value, immediate = false) {
    if (value.trim() !== trimmedQuery) setInstant(immediate)
    setSearchQuery(value)
  }

  const ready = request.instant || request === debouncedQuery
  useEffect(() => {
    if (!request.text || !ready) return
    const controller = new AbortController()
    const { signal } = controller
    searchTodos(request.text, { signal }).then(matches => {
      if (signal.aborted) return
      setResult({ request, matches })
      if (matches.length) setHistory(prev => [
        request.text, ...prev.filter(q => q.toLowerCase() !== request.text.toLowerCase())
      ].slice(0, 5))
    }).catch(err => {
      if (err.name !== 'AbortError' && !signal.aborted)
        setResult({ request, error: err.message || 'Не удалось выполнить поиск задач' })
    })
    return () => controller.abort()
  }, [request, ready])

  const current = result?.request === request ? result : null
  const busy = Boolean(trimmedQuery && !current && !instant)
  const base = useMemo(() => {
    if (!trimmedQuery) return todos
    const byId = new Map(todos.map(t => [t.id, t]))
    const items = current?.matches?.map(t => byId.get(t.id)).filter(Boolean) ?? todos
    return items.filter(t => t.text.toLowerCase().includes(trimmedQuery.toLowerCase()))
  }, [todos, current, trimmedQuery])
  const visible = base.filter(t => filter === 'all' || t.completed === (filter === 'completed'))

  return (
    <main>
      <header>
        <div><small>ЕЖЕДНЕВНИК</small><h1>Мои задачи</h1></div>
        <strong aria-live="polite">Осталось дел: {active}</strong>
      </header>
      <TodoForm onAdded={() => { setFilter('all'); changeQuery('') }} />
      {storageError && <p role="alert">Браузер не смог сохранить задачи. При перезагрузке изменения могут пропасть.</p>}
      <TodoSearch value={searchQuery} onChange={changeQuery} busy={busy}
        history={history} onClearHistory={() => setHistory([])}
        count={trimmedQuery && !busy && !current?.error ? visible.length : null} total={todos.length} />
      <TodoFilters filter={filter} onChange={setFilter} />
      <TodoList query={trimmedQuery} busy={busy} searchError={current?.error} totalCount={todos.length} todos={visible} filter={filter} />
      <footer>
        <span>Выполнено {completed} из {todos.length}</span>
        <button disabled={!completed} onClick={clearCompleted}>Очистить выполненные</button>
      </footer>
    </main>
  )
}
