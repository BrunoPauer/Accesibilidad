import { useEffect, useRef, useState } from 'react'

const sections = ['Portada', 'España', 'Internacional', 'Economía', 'Opinión', 'Tecnología', 'Ciencia', 'Salud', 'Deportes', 'Cultura', 'Estilo', 'Cocina', 'Juegos']

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menuBtnRef = useRef(null)
  const closeBtnRef = useRef(null)

  // Al abrir el menú, el foco entra en él
  useEffect(() => {
    if (menuOpen) closeBtnRef.current?.focus()
  }, [menuOpen])

  // Al cerrarlo, el foco vuelve al botón ☰
  const closeMenu = () => {
    setMenuOpen(false)
    menuBtnRef.current?.focus()
  }

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button ref={menuBtnRef} type="button" className="icon-btn" aria-label="Menú" aria-expanded={menuOpen} onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect y="2" width="18" height="2" fill="#333" /><rect y="8" width="18" height="2" fill="#333" /><rect y="14" width="18" height="2" fill="#333" /></svg>
        </button>

        {/* El menú va justo después de su botón, para que el orden del foco coincida con lo que se ve */}
        {menuOpen && (
          <div className="side-menu" onKeyDown={(e) => { if (e.key === 'Escape') closeMenu() }}>
            <button ref={closeBtnRef} type="button" className="side-menu-close" aria-label="Cerrar menú" onClick={closeMenu}><span aria-hidden="true">✕</span></button>
            <div className="side-menu-title">Secciones</div>
            {sections.map((s) => (
              <button type="button" className="side-menu-item" key={s} onClick={closeMenu}>{s}</button>
            ))}
          </div>
        )}

        <button type="button" className="icon-btn" aria-label="Buscar" onClick={() => setSearchOpen(!searchOpen)}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5" stroke="#333" strokeWidth="2" fill="none" /><line x1="10.5" y1="10.5" x2="15" y2="15" stroke="#333" strokeWidth="2" /></svg>
        </button>
        {searchOpen && (
          <div className="search-box">
            <label className="sr-only" htmlFor="buscar">Buscar noticias</label>
            <input type="search" id="buscar" placeholder="Buscar" />
            <button type="button" className="search-go">IR</button>
          </div>
        )}
        <div className="edition-links">
          <span className="edition active">ESPAÑA<span className="sr-only"> (edición actual)</span></span>
          <span className="edition">AMÉRICA</span>
          <span className="edition" lang="en">ENGLISH</span>
        </div>
      </div>
      <div className="topbar-right">
        <a className="btn-subscribe" href="#">SUSCRÍBETE POR 0,50 €/SEMANA</a>
        <a className="btn-login" href="#">INICIAR SESIÓN</a>
      </div>
    </div>
  )
}
