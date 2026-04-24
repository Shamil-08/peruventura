import { useState, useMemo } from 'react'
import TripCard from '../components/TripCard'
import { trips, regions, transportTypes } from '../assets/tripsData'
import './DestinesPage.css'

const budgets = [
  { label: 'Todos', min: 0, max: Infinity },
  { label: 'Menos de S/200', min: 0, max: 200 },
  { label: 'S/200 – S/399', min: 200, max: 399 },
  { label: 'S/400+', min: 400, max: Infinity },
]

export default function DestinesPage() {
  const [region, setRegion] = useState('Todos')
  const [transport, setTransport] = useState('Todos')
  const [budgetIdx, setBudgetIdx] = useState(0)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('popular')

  const filtered = useMemo(() => {
    const budget = budgets[budgetIdx]
    let result = trips.filter(t => {
      if (region !== 'Todos' && t.region !== region) return false
      if (transport !== 'Todos' && t.type !== transport) return false
      if (t.price < budget.min || t.price > budget.max) return false
      if (search && !t.name.toLowerCase().includes(search.toLowerCase()) &&
          !t.region.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })

    if (sortBy === 'popular') result = [...result].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
    else if (sortBy === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)

    return result
  }, [region, transport, budgetIdx, search, sortBy])

  return (
    <main className="destinos-page">
      {/* Header */}
      <div className="destinos-hero">
        <div className="destinos-hero__bg" />
        <div className="container destinos-hero__content">
          <span className="tag tag-red" style={{ background: 'rgba(255,255,255,.15)', color: '#fff' }}>
            🗺️ Todos los destinos
          </span>
          <h1>Elige tu próxima<br />aventura peruana</h1>
          <p>48 destinos en bus y avión. Filtra por región, presupuesto o forma de llegar.</p>
        </div>
      </div>

      <div className="container destinos-layout">
        {/* Filters Sidebar */}
        <aside className="destinos-filters">
          <div className="filters-group">
            <h4>🔍 Buscar</h4>
            <input
              type="text"
              placeholder="Destino, ciudad..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filters-group">
            <h4>📍 Región</h4>
            <div className="filter-pills">
              {regions.map(r => (
                <button
                  key={r}
                  className={`filter-pill ${region === r ? 'filter-pill--active' : ''}`}
                  onClick={() => setRegion(r)}
                >{r}</button>
              ))}
            </div>
          </div>

          <div className="filters-group">
            <h4>🚌 Transporte</h4>
            <div className="filter-pills">
              {transportTypes.map(t => (
                <button
                  key={t}
                  className={`filter-pill ${transport === t ? 'filter-pill--active' : ''}`}
                  onClick={() => setTransport(t)}
                >
                  {t === 'Todos' ? 'Todos' : t === 'bus' ? '🚌 Bus' : '✈️ Avión'}
                </button>
              ))}
            </div>
          </div>

          <div className="filters-group">
            <h4>💰 Presupuesto</h4>
            <div className="filter-pills">
              {budgets.map((b, i) => (
                <button
                  key={b.label}
                  className={`filter-pill ${budgetIdx === i ? 'filter-pill--active' : ''}`}
                  onClick={() => setBudgetIdx(i)}
                >{b.label}</button>
              ))}
            </div>
          </div>

          <button
            className="btn btn-outline filters-reset"
            onClick={() => { setRegion('Todos'); setTransport('Todos'); setBudgetIdx(0); setSearch('') }}
          >
            Limpiar filtros
          </button>
        </aside>

        {/* Results */}
        <div className="destinos-results">
          <div className="destinos-results__header">
            <p>
              <strong>{filtered.length}</strong> {filtered.length === 1 ? 'destino encontrado' : 'destinos encontrados'}
            </p>
            <select
              className="filter-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="popular">Más populares</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="rating">Mejor valorados</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="destinos-empty">
              <span>😕</span>
              <p>No encontramos destinos con esos filtros.</p>
              <button className="btn btn-primary" onClick={() => { setRegion('Todos'); setTransport('Todos'); setBudgetIdx(0); setSearch('') }}>
                Ver todos
              </button>
            </div>
          ) : (
            <div className="trips-grid">
              {filtered.map((trip, i) => (
                <div key={trip.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                  <TripCard trip={trip} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
