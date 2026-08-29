import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">
        <h1>🧮 Counter App</h1>

        <h2>{count}</h2>

        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>
            + Increase
          </button>

          <button onClick={() => setCount(count - 1)}>
            - Decrease
          </button>

          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;