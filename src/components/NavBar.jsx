import { useEffect, useState } from 'react'
import { photo } from '../data/articles.js'

const promoImages = {
  'España': 'alquiler', 'Internacional': 'cumbre', 'Economía': 'startup', 'Opinión': 'teatro', 'Tecnología': 'startup',
  'Ciencia': 'sequia', 'Cultura': 'museo', 'Deportes': 'futbol', 'Estilo': 'galeria3', 'Juegos': 'juegos',
}

const sections = {
  'España': ['Política', 'Sociedad', 'Comunidades', 'Tribunales'],
  'Internacional': ['Europa', 'América', 'Asia', 'Oriente Medio', 'África'],
  'Economía': ['Mercados', 'Empresas', 'Vivienda', 'Mis derechos'],
  'Opinión': ['Editoriales', 'Columnas', 'Cartas al director'],
  'Tecnología': ['Inteligencia artificial', 'Gadgets', 'Ciberseguridad'],
  'Ciencia': ['Clima', 'Espacio', 'Biología'],
  'Cultura': ['Libros', 'Cine', 'Música', 'Arte'],
  'Deportes': ['Fútbol', 'Baloncesto', 'Tenis', 'Motor'],
  'Estilo': ['Moda', 'Viajes', 'Cocina'],
  'Juegos': ['Crucigrama', 'Sudoku', 'Palabras'],
}

export default function NavBar() {
  const [hovered, setHovered] = useState(null)

  // Mientras el desplegable está abierto, Esc lo cierra esté donde esté el foco
  // (también si se abrió solo con el ratón y el foco sigue en otra parte de la página)
  useEffect(() => {
    if (!hovered) return
    const onKey = (e) => { if (e.key === 'Escape') setHovered(null) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [hovered])

  return (
    <nav className="navbar" aria-label="Secciones" onMouseLeave={() => setHovered(null)}>
      <div className="navbar-inner">
        {Object.keys(sections).map((name) => (
          <button
            type="button"
            key={name}
            className="nav-item"
            aria-expanded={hovered === name}
            onMouseEnter={() => setHovered(name)}
            onClick={() => setHovered(hovered === name ? null : name)}
          >
            {name}
            <span className="nav-caret" aria-hidden="true">▾</span>
          </button>
        ))}
        <a className="nav-item nav-contact" href="#/contacto">Contacto</a>
      </div>
      {hovered && (
        <div className="mega-menu">
          <div className="mega-col">
            <div className="mega-title">{hovered}</div>
            {/* Subsecciones en texto: esas páginas no existen, así que no se presentan como enlaces */}
            <ul className="mega-list">
              {sections[hovered].map((s) => (
                <li className="mega-link" key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="mega-col mega-promo">
            <img src={photo(promoImages[hovered], 280, 160)} alt="" />
            <div className="mega-promo-text">Lo más destacado de {hovered} esta semana</div>
          </div>
        </div>
      )}
    </nav>
  )
}
