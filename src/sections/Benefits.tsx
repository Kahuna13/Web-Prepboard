const benefits = [
  {
    icon: '?',
    title: 'Más orden al cocinar',
    text: 'Organiza ingredientes por bloques y evita mezclar tareas durante el meal prep.',
  },
  {
    icon: '?',
    title: 'Menos utensilios en la encimera',
    text: 'Integra corte y clasificación en una sola superficie con compartimentos modulares.',
  },
  {
    icon: '?',
    title: 'Preparación más rápida y limpia',
    text: 'Reduce desplazamientos, recoge mejor los restos y simplifica la limpieza final.',
  },
]

export function Benefits() {
  return (
    <section className="section benefits">
      <div className="container benefits-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.title}>
            <span className="benefit-icon" aria-hidden="true">
              {benefit.icon}
            </span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

