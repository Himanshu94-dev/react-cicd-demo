import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>React CI/CD Demo</h1>
      <p>A basic React app for testing a CI/CD pipeline.</p>

      <section>
        <h2>Hello from Auto Deployment! 🚀</h2>
        <p>This is my new version deployed automatically using GitHub Actions.</p>
        <p><strong>Version: v2 - December 2026</strong></p>
      </section>

      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Count is {count}
      </button>
    </main>
  )
}

export default App
