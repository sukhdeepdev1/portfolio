import { motion } from 'framer-motion'

export default function Home() {
  return (
    <section
      id="home"
      className="scroll-mt-28 border-b border-slate-900/80 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 pt-20 pb-24 sm:pt-24 sm:pb-28 md:flex-row md:items-end">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.32),_transparent_60%)]" />
        <motion.div
          className="w-full space-y-6 md:w-3/5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-300/80">
            React.js Developer
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-[2.4rem] md:text-[2.9rem]">
            Building clean, performant web experiences
            <span className="text-primary-300">.</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-[0.98rem]">
            I&apos;m <span className="font-semibold text-primary-200">Sukhdeep Sharma</span>, a
            React.js developer focused on crafting responsive dashboards and product interfaces for
            SaaS, healthcare, insurance, and gaming platforms. I care about clean architecture,
            reusable components, and smooth user journeys.
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 px-6 py-2.5 text-sm font-medium text-white shadow-soft-lg hover:from-sky-400 hover:via-indigo-400 hover:to-fuchsia-400 hover:shadow-soft-sm transition-all"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View featured work
            </motion.a>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-2.5 text-sm font-medium text-slate-100 hover:border-primary-400 hover:text-primary-200 transition-all"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact me
            </motion.a>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400 sm:text-sm">
            <span>Based in Mohali, Punjab</span>
            <span className="hidden h-3 w-px bg-slate-700 sm:inline-block" />
            <span>Available for React.js roles & projects</span>
          </div>
        </motion.div>
        <motion.div
          className="w-full md:w-2/5"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
        >
          <div className="relative mx-auto h-48 w-48 max-w-xs rounded-3xl bg-gradient-to-br from-primary-500 via-sky-500 to-indigo-600 p-[2px] shadow-soft-lg sm:h-56 sm:w-56">
            <div className="flex h-full w-full flex-col justify-between rounded-[1.35rem] bg-slate-950/95 px-4 py-4">
              <div>
                <p className="text-xs font-medium text-slate-300">Current role</p>
                <p className="mt-1 text-sm font-semibold text-slate-50">
                  ReactJS Developer · Zimo Technologies
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Jan 2025 – Present · Mohali
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-200">
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2">
                  <p className="text-[0.7rem] text-slate-400">Front-end focus</p>
                  <p className="mt-1 text-[0.8rem] font-semibold">React, TypeScript, MUI</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2">
                  <p className="text-[0.7rem] text-slate-400">Domains</p>
                  <p className="mt-1 text-[0.8rem] font-semibold">
                    Healthcare, Insurance, Gaming
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

