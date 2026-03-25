// App.tsx
// O componente raiz — ele importa e organiza todos os outros.
// Pensa nele como o "esqueleto" da página.

import { Navbar }     from './components/Navbar'
import { Hero }       from './components/Hero'
import { Skills }     from './components/Skills'
import { Experience } from './components/Experience'
import { Projects }   from './components/Projects'
{/*import { Blog }       from './components/Blog'*/}
import { Footer }     from './components/Footer'

function App() {
  return (
    // Fragment (<>) — o React exige um único elemento raiz.
    // O <> evita criar uma <div> desnecessária no HTML final.
    <>
      <Navbar />
      <main className='bg-neutral-800/90 backdrop-blur-sm'>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        {/* <Blog /> */}
      </main>
      <Footer />
    </>
  )
}

export default App