const problems = [
  {
    title: 'Utensilios por todas partes',
    text: 'Cuchillos, bowls y recipientes ocupan espacio y tiempo.',
  },
  {
    title: 'Ingredientes desordenados',
    text: 'Se mezclan sabores y pierdes control de cada preparación.',
  },
  {
    title: 'Báscula aparte',
    text: 'Más pasos, más cosas que mover y más superficie ocupada.',
  },
  {
    title: 'Más limpieza',
    text: 'Más elementos significa más tiempo limpiando.',
  },
  {
    title: 'Poco espacio',
    text: 'Encimeras pequeñas que no alcanzan para todo lo que necesitas.',
  },
]

export function ProblemSection() {
  return (
    <section id="problema" className="section problem-section">
      <div className="container">
        <div className="problem-top">
          <div>
            <p className="section-eyebrow">EL PROBLEMA</p>
            <h2 className="section-title">Cocinar no debería ocupar toda la encimera</h2>
            <p className="section-intro">
              Demasiados elementos, más desorden y más limpieza. Así es cocinar con
              herramientas que no están pensadas para trabajar juntas.
            </p>
          </div>

          <div className="countertop-visual" role="img" aria-label="Encimera desordenada">
            <div className="countertop-visual__board" />
            <div className="countertop-visual__bowl countertop-visual__bowl--a" />
            <div className="countertop-visual__bowl countertop-visual__bowl--b" />
            <div className="countertop-visual__scale" />
            <div className="countertop-visual__knife" />
            <div className="countertop-visual__fork" />
            <div className="countertop-visual__ingredient countertop-visual__ingredient--green" />
            <div className="countertop-visual__ingredient countertop-visual__ingredient--orange" />
            <div className="countertop-visual__ingredient countertop-visual__ingredient--beige" />
          </div>
        </div>

        <div className="problem-grid">
          {problems.map((problem) => (
            <article className="problem-card" key={problem.title}>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
