import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">🏔️</span>
          <span className="navbar__logo-text">Peru<strong>Ventura</strong></span>
        </Link>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Inicio</Link></li>
          <li><Link to="/destinos" className={location.pathname === '/destinos' ? 'active' : ''}>Destinos</Link></li>
          <li><a href="#como-funciona">¿Cómo funciona?</a></li>
          <li><a href="#testimonios">Historias</a></li>
        </ul>

        <div className="navbar__actions">
          <Link to="/login" className="btn btn-outline navbar__login">Iniciar sesión</Link>
          <Link to="/login" className="btn btn-primary">¡Viaja ya!</Link>
        </div>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu">
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/destinos">Destinos</Link></li>
            <li><a href="#como-funciona" onClick={() => setMenuOpen(false)}>¿Cómo funciona?</a></li>
            <li><a href="#testimonios" onClick={() => setMenuOpen(false)}>Historias</a></li>
            <li><Link to="/login" className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>¡Viaja ya!</Link></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
