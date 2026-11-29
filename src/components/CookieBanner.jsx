import { useState } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return (
    <div className="cookie-banner">
      <div className="cookie-text">
        Utilizamos cookies propias y de terceros para fines analíticos y para mostrarte publicidad personalizada en base a un perfil elaborado a partir de tus hábitos de navegación. Puedes aceptarlas o rechazarlas con estos botones.
      </div>
      <div className="cookie-actions">
        <button type="button" className="cookie-reject" onClick={() => setVisible(false)}>Rechazar</button>
        <button type="button" className="cookie-accept" onClick={() => setVisible(false)}>ACEPTAR Y CONTINUAR</button>
      </div>
    </div>
  )
}
