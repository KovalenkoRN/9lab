import { createRoot } from 'react-dom/client'
import App from './App'
import { TodoProvider } from './context/TodoContext'
import './index.css'
import './App.css'

createRoot(document.getElementById('root')).render(
  <TodoProvider><App /></TodoProvider>
)
