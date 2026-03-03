import SectionShell from '../components/layout/SectionShell'
import { motion } from 'framer-motion'

const skillGroups = [
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)'],
  },
  {
    label: 'Styling',
    skills: ['Tailwind CSS', 'MUI', 'shadcn/ui', 'Bootstrap'],
  },
  {
    label: 'State Management',
    skills: ['Redux Toolkit', 'Context API', 'React Query'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'Jira', 'REST APIs'],
  },
  {
    label: 'AI & Developer Productivity',
    skills: ['Cursor Editor', 'Claude AI', 'Grok AI', 'Blackbox AI', 'ChatGPT'],
  },
]

function SkillCard({ title, items, className, delay = 0 }) {
  return (
    <motion.div
      className={[
        'relative overflow-hidden rounded-2xl border border-slate-800/80',
        'bg-gradient-to-br from-slate-900/80 via-slate-950/90 to-slate-900/80',
        'p-5 shadow-soft-sm transition-shadow',
        'hover:border-indigo-400/60 hover:shadow-soft-lg',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileHover={{ y: -2, scale: 1.01 }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_55%)]" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          {title}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((skill) => (
            <span
              key={skill}
              className={[
                'rounded-full border border-slate-700/80 bg-slate-950/60',
                'px-3 py-1.5 text-xs font-medium text-slate-100',
                'shadow-sm hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-indigo-50',
                'transition-colors',
              ].join(' ')}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <SectionShell id="skills" eyebrow="Skills" title="Technical toolkit">
      <div className="grid gap-5 md:grid-cols-2">
        <SkillCard
          title={skillGroups[0].label}
          items={skillGroups[0].skills}
          delay={0.02}
        />
        <SkillCard
          title={skillGroups[1].label}
          items={skillGroups[1].skills}
          delay={0.08}
        />
        <SkillCard
          title={skillGroups[2].label}
          items={skillGroups[2].skills}
          delay={0.14}
        />
        <SkillCard
          title={skillGroups[3].label}
          items={skillGroups[3].skills}
          delay={0.2}
        />
        <SkillCard
          title={skillGroups[4].label}
          items={skillGroups[4].skills}
          className="md:col-span-2"
          delay={0.26}
        />
      </div>
    </SectionShell>
  )
}

