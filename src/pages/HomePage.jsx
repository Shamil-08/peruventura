import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import TripCard from '../components/TripCard'
import { trips } from '../assets/tripsData'
import './HomePage.css'

const HERO_DESTINATIONS = ['Machu Picchu', 'La Selva', 'Mancora', 'El Titicaca', 'el Colca']

const stats = [
  { value: '48', label: 'Destinos', emoji: '📍' },
  { value: '12K+', label: 'Jóvenes viajaron', emoji: '🧑‍🤝‍🧑' },
  { value: '4.9★', label: 'Valoración', emoji: '⭐' },
  { value: '100%', label: 'Peruano', emoji: '🇵🇪' },
]

const howItWorks = [
  { step: '01', title: 'Elige tu destino', desc: 'Navega por nuestra cartera de viajes y filtra por presupuesto, transporte o región.', emoji: '🗺️' },
  { step: '02', title: 'Reserva fácil', desc: 'Regístrate con tu cuenta Google, Instagram o TikTok y reserva en menos de 2 minutos.', emoji: '⚡' },
  { step: '03', title: '¡A viajar!', desc: 'Recibe tu itinerario, empaca ligero y vive la experiencia que siempre soñaste.', emoji: '🎒' },
]

const testimonials = [
  { name: 'Valentina R.', city: 'Lima', age: 22, text: 'Fui a Machu Picchu con PeruVentura y fue la mejor decisión de mi vida. Todo estaba perfectamente organizado y el precio es imbatible.', avatar: '👩🏽', rating: 5 },
  { name: 'Sebastián M.', city: 'Trujillo', age: 24, text: 'Conocí Huacachina en un fin de semana y volví con fotos increíbles y nuevos amigos. La onda del grupo es buenísima.', avatar: '👨🏻', rating: 5 },
  { name: 'Camila T.', city: 'Arequipa', age: 20, text: 'Me daba miedo viajar sola, pero PeruVentura me hizo sentir segura en todo momento. Ya reservé mi tercer viaje.', avatar: '👩🏼', rating: 5 },
  { name: 'Diego P.', city: 'Cusco', age: 23, text: 'El viaje a la Amazonía fue de otro nivel. Ver guacamayos al amanecer y darte un chapuzón en el río... no tiene precio.', avatar: '👨🏽', rating: 5 },
]

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0)
  const [fading, setFading] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  // Rotate hero destination words
  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setHeroIdx(i => (i + 1) % HERO_DESTINATIONS.length)
        setFading(false)
      }, 300)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  // Auto-advance testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(i => (i + 1) % testimonials.length), 4000)
    return () => clearInterval(t)
  }, [])

  const popular = trips.filter(t => t.popular)

  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__circle hero__circle--1" />
          <div className="hero__circle hero__circle--2" />
          <div className="hero__noise" />
        </div>

        <div className="hero__content container">
          <div className="hero__text">
            <span className="hero__eyebrow animate-fade-up">🇵🇪 Viajes para jóvenes peruanos</span>
            <h1 className="hero__title animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Explora
              <span className={`hero__rotating-word ${fading ? 'hero__rotating-word--fade' : ''}`}>
                {HERO_DESTINATIONS[heroIdx]}
              </span>
              <br />sin excusas.
            </h1>
            <p className="hero__subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Viajes en bus y avión por todo el Perú. Precios que sí puedes pagar,
              experiencias que nunca vas a olvidar.
            </p>
            <div className="hero__ctas animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/destinos" className="btn btn-primary hero__cta-main">
                🗺️ Ver destinos
              </Link>
              <a href="#como-funciona" className="btn btn-outline">
                ¿Cómo funciona?
              </a>
            </div>
          </div>

          <div className="hero__visual animate-float">
            <div className="hero__map-card">
              <div className="hero__map-pins">
                {['Cusco', 'Lima', 'Iquitos', 'Puno', 'Arequipa', 'Piura'].map((city, i) => (
                  <div key={city} className="hero__pin" style={{ animationDelay: `${i * 0.2}s` }}>
                    <span className="hero__pin-dot" />
                    <span className="hero__pin-label">{city}</span>
                  </div>
                ))}
              </div>
              <div className="hero__map-badge animate-fade-in" style={{ animationDelay: '0.8s' }}>
                🔥 48 destinos disponibles
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="hero__stats container">
          {stats.map(s => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-emoji">{s.emoji}</span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── POPULAR TRIPS ── */}
      <section className="section popular">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-red">🔥 Lo más pedido</span>
              <h2 className="section-title">Viajes que todos quieren hacer</h2>
            </div>
            <Link to="/destinos" className="btn btn-outline">Ver todos →</Link>
          </div>

          <div className="trips-grid">
            {popular.map((trip, i) => (
              <div key={trip.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <TripCard trip={trip} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section how-it-works" id="como-funciona">
        <div className="container">
          <div className="how-it-works__header">
            <span className="tag tag-teal">⚡ Super fácil</span>
            <h2 className="section-title">Reserva en 3 pasos</h2>
            <p className="section-subtitle">Sin complicaciones, sin vueltas. Tu próxima aventura está a 3 clics de distancia.</p>
          </div>

          <div className="how-it-works__steps">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="step-card animate-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="step-card__number">{step.step}</div>
                <div className="step-card__emoji">{step.emoji}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRANSPORT BANNER ── */}
      <section className="transport-banner">
        <div className="container transport-banner__inner">
          <div className="transport-option transport-option--bus">
            <div className="transport-option__icon">🚌</div>
            <div>
              <h3>Viajes en Bus</h3>
              <p>Económico, cómodo y la mejor forma de ver los paisajes. Desde S/ 89.</p>
            </div>
            <Link to="/destinos" className="btn btn-white">Explorar</Link>
          </div>
          <div className="transport-divider">
            <span>o</span>
          </div>
          <div className="transport-option transport-option--avion">
            <div className="transport-option__icon">✈️</div>
            <div>
              <h3>Viajes en Avión</h3>
              <p>Llega más rápido a los destinos más remotos. Desde S/ 199.</p>
            </div>
            <Link to="/destinos" className="btn btn-white">Explorar</Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section testimonios" id="testimonios">
        <div className="container">
          <div className="testimonios__header">
            <span className="tag tag-yellow">💬 Historias reales</span>
            <h2 className="section-title">Lo que dicen los que ya viajaron</h2>
          </div>

          <div className="testimonios__grid">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`testimonial-card animate-fade-up ${i === activeTestimonial ? 'testimonial-card--active' : ''}`}
                style={{ animationDelay: `${i * 0.1}s` }}
                onClick={() => setActiveTestimonial(i)}
              >
                <div className="testimonial-card__stars">{'⭐'.repeat(t.rating)}</div>
                <p>"{t.text}"</p>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar">{t.avatar}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.city} · {t.age} años</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="cta-final">
        <div className="cta-final__bg" />
        <div className="container cta-final__inner">
          <h2>¿Listo para tu primera aventura?</h2>
          <p>Únete a miles de jóvenes que ya están descubriendo el Perú real.</p>
          <div className="cta-final__btns">
            <Link to="/login" className="btn btn-white" style={{ color: 'var(--red)' }}>Crear cuenta gratis</Link>
            <Link to="/destinos" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff' }}>Ver destinos</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
