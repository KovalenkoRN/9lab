import TodoItem from './TodoItem'

const empty = { all: 'Задач пока нет', active: 'Активных задач нет', completed: 'Выполненных задач пока нет' }

export default function TodoList({ todos, filter, query, searchError, busy, totalCount }) {
  if (searchError) return <p role="alert">{searchError}</p>
  if (busy) return <div className="pending" aria-hidden="true" />
  if (!todos.length && query) return <section>По вашему запросу задачи не найдены</section>
  if (!todos.length) return (
    <section>
      <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
        <circle cx="34" cy="34" r="34" fill="#e1f4eb"/>
        <g stroke="#147459" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="16" width="28" height="36" rx="5" fill="white"/>
          <path d="M27 27h14M27 34h10M27 41h5"/>
          <circle cx="47" cy="45" r="11" fill="#147459"/>
          <path d="m42 45 3 3 6-7" stroke="white"/>
        </g>
      </svg>
      <h2>{empty[totalCount ? filter : 'all']}</h2>
      {filter === 'all' && <span>Введите первую задачу и нажмите Enter</span>}
    </section>
  )
  return <ul>{todos.map(todo => <TodoItem key={todo.id} todo={todo} query={query} />)}</ul>
}
