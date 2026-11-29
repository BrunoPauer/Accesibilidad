import { useEffect, useState } from 'react'
import { carousel } from '../data/articles.js'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Carousel() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(reducedMotion())
  // Se detiene mientras el ratón o el foco del teclado están dentro del carrusel
  const [hold, setHold] = useState(false)

  // Si la persona activa «reducir movimiento» con la página abierta, el carrusel se pausa
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => { if (mq.matches) setPaused(true) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || hold) return
    const t = setInterval(() => setI((p) => (p + 1) % carousel.length), 3500)
    return () => clearInterval(t)
  }, [paused, hold])

  const item = carousel[i]
  return (
    <div
      className="carousel"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <img src={item.image} alt={'Galería: ' + item.title} />
      <div className="carousel-caption">{item.title}</div>
      <button type="button" className="carousel-pause" onClick={() => setPaused(!paused)}>
        {paused ? 'Reanudar' : 'Pausar'}
      </button>
      <button type="button" className="carousel-arrow left" aria-label="Foto anterior" onClick={() => setI((i - 1 + carousel.length) % carousel.length)}><span aria-hidden="true">‹</span></button>
      <button type="button" className="carousel-arrow right" aria-label="Foto siguiente" onClick={() => setI((i + 1) % carousel.length)}><span aria-hidden="true">›</span></button>
      <div className="carousel-dots">
        {carousel.map((c, idx) => (
          <button
            type="button"
            key={c.id}
            className={'dot' + (idx === i ? ' active' : '')}
            aria-label={'Ver foto ' + (idx + 1) + ' de ' + carousel.length}
            aria-current={idx === i ? 'true' : undefined}
            onClick={() => setI(idx)}
          />
        ))}
      </div>
    </div>
  )
}
