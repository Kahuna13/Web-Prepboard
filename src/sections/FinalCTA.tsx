import { useState } from 'react'
import type { FormEvent } from 'react'

export function FinalCTA() {
  const [success, setSuccess] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSuccess('Reserva enviada. Te contactaremos pronto con novedades de PrepBoard.')
    event.currentTarget.reset()
  }

  return (
    <section id="reserva" className="section final-cta-section">
      <div className="container">
        <div className="final-cta">
          <div className="final-cta__content">
            <p className="reservation-eyebrow">PLAZAS DE LANZAMIENTO LIMITADAS</p>
            <h2>Reserva tu PrepBoard antes del lanzamiento</h2>
            <p>
              Déjanos tus datos y te enviaremos acceso prioritario, novedades de modelos y
              fecha estimada de disponibilidad.
            </p>
            <ul className="claims-list" aria-label="Ventajas de reserva">
              <li>Acceso prioritario</li>
              <li>Novedades exclusivas</li>
              <li>Sin compromiso</li>
            </ul>
          </div>

          <div className="final-cta__form-wrap">
            <form className="reservation-form" onSubmit={handleSubmit}>
              <label htmlFor="name">
                Nombre
                <input id="name" name="name" type="text" placeholder="Tu nombre" required />
              </label>
              <label htmlFor="email">
                Email
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  required
                />
              </label>
              <label htmlFor="model">
                Modelo de interés
                <select id="model" name="model" required defaultValue="">
                  <option value="" disabled>
                    Selecciona un modelo
                  </option>
                  <option value="essential">PrepBoard Essential</option>
                  <option value="plus">PrepBoard Plus</option>
                  <option value="pro">PrepBoard Pro</option>
                </select>
              </label>
              <button type="submit" className="button button-primary reservation-submit">
                Enviar reserva
              </button>
            </form>
            <p className="trust-line">Tus datos están protegidos. No compartimos tu información.</p>
            {success ? <p className="success-msg">{success}</p> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

