import './App.css'
import { Benefits } from './sections/Benefits'
import { FinalCTA } from './sections/FinalCTA'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { ProblemSection } from './sections/ProblemSection'
import { SolutionSection } from './sections/SolutionSection'

function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <ProblemSection />
        <SolutionSection />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App

