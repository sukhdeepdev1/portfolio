import { motion } from 'framer-motion'

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function SectionShell({ id, eyebrow, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-slate-900/80 bg-gradient-to-b from-slate-950/0 via-slate-950/40 to-slate-950/60"
    >
      <motion.div
        className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:py-20 md:py-24 lg:flex-row"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        variants={sectionVariants}
      >
        <div className="w-full max-w-xs lg:w-1/3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.85rem]">
            <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
            {title}
            </span>
          </h2>
        </div>
        <div className="w-full space-y-6 text-[0.95rem] leading-relaxed text-slate-200 lg:w-2/3">
          {children}
        </div>
      </motion.div>
    </section>
  )
}

