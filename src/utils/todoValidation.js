export const MAX_TODO_LENGTH = 100

export function validateTodoTitle(rawValue) {
  if (!rawValue.trim()) return 'Название задачи не может быть пустым'
  if (rawValue.length > MAX_TODO_LENGTH)
    return `Максимальная длина — ${MAX_TODO_LENGTH} символов (сейчас ${rawValue.length})`
  return ''
}
