import { ThemeProvider } from './context/ThemeContext'
import Navbar    from './components/Navbar'
import Hero      from './sections/Hero'
import About     from './sections/About'
import Skills    from './sections/Skills'
import AITools   from './sections/AITools'
import DevTools  from './sections/DevTools'
import Projects  from './sections/Projects'
import Contact   from './sections/Contact'
import Footer    from './sections/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative overflow-x-hidden min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <AITools />
          <DevTools />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
