import { useEffect, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Masthead from './components/Masthead.jsx'
import NavBar from './components/NavBar.jsx'
import Ticker from './components/Ticker.jsx'
import Footer from './components/Footer.jsx'
import NewsletterPopup from './components/NewsletterPopup.jsx'
import CookieBanner from './components/CookieBanner.jsx'
import Home from './pages/Home.jsx'
import Article from './pages/Article.jsx'
import Contact from './pages/Contact.jsx'

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || '#/')
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash || '#/')
      window.scrollTo(0, 0)
      // Al cambiar de página, el foco pasa al contenido nuevo (si no, se queda en el enlace pulsado)
      requestAnimationFrame(() => document.getElementById('contenido')?.focus())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  let page
  const isHome = !hash.startsWith('#/articulo/') && !hash.startsWith('#/contacto')
  if (hash.startsWith('#/articulo/')) {
    page = <Article id={hash.replace('#/articulo/', '')} />
  } else if (hash.startsWith('#/contacto')) {
    page = <Contact />
  } else {
    page = <Home />
  }

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#contenido"
        onClick={(e) => {
          // La web usa el # de la URL para cambiar de página: movemos el foco sin tocar la URL
          e.preventDefault()
          document.getElementById('contenido').focus()
        }}
      >
        Saltar al contenido principal
      </a>
      {/* El banner de cookies va arriba y no es fijo: nunca tapa el contenido ni el foco */}
      <CookieBanner />
      <header>
        <TopBar />
        <Masthead isHome={isHome} />
        <NavBar />
        <Ticker />
      </header>
      <main id="contenido" className="content" tabIndex={-1}>{page}</main>
      <Footer />
      <NewsletterPopup />
    </div>
  )
}
