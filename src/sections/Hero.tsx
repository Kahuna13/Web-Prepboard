import { ProductMockup } from './ProductMockup'

const badges = [
  'Báscula integrada',
  'Compartimentos extraíbles',
  'Fácil de limpiar',
]

export function Hero() {
  return (
    <section id="producto" className="section hero">
      <div className="container hero__layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">COCINA DIARIA, MEJOR ORGANIZADA</p>
          <h1>
            Prepara mejor.
            <br />
            Ensucia menos.
          </h1>
          <p className="hero-subtitle">
            PrepBoard reúne tabla de corte, organización de ingredientes y medición de
            porciones en una sola superficie pensada para cocinar cada día con más orden,
            menos pasos y menos limpieza.
          </p>
          <div className="hero-badges" aria-label="Funciones destacadas">
            {badges.map((badge) => (
              <span className="hero-badge" key={badge}>
                {badge}
              </span>
            ))}
          </div>
          <div className="hero__actions">
            <a href="#reserva" className="button button-primary">
              Reservar ahora
            </a>
            <a href="#funciones" className="button button-secondary">
              Ver funciones
            </a>
          </div>
          <p className="hero-trust">Lanzamiento limitado · Reserva prioritaria</p>
        </div>
        <ProductMockup className="hero-visual" />
      </div>
    </section>
  )
}

