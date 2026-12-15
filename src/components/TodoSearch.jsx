import { useRef } from 'react'

export default function TodoSearch({ value, onChange, busy, history, onClearHistory, count, total }) {
  const input = useRef(null)
  function select(text) {
    onChange(text, true)
    input.current.focus()
  }
  return (
    <div role="search">
      <div className="row">
        <div className="search-field">
          <input type="search" ref={input} aria-label="Поиск по задачам" placeholder="Поиск по задачам"
            value={value} onChange={e => onChange(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Escape') { e.preventDefault(); select('') }
            }} />
          <span aria-live="polite">{busy && 'Поиск...'}</span>
        </div>
        {value !== '' && <button onClick={() => select('')}>Очистить</button>}
      </div>
      {history.length > 0 && <div className="history" role="group" aria-label="История поиска">
        {history.map(q => <button key={q} title={q} onClick={() => select(q)}>{q}</button>)}
        <button onClick={onClearHistory}>Очистить историю</button>
      </div>}
      <div role="status">{count !== null && `Найдено: ${count} из ${total}`}</div>
    </div>
  )
}
