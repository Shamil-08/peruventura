import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import DestinesPage from './pages/DestinesPage'
import LoginPage from './pages/LoginPage'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"           element={<HomePage />} />
        <Route path="/destinos"   element={<DestinesPage />} />
        <Route path="/login"      element={<LoginPage />} />
      </Routes>
      <Footer />
    </>
  )
}
