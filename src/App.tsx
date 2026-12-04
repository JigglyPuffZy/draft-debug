import { useReveal } from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/StudioAbout'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Process from './components/Process'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Feedback from './components/Feedback'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useReveal()

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-surface"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="min-w-0 overflow-x-clip">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Team />
        <FAQ />
        <Feedback />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
