import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>LISTA DE TAREAS DE VANDEN</h1>

      <div>
        <input type="text" placeholder="Ingrese una tarea" />
        <button>ADD</button>
      </div>

      <ul>
        <li>
          <label>
            <input type="checkbox" />
            <span>TASK N</span>
          </label>
          <button>🗑️</button>
        </li>

         <li>
          <label>
            <input type="checkbox" />
            <span>TASK N-1</span>
          </label>
          <button>🗑️</button>
        </li>

         <li>
          <label>
            <input type="checkbox" />
            <span><s>COMPLETED TASK N-2</s></span>
          </label>
          <button>🗑️</button>
        </li>

         <li>
          <label>
            <input type="checkbox" />
            <span>TASK K</span>
          </label>
          <button>🗑️</button>
        </li>

         <li>
          <label>
            <input type="checkbox" />
            <span>TASK 2</span>
          </label>
          <button>🗑️</button>
        </li>

         <li>
          <label>
            <input type="checkbox" />
            <span><s>COMPLETED TASK 1</s></span>
          </label>
          <button>🗑️</button>
        </li>
      </ul>
    </>
  )
}

export default App
