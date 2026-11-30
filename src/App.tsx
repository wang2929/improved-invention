import './App.css'
import { Outlet } from 'react-router'

function App() {

  return (
    <main id="container">
      <Outlet/>
    </main>
  )
}

export default App
