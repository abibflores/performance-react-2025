import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <header className="App-header">
        <h1>Performance React 2025</h1>
        <p>Un proyecto básico de React</p>
        
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            Contador: {count}
          </button>
        </div>
        
        <p className="read-the-docs">
          Haz clic en el botón para incrementar el contador
        </p>
      </header>
    </div>
  )
}

export default App
