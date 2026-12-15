const modes = { all: 'Все', active: 'Активные', completed: 'Выполненные' }

export default function TodoFilters({ filter, onChange }) {
  return (
    <nav aria-label="Фильтры задач">
      {Object.entries(modes).map(([key, title]) =>
        <button key={key} aria-pressed={key === filter} onClick={() => onChange(key)}>
          {title}
        </button>
      )}
    </nav>
  )
}
