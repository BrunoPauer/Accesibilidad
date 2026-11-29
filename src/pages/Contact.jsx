import { useEffect, useRef, useState } from 'react'
import { asset, photo } from '../data/articles.js'

const empty = { nombre: '', apellidos: '', email: '', telefono: '', dni: '', motivo: '', pref: '', fecha: '', mensaje: '', web: '' }
const motivos = ['Enviar una pista', 'Solicitar una corrección', 'Suscripciones', 'Publicidad', 'Otro']
const prefs = ['Email', 'Teléfono', 'No contactar']

// Mensajes de error (borradores): dicen qué falla y cómo corregirlo
const errorText = {
  nombre: () => 'Escribe tu nombre.',
  email: () => 'Escribe un email válido, por ejemplo nombre@ejemplo.com.',
  telefono: () => 'El teléfono debe tener 9 cifras, sin espacios.',
  dni: () => 'Escribe tu DNI: 8 cifras y una letra mayúscula, por ejemplo 12345678Z.',
  motivo: () => 'Elige un motivo.',
  mensaje: (f) => `El mensaje debe tener al menos 50 caracteres. Llevas ${f.mensaje.length}.`,
  acepto: () => 'Tienes que aceptar la política de privacidad para enviar el formulario.',
}
// Orden en que aparecen los campos, para la lista de errores
const order = ['nombre', 'email', 'telefono', 'dni', 'motivo', 'mensaje', 'acepto']

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [accept, setAccept] = useState(false)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const summaryRef = useRef(null)
  const sentRef = useRef(null)

  useEffect(() => { document.title = 'Contacto · La Crónica Diaria' }, [])
  useEffect(() => { if (sent) sentRef.current?.focus() }, [sent])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (ev) => {
    ev.preventDefault()
    // Campo trampa: las personas no lo ven; si llega relleno, casi seguro es un robot de spam
    if (form.web) return
    const e = {}
    if (!form.nombre) e.nombre = true
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = true
    if (form.telefono && !/^\d{9}$/.test(form.telefono)) e.telefono = true
    if (!/^\d{8}[A-Z]$/.test(form.dni)) e.dni = true
    if (!form.motivo) e.motivo = true
    if (form.mensaje.length < 50) e.mensaje = true
    if (!accept) e.acepto = true
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
    else requestAnimationFrame(() => summaryRef.current?.focus())
  }

  const reset = () => { setForm(empty); setAccept(false); setErrors({}) }

  // Une el texto de ayuda y el mensaje de error del campo en aria-describedby
  const describedBy = (k, hasHint) => [hasHint && `${k}-ayuda`, errors[k] && `${k}-error`].filter(Boolean).join(' ') || undefined
  const fieldProps = (k, hasHint = false) => ({
    id: k,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': describedBy(k, hasHint),
  })
  const errorMsg = (k) => errors[k] && (
    <p className="field-error" id={`${k}-error`}><span aria-hidden="true">⚠ </span>{errorText[k](form)}</p>
  )

  if (sent) {
    return (
      <div className="contact contact-done">
        <div className="contact-ok" aria-hidden="true">✓</div>
        <h1 className="contact-heading" ref={sentRef} tabIndex={-1}>Mensaje enviado</h1>
        <p className="contact-intro">Gracias por escribirnos. La redacción revisará tu mensaje.</p>
      </div>
    )
  }

  const errorList = order.filter((k) => errors[k])

  return (
    <div className="contact">
      <h1 className="contact-heading">Contacta con la redacción</h1>
      <p className="contact-intro">
        ¿Tienes una pista, una corrección o una queja? Rellena el formulario. Los campos marcados como (obligatorio) son necesarios para enviarlo.
      </p>

      <div className="contact-grid">
        <form className="contact-form" noValidate onSubmit={submit}>
          {errorList.length > 0 && (
            <div className="error-summary" ref={summaryRef} tabIndex={-1} aria-labelledby="errores-titulo">
              <h2 id="errores-titulo">
                {errorList.length === 1 ? 'Hay 1 error en el formulario' : `Hay ${errorList.length} errores en el formulario`}
              </h2>
              <ul>
                {errorList.map((k) => (
                  <li key={k}>
                    {/* La web usa el # de la URL para cambiar de página: movemos el foco sin tocar la URL */}
                    <a href={'#' + k} onClick={(e) => { e.preventDefault(); document.getElementById(k).focus() }}>
                      {errorText[k](form)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="row">
            <div className="field-group">
              <label className="lbl" htmlFor="nombre">Nombre (obligatorio)</label>
              <input className={'field' + (errors.nombre ? ' invalid' : '')} {...fieldProps('nombre')} required autoComplete="given-name" value={form.nombre} onChange={set('nombre')} />
              {errorMsg('nombre')}
            </div>
            <div className="field-group">
              <label className="lbl" htmlFor="apellidos">Apellidos</label>
              <input className="field" id="apellidos" autoComplete="family-name" value={form.apellidos} onChange={set('apellidos')} />
            </div>
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="email">Email (obligatorio)</label>
            <input type="email" className={'field' + (errors.email ? ' invalid' : '')} {...fieldProps('email')} required autoComplete="email" placeholder="nombre@ejemplo.com" value={form.email} onChange={set('email')} />
            {errorMsg('email')}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="telefono">Teléfono</label>
            <span className="hint" id="telefono-ayuda">9 cifras, sin espacios</span>
            <input type="tel" inputMode="numeric" className={'field' + (errors.telefono ? ' invalid' : '')} {...fieldProps('telefono', true)} autoComplete="tel" value={form.telefono} onChange={set('telefono')} />
            {errorMsg('telefono')}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="dni">Documento (obligatorio)</label>
            <span className="hint" id="dni-ayuda">DNI: 8 cifras y una letra</span>
            <input className={'field' + (errors.dni ? ' invalid' : '')} {...fieldProps('dni', true)} required placeholder="12345678Z" value={form.dni} onChange={set('dni')} />
            {errorMsg('dni')}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="motivo">Motivo (obligatorio)</label>
            <select className={'field' + (errors.motivo ? ' invalid' : '')} {...fieldProps('motivo')} required value={form.motivo} onChange={set('motivo')}>
              <option value="">Selecciona…</option>
              {motivos.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errorMsg('motivo')}
          </div>

          <fieldset className="radios-group">
            <legend className="lbl">¿Cómo prefieres que te contactemos? (opcional)</legend>
            <div className="radios">
              {prefs.map((o) => (
                <label key={o} className="radio-wrap">
                  <input type="radio" name="pref" value={o} checked={form.pref === o} onChange={set('pref')} />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field-group">
            <label className="lbl" htmlFor="fecha">Fecha del suceso</label>
            <span className="hint" id="fecha-ayuda">dd/mm/aaaa</span>
            <input className="field" {...fieldProps('fecha', true)} value={form.fecha} onChange={set('fecha')} />
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="mensaje">Mensaje (obligatorio)</label>
            <span className="hint" id="mensaje-ayuda">Mínimo 50 caracteres</span>
            <textarea className={'field area' + (errors.mensaje ? ' invalid' : '')} {...fieldProps('mensaje', true)} required value={form.mensaje} onChange={set('mensaje')} />
            {errorMsg('mensaje')}
          </div>

          <div className="field-group">
            <label className="lbl" htmlFor="archivo">Adjuntar archivo (opcional)</label>
            <span className="hint" id="archivo-ayuda">Máx. 5 MB</span>
            <input type="file" id="archivo" className="file-input" aria-describedby="archivo-ayuda" />
          </div>

          {/* Campo trampa contra el spam: oculto para las personas y para los lectores de pantalla */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="web">No rellenes este campo</label>
            <input id="web" tabIndex={-1} autoComplete="off" value={form.web} onChange={set('web')} />
          </div>

          <div className="field-group">
            <div className="check-row">
              <input type="checkbox" {...fieldProps('acepto')} required checked={accept} onChange={(e) => setAccept(e.target.checked)} />
              <label htmlFor="acepto">He leído y acepto la <a href="#">política de privacidad</a> (obligatorio)</label>
            </div>
            {errorMsg('acepto')}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">Enviar</button>
            <button type="button" className="btn-reset" onClick={reset}>Borrar</button>
          </div>
        </form>

        <aside className="contact-aside">
          <img src={photo('redaccion', 400, 260)} alt="" />
          <h2 className="aside-title">Nuestra redacción</h2>
          <div className="aside-text">Calle Ficticia, 123 · 46001 Valencia</div>
          <div className="aside-text">Lunes a viernes, de 9 a 18 h</div>
          <img src={asset('mapa-redaccion')} className="aside-map" alt="Mapa de la zona con un marcador en la redacción, en Calle Ficticia, 123" />
          <div className="aside-text">El marcador del mapa señala el edificio. La entrada es la puerta azul del número 123.</div>
        </aside>
      </div>
    </div>
  )
}
