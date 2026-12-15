import { createContext, useContext, useEffect, useState } from 'react'

const TodoContext = createContext(null)
export const useTodos = () => useContext(TodoContext)

function loadTodos() {
  try {
    const saved = localStorage.getItem('todos')
    const data = saved ? JSON.parse(saved) : []
    return Array.isArray(data) ? data.filter(t => t && Number.isFinite(t.id)
      && typeof t.text === 'string' && typeof t.completed === 'boolean') : []
  } catch {
    return []
  }
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(loadTodos)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [todos])

  function addTodo(text) {
    const now = Date.now()
    setTodos(items => {
      const id = items.reduce((next, item) => Math.max(next, item.id + 1), now)
      return [...items, { id, text, completed: false }]
    })
  }
  const toggleTodo = id => setTodos(items => items.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t))
  const editTodo = (id, text) => setTodos(items => items.map(t =>
    t.id === id ? { ...t, text } : t))
  const deleteTodo = id => setTodos(items => items.filter(t => t.id !== id))
  const clearCompleted = () => setTodos(items => items.filter(t => !t.completed))

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted, storageError }}>
      {children}
    </TodoContext.Provider>
  )
}
