import './App.css'
import { Outlet } from 'react-router'
import { useState } from 'react'

function App() {
  const [url, setUrl] = useState(0);
  const [note, setNote] = useState(0);

  return (
    <main id="container">
      <Outlet/>
    </main>
  )
}

export default App
