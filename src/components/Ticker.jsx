import { useEffect, useState } from 'react'

const items = [
  'ÚLTIMA HORA: El Congreso aprueba la reforma de la ley de vivienda',
  'Un terremoto de magnitud 5,1 sacude el sur de Italia sin causar víctimas',
  'La selección femenina se clasifica para la final del europeo',
  'El Banco Central mantiene los tipos de interés sin cambios',
  'Cortes de tráfico en el centro por la maratón del domingo',
]

const reduceQuery = '(prefers-reduced-motion: reduce)'

export default function Ticker() {
  // Arranca parado si la persona tiene activado «reducir movimiento» en su sistema
  const [paused, setPaused] = useState(() => window.matchMedia(reduceQuery).matches)

  // Si activa «reducir movimiento» con la página abierta, también se para
  useEffect(() => {
    const mq = window.matchMedia(reduceQuery)
    const onChange = () => { if (mq.matches) setPaused(true) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // En movimiento, los titulares se duplican para que la animación sea continua.
  // Parado, se muestran una sola vez y todos a la vista, ocupando las líneas que haga falta.
  const shown = paused ? items : [...items, ...items]

  return (
    <div className={'ticker' + (paused ? ' ticker-static' : '')}>
      <div className="ticker-label"><span aria-hidden="true">●</span> EN DIRECTO</div>
      <div className="ticker-track">
        <div className="ticker-move">
          {shown.map((t, i) => (
            // La segunda copia se oculta a los lectores de pantalla
            <span className="ticker-item" key={i} aria-hidden={i >= items.length ? 'true' : undefined}>{t}</span>
          ))}
        </div>
      </div>
      <button type="button" className="ticker-pause" onClick={() => setPaused(!paused)}>
        {paused ? 'Reanudar' : 'Pausar'}
      </button>
    </div>
  )
}
