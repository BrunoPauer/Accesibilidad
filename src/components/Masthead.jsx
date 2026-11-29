import { asset } from '../data/articles.js'

export default function Masthead({ isHome }) {
  // En la portada el logo es el h1; en el resto de páginas el h1 es el título de la página
  const Logo = isHome ? 'h1' : 'div'
  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="masthead">
      <div className="masthead-side masthead-date">
        <div className="date-main">{today}</div>
        <div className="date-sub">Edición impresa de hoy</div>
      </div>
      <Logo className="masthead-logo">
        <a href="#/">La Crónica Diaria</a>
      </Logo>
      <div className="masthead-side masthead-weather">
        <img src={asset('sol')} className="weather-icon" alt="Soleado" />
        <span className="weather-temp">18°C</span>
        <span className="weather-range">21° / 12°</span>
      </div>
    </div>
  )
}
