import { asset } from '../data/articles.js'

const cols = {
  'Noticias': ['Portada', 'España', 'Internacional', 'Economía', 'Ciencia', 'Salud'],
  'Opinión': ['Editoriales', 'Columnistas', 'Cartas', 'Tribunas'],
  'Cultura': ['Libros', 'Cine', 'Música', 'Series', 'Arte'],
  'Más': ['Juegos', 'Cocina', 'Podcasts', 'Newsletters', 'Hemeroteca'],
  'Cuenta': ['Suscríbete', 'Mi cuenta', 'Ayuda', 'Edición impresa'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">La Crónica Diaria</div>
      <div className="footer-cols">
        {Object.entries(cols).map(([title, links]) => (
          <div className="footer-col" key={title}>
            <h2 className="footer-col-title">{title}</h2>
            {links.map((l) => (
              <a href="#" className="footer-link" key={l}>{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-social">
        <a href="https://example.com"><img src={asset('s1')} alt="Newsletter por correo" /></a>
        <a href="https://example.com"><img src={asset('s2')} alt="RSS" /></a>
        <a href="https://example.com"><img src={asset('s3')} alt="Fotos" /></a>
        <a href="https://example.com"><img src={asset('s4')} alt="Vídeos" /></a>
      </div>
      <div className="footer-bottom">
        © 2026 La Crónica Diaria (medio ficticio) · <a href="#">Aviso legal</a> · <a href="#">Privacidad</a> · <a href="#">Cookies</a> · <a href="#">Accesibilidad</a> · Consulta nuestras <a href="#">condiciones de uso</a>.
      </div>
    </footer>
  )
}
