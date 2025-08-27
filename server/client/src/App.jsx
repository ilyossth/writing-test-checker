import { useEffect, useState } from "react"
import "./App.css"

function App() {
  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    fetch("/api") // proxy orqali backendga murojaat
      .then((res) => res.text()) // server "Server ishlayapti 🚀" yuboradi
      .then((data) => setMessage(data))
      .catch((err) => setMessage("Xatolik: " + err.message))
  }, [])

  return (
    <div className="App">
      <h1>Frontend + Backend ulanish testi</h1>
      <p>{message}</p>
    </div>
  )
}

export default App
