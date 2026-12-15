import test from 'node:test'
import assert from 'node:assert/strict'
import { validateTodoTitle } from '../src/utils/todoValidation.js'
import { searchTodos } from '../src/api/todosApi.js'

test('Пустой ввод, пробелы и граница длины до trim', () => {
  for (const text of ['', '   ', 'x'.repeat(101), 'x'.repeat(100) + ' '])
    assert.ok(validateTodoTitle(text))
  assert.equal(validateTodoTitle('x'.repeat(100)), '')
})

test('Отмена до запуска и во время поиска', async () => {
  const controller = new AbortController()
  const pending = searchTodos('old', { signal: controller.signal })
  controller.abort()
  await assert.rejects(pending, { name: 'AbortError' })
  await assert.rejects(searchTodos('old', { signal: controller.signal }), { name: 'AbortError' })
})

test('Поиск без учёта регистра, повреждённые данные и ошибка доступа', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const storage = { getItem: () => JSON.stringify([{ text: 'ReactJS' }, { text: 'HTML' }]) }
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage })
  try {
    assert.deepEqual(await searchTodos(' REACT '), [{ text: 'ReactJS' }])
    storage.getItem = () => '{'
    assert.deepEqual(await searchTodos('x'), [])
    storage.getItem = () => { throw new Error() }
    await assert.rejects(searchTodos('x'), /Не удалось/)
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  }
})
