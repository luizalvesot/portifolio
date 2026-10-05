import { About } from '../components/About'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { TechMarquee } from '../components/TechMarquee'

export function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <Services />
        <About />
      </main>
      <Footer />
    </>
  )
}
