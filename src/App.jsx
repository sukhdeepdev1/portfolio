import Navbar from './components/layout/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen text-slate-50">
      <Navbar />
      <main className="relative pt-20 pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(88,28,135,0.35),_transparent_55%)]" />
        <Home />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-slate-800/70 bg-slate-950/70">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-500 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sukhdeep Sharma. All rights reserved.</span>
          <span className="flex gap-4">
            <a
              href="mailto:sukhdeep.dev@gmail.com"
              className="hover:text-primary-400 transition-colors"
            >
              sukhdeep.dev@gmail.com
            </a>
            <a
              href="tel:+916239360731"
              className="hover:text-primary-400 transition-colors"
            >
              +91 62393 60731
            </a>
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
