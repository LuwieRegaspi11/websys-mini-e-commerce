import { Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/login.tsx'
import Dashboard from './pages/dashboard.tsx'
import BookInformation from './pages/bookInformation.tsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard/:username" element={<Dashboard />} />
        <Route path="/book/:username/:id" element={<BookInformation />} />
      </Routes>
    </>
  )
}

export default App
