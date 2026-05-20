import { ProductMockup } from './ProductMockup'

const features = [
  {
    icon: '▢',
    title: 'Superficie amplia',
    text: 'Área de corte generosa para todo tipo de preparaciones.',
  },
  {
    icon: '◫',
    title: 'Diseño compacto',
    text: 'Optimiza el espacio de tu encimera sin comprometer funcionalidad.',
  },
  {
    icon: '⊞',
    title: 'Compartimentos extraíbles',
    text: 'Bandejas modulares para separar y transportar ingredientes fácilmente.',
  },
  {
    icon: '✕',
    title: 'Base antideslizante',
    text: 'Estabilidad total para cortar y trabajar con seguridad.',
  },
  {
    icon: '◷',
    title: 'Báscula integrada simulada',
    text: 'Visualiza el peso en tiempo real sin necesidad de dispositivos adicionales.',
  },
  {
    icon: '☰',
    title: 'Limpieza sencilla',
    text: 'Superficie lisa y bandejas aptas para enjuagar o poner en lavavajillas.',
  },
]

export function SolutionSection() {
  return (
    <section id="funciones" className="section solution-section">
      <div className="container solution-layout">
        <div>
          <p className="section-eyebrow">LA SOLUCIÓN</p>
          <h2 className="section-title">Una sola superficie para cortar, separar y medir</h2>
          <p className="section-intro">
            PrepBoard combina todo lo que necesitas en un diseño compacto, estable y
            fácil de limpiar para que disfrutes cocinar cada día.
          </p>
          <div className="feature-list">
            {features.map((feature) => (
              <article className="feature-item" key={feature.title}>
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <ProductMockup className="solution-visual" />
      </div>
    </section>
  )
}
