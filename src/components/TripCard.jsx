import './TripCard.css'

export default function TripCard({ trip }) {
  const { name, region, price, days, type, rating, image, tags } = trip

  return (
    <article className="trip-card">
      <div className="trip-card__image-wrap">
        <div className="trip-card__image" style={{ background: image }}>
          <div className="trip-card__overlay" />
          <span className="trip-card__type-badge">
            {type === 'bus' ? '🚌 Bus' : '✈️ Avión'}
          </span>
          <div className="trip-card__rating">
            <span>⭐</span>
            <strong>{rating}</strong>
          </div>
        </div>
      </div>

      <div className="trip-card__body">
        <div className="trip-card__tags">
          {tags.map(t => (
            <span key={t} className="tag tag-red">{t}</span>
          ))}
        </div>
        <h3 className="trip-card__name">{name}</h3>
        <p className="trip-card__region">📍 {region}</p>

        <div className="trip-card__footer">
          <div className="trip-card__price">
            <span className="trip-card__price-label">Desde</span>
            <strong>S/ {price}</strong>
            <span className="trip-card__price-label">· {days} días</span>
          </div>
          <button className="btn btn-primary trip-card__btn">Ver</button>
        </div>
      </div>
    </article>
  )
}
