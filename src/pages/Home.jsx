import { useEffect } from 'react'
import { leadStory, topStories, moreStories, opinion, markets, mostRead, asset } from '../data/articles.js'
import Carousel from '../components/Carousel.jsx'
import EmissionsChart from '../components/EmissionsChart.jsx'

export default function Home() {
  useEffect(() => { document.title = 'Portada · La Crónica Diaria' }, [])

  return (
    <div className="home">
      <div className="markets-bar">
        {markets.map((m) => (
          <div className="market" key={m.name}>
            <span className="market-name">{m.name}</span>
            <span className="market-value">{m.value}</span>
            {/* Subida o bajada con flecha y signo, no solo con color */}
            <span className={m.up ? 'market-up' : 'market-down'}>
              <span aria-hidden="true">{m.up ? '▲' : '▼'} </span>{(m.up ? '+' : '−') + m.change}
            </span>
          </div>
        ))}
      </div>

      <div className="grid-top">
        <div className="lead">
          <div className="live-tag"><span className="live-dot" /> {leadStory.kicker}</div>
          <h2 className="lead-title"><a className="story-link" href={'#/articulo/' + leadStory.id}>{leadStory.title}</a></h2>
          <div className="lead-summary">{leadStory.summary}</div>
          <ul className="lead-bullets">
            {leadStory.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="byline">{leadStory.author} · <span className="time">{leadStory.time}</span> · <span className="readtime">{leadStory.readTime}</span></div>
        </div>
        <div className="lead-media">
          {/* La foto también lleva a la noticia con el ratón, pero no añade otra parada al tabular */}
          <a href={'#/articulo/' + leadStory.id} tabIndex={-1} aria-hidden="true"><img src={leadStory.image} alt="" /></a>
          <div className="credit">{leadStory.credit}</div>
          <EmissionsChart />
        </div>
        <div className="side-col">
          <h2 className="section-label">MÁS NOTICIAS</h2>
          {topStories.map((s) => (
            <div className="side-story" key={s.id}>
              <img src={s.image} alt="" />
              <div className="kicker">{s.kicker}</div>
              <h3 className="side-title"><a className="story-link" href={'#/articulo/' + s.id}>{s.title}</a></h3>
              <div className="side-summary">{s.summary}</div>
              <div className="meta">{s.time} · {s.readTime}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rule" />

      <h2 className="tiny-heading">Lo último</h2>
      <div className="grid-more">
        {moreStories.map((s) => (
          <div className="card" key={s.id}>
            <img src={s.image} alt="" />
            <div className="kicker">{s.kicker}</div>
            <h3 className="card-title"><a className="story-link" href={'#/articulo/' + s.id}>{s.title}</a></h3>
            <div className="meta">{s.time}</div>
            <span className="read-more" aria-hidden="true">Leer más</span>
          </div>
        ))}
      </div>

      <div className="rule" />

      <div className="grid-split">
        <div className="gallery-block">
          <h2 className="block-title">Fotografía</h2>
          <Carousel />
        </div>
        <div className="opinion-block">
          <h2 className="block-title">Opinión</h2>
          {opinion.map((o) => (
            <div className="opinion-item" key={o.id}>
              <img src={o.avatar} className="avatar" alt="" />
              <div>
                <div className="opinion-author">{o.author.toUpperCase()}</div>
                <h3 className="opinion-title"><a className="story-link" href={'#/articulo/' + o.id}>{o.title}</a></h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rule" />

      <div className="grid-bottom">
        <div className="most-read">
          <h2 className="block-title">Lo más leído</h2>
          <ol>
            {mostRead.map((m, idx) => (
              <li key={idx}><span className="most-read-text">{m}</span></li>
            ))}
          </ol>
        </div>

        <div className="games-promo">
          <img src={asset('juegos')} alt="" />
          <div className="games-overlay">
            <h2 className="games-title">Juegos</h2>
            <div className="games-text">Crucigrama, sudoku y el reto de palabras diario. Pulsa «Jugar» para empezar.</div>
            <div className="games-buttons">
              <button type="button" className="game-btn green" aria-label="Jugar"><span aria-hidden="true">▶</span></button>
              <button type="button" className="game-btn grey" aria-label="Ayuda"><span aria-hidden="true">?</span></button>
            </div>
          </div>
        </div>

        <div className="podcast">
          <h2 className="block-title">El podcast de la mañana</h2>
          <img src={asset('podcast')} alt="" />
          <div className="podcast-controls">
            <button type="button" className="pc-btn" aria-label="Reproducir episodio"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><polygon points="2,1 13,7 2,13" fill="#fff" /></svg></button>
            <div className="pc-progress"><div className="pc-bar" /></div>
            <span className="pc-time">00:00 / 24:13</span>
            <button type="button" className="pc-btn small" aria-label="Volumen"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="4" width="3" height="4" fill="#fff" /><polygon points="4,4 9,1 9,11 4,8" fill="#fff" /></svg></button>
          </div>
          <div className="podcast-desc">Episodio 214 · Sin transcripción disponible</div>
        </div>
      </div>

      <div className="ad-slot">
        <div className="ad-label">PUBLICIDAD</div>
        <img src={asset('anuncio')} alt="Hoteles Brisa. Escapadas junto al mar desde 49 €. Reserva ya" />
        <div className="ad-text">¡OFERTA FLASH! -50 % SOLO HOY · Termina en 00:04:59</div>
      </div>
    </div>
  )
}
