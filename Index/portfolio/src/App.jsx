import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)
  const reset = () => setCount(0)

  return (
    <div className="app">
      <div className="card">
        <h1>Counter App</h1>

        <div className={`display ${count < 0 ? 'negative' : count > 0 ? 'positive' : ''}`}>
          {count}
        </div>

        <div className="controls">
          <button className="btn btn-decrement" onClick={decrement} disabled={count <= -1000000000}>
            −
          </button>
          <button className="btn btn-increment" onClick={increment} disabled={count >= 1000000000}>
            +
          </button>
        </div>

        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
