import { useState } from 'react'
import { Link } from 'react-router-dom'
import './LoginPage.css'

export default function LoginPage() {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if ((mode === 'login' && email && password) || (mode === 'register' && name && email && password)) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <main className="login-page">
        <div className="login-success animate-fade-up">
          <span className="login-success__emoji">🎒</span>
          <h2>¡Bienvenid{mode === 'register' ? 'o' : 'o'} a PeruVentura!</h2>
          <p>Ya eres parte de la comunidad viajera más cool del Perú. ¿A dónde vas primero?</p>
          <Link to="/destinos" className="btn btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
            🗺️ Explorar destinos
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="login-page">
      <div className="login-page__bg">
        <div className="login-page__circle login-page__circle--1" />
        <div className="login-page__circle login-page__circle--2" />
      </div>

      <div className="login-container animate-fade-up">
        {/* Left panel */}
        <div className="login-left">
          <Link to="/" className="login-logo">
            <span>🏔️</span> Peru<strong>Ventura</strong>
          </Link>
          <div className="login-left__content">
            <h2>Únete a miles de<br />jóvenes viajeros</h2>
            <ul className="login-perks">
              <li><span>🔥</span> Acceso a 48 destinos increíbles</li>
              <li><span>⚡</span> Reserva en menos de 2 minutos</li>
              <li><span>🎒</span> Viaja en grupo o solo</li>
              <li><span>🇵🇪</span> 100% peruano, 100% auténtico</li>
            </ul>
          </div>
          <div className="login-left__deco">
            <div className="login-left__pin animate-float">📍 Machu Picchu</div>
            <div className="login-left__pin login-left__pin--2 animate-float" style={{ animationDelay: '0.5s' }}>✈️ Iquitos</div>
            <div className="login-left__pin login-left__pin--3 animate-float" style={{ animationDelay: '1s' }}>🚌 Mancora</div>
          </div>
        </div>

        {/* Right panel - Form */}
        <div className="login-right">
          {/* Tab toggle */}
          <div className="login-tabs">
            <button
              className={`login-tab ${mode === 'login' ? 'login-tab--active' : ''}`}
              onClick={() => setMode('login')}
            >Iniciar sesión</button>
            <button
              className={`login-tab ${mode === 'register' ? 'login-tab--active' : ''}`}
              onClick={() => setMode('register')}
            >Registrarse</button>
          </div>

          {/* Social auth */}
          <div className="social-auth">
            <p className="social-auth__label">Continúa con</p>
            <div className="social-auth__buttons">
              <button className="social-btn social-btn--google" onClick={() => setSubmitted(true)}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Gmail
              </button>
              <button className="social-btn social-btn--instagram" onClick={() => setSubmitted(true)}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                Instagram
              </button>
              <button className="social-btn social-btn--tiktok" onClick={() => setSubmitted(true)}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
                TikTok
              </button>
            </div>
          </div>

          <div className="login-divider"><span>o con tu email</span></div>

          {/* Form */}
          <form className="login-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-group">
                <label>¿Cómo te llamas? 👋</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder={mode === 'register' ? 'Mínimo 8 caracteres' : '••••••••'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            {mode === 'login' && (
              <a href="#" className="login-forgot">¿Olvidaste tu contraseña?</a>
            )}

            <button type="submit" className="btn btn-primary login-submit">
              {mode === 'login' ? '¡Entrar a explorar! 🗺️' : '¡Crear mi cuenta! 🎒'}
            </button>
          </form>

          <p className="login-switch">
            {mode === 'login' ? '¿Sin cuenta aún? ' : '¿Ya tienes cuenta? '}
            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Regístrate gratis' : 'Inicia sesión'}
            </button>
          </p>

          <p className="login-terms">
            Al continuar aceptas nuestros <a href="#">Términos</a> y <a href="#">Política de privacidad</a>.
          </p>
        </div>
      </div>
    </main>
  )
}
