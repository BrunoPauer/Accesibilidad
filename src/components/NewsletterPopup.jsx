import { useEffect, useRef, useState } from 'react'
import { asset } from '../data/articles.js'

export default function NewsletterPopup() {
  const [show, setShow] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 6000)
    return () => clearTimeout(t)
  }, [])

  // <dialog> nativo con showModal(): el foco entra, lo de detrás queda bloqueado,
  // Esc lo cierra y, al cerrarse, el navegador devuelve el foco a donde estaba
  useEffect(() => {
    if (show && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }, [show])

  if (!show) return null

  const close = () => dialogRef.current?.close()

  return (
    <dialog ref={dialogRef} className="popup" aria-labelledby="popup-titulo" onClose={() => setShow(false)}>
      <button type="button" className="popup-close" aria-label="Cerrar" onClick={close}><span aria-hidden="true">×</span></button>
      <img src={asset('newsletter')} className="popup-img" alt="" />
      <h2 className="popup-title" id="popup-titulo">No te pierdas nada</h2>
      <p className="popup-text">Recibe cada mañana las noticias más importantes en tu correo.</p>
      <label className="popup-label" htmlFor="popup-email">Tu email</label>
      <div className="popup-form">
        <input className="popup-input" id="popup-email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" />
        <button type="button" className="popup-btn" onClick={close}>Quiero recibirla</button>
      </div>
      <p className="popup-legal">Al suscribirte aceptas la política de privacidad.</p>
    </dialog>
  )
}
