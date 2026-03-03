const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-sky-400 shadow-soft-lg">
            <span className="text-lg font-semibold text-white">S</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-slate-50">
              Sukhdeep Sharma
            </div>
            <div className="text-[11px] text-slate-400">
              React.js Developer
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 rounded-full border border-slate-800/70 bg-slate-900/70 px-3 py-1.5 text-sm sm:flex">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-primary-500/10 hover:text-primary-300 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            href="mailto:sukhdeep.dev@gmail.com"
            className="hidden rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 px-5 py-2 text-sm font-medium text-white shadow-soft-lg hover:from-sky-400 hover:via-indigo-400 hover:to-fuchsia-400 hover:shadow-soft-sm transition-all sm:inline-flex"
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
      <div className="border-t border-slate-800/80 bg-slate-950/95 px-3 py-2 sm:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-1">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 hover:bg-primary-500/20 hover:text-primary-200 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

