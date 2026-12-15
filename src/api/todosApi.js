function readStoredTodos() {
  const raw = localStorage.getItem('todos')
  try {
    const data = JSON.parse(raw || '[]')
    return Array.isArray(data) ? data.filter(t => typeof t?.text === 'string') : []
  } catch {
    return []
  }
}

export function searchTodos(query, { signal } = {}) {
  const normalized = query.trim().toLowerCase()
  return new Promise((resolve, reject) => {
    const cancelled = () => new DOMException('Поиск отменён', 'AbortError')
    if (signal?.aborted) return reject(cancelled())
    console.info(`[API] searchTodos("${normalized}")`)
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      try {
        resolve(readStoredTodos().filter(t => t.text.toLowerCase().includes(normalized)))
      } catch {
        reject(new Error('Не удалось прочитать задачи. Проверьте доступ к хранилищу браузера.'))
      }
    }, 250)
    function abort() {
      clearTimeout(timer)
      reject(cancelled())
    }
    signal?.addEventListener('abort', abort, { once: true })
  })
}
