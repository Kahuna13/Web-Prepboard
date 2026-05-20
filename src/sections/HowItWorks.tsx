import { MiniProductMockup } from './MiniProductMockup'

const steps = [
  {
    number: '1',
    title: 'Corta',
    text: 'Usa la superficie amplia para cortar con comodidad y seguridad.',
    variant: 'cut' as const,
  },
  {
    number: '2',
    title: 'Separa',
    text: 'Desliza los ingredientes a los compartimentos extraíbles y mantén todo organizado.',
    variant: 'separate' as const,
  },
  {
    number: '3',
    title: 'Mide',
    text: 'Activa la báscula integrada simulada y pesa al instante sin recipientes extra.',
    variant: 'measure' as const,
  },
]

export function HowItWorks() {
  return (
    <section className="section how-it-works">
      <div className="container">
        <p className="section-eyebrow section-eyebrow--center">ASÍ FUNCIONA</p>
        <h2 className="section-title section-title--center">Tres pasos. Todo bajo control.</h2>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.number}>
              <div className="step-head">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
              </div>
              <p>{step.text}</p>
              <MiniProductMockup variant={step.variant} />
              {index < steps.length - 1 ? <span className="step-arrow">→</span> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
