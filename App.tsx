import { Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/login.tsx'
import Dashboard from './pages/dashboard.tsx'
import BookInformation from './pages/bookInformation.tsx'
import AddBook from './pages/addBook.tsx'
import PurchasedBooks from './pages/purchasedBooks.tsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard/:username/:password" element={<Dashboard />} />
        <Route path="/addBook" element={<AddBook />} />
        <Route path="/purchased/:username/:password" element={<PurchasedBooks />} />
        <Route path="/book/:username/:id" element={<BookInformation />} />
      </Routes>
    </>
  )
}

export default App
