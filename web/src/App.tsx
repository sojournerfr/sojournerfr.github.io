import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [report, setReport] = useState<unknown>(null)
  const [error, setError] = useState<string | null>(null)

  async function callRover() {
    setError(null)
    try {
      const response = await fetch(`${API_URL}/sojourner`)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      setReport(await response.json())
    } catch {
      setReport(null)
      setError("Connexion à l'hôte impossible.")
    }
  }

  return (
    <>
      <h1>Sojourner 98</h1>
      <button onClick={callRover}>Contacter le rover</button>
      {error && <p>{error}</p>}
      {report !== null && <pre>{JSON.stringify(report, null, 2)}</pre>}
    </>
  )
}

export default App