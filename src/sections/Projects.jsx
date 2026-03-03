import SectionShell from '../components/layout/SectionShell'
import { motion } from 'framer-motion'

const projects = [
  {
    name: 'Oevent',
    role: 'ReactJS Developer · Zimo Technologies',
    url: 'https://oevent.net/dashboard',
    tags: ['React', 'Dashboards', 'Forms', 'API integration'],
    description:
      'Web-based event management dashboard used to manage events, attendees, and reporting with reusable layouts and form components.',
  },
  {
    name: 'Theratap',
    role: 'ReactJS Developer · Zimo Technologies',
    url: 'https://app.theratap.com/dashboard',
    tags: ['React', 'Healthcare', 'State management'],
    description:
      'Therapy management platform with clinician dashboards, patient views, and smooth navigation between treatment workflows.',
  },
  {
    name: 'Dental EMR',
    role: 'ReactJS Developer · Zimo Technologies',
    url: 'https://staging.iclouddental.zimotechnologies.in/auth/new-login',
    tags: ['EMR', 'Authentication', 'Responsive UI'],
    description:
      'Dental electronic medical record interface, including authentication screens and responsive layouts for clinic staff.',
  },
  {
    name: 'Rehab EMR',
    role: 'ReactJS Developer · Zimo Technologies',
    url: 'https://app.intelligentbh.com/inventory/facility',
    tags: ['React', 'Inventory', 'Healthcare'],
    description:
      'Rehabilitation EMR and inventory dashboard focusing on readable tables, filters, and multi-step flows.',
  },
  {
    name: 'BIMASTREET',
    role: 'ReactJS Developer · Softkiwi Technologies',
    url: 'https://bimastreet.com/',
    tags: ['Insurance', 'Product pages', 'API integration'],
    description:
      'Insurance platform implementing car and bike insurance sections, quotes, and API-driven content for policy details.',
  },
  {
    name: 'SPORTSX9',
    role: 'ReactJS Developer · Softkiwi Technologies',
    url: 'https://sportsx9/',
    tags: ['Gaming', 'Real-time data', 'Routing'],
    description:
      'Gaming website displaying dynamic match data, sports categories, and routed views optimised for performance.',
  },
]

export default function Projects() {
  return (
    <SectionShell id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-slate-950/95 p-5 shadow-soft-sm hover:border-primary-400/80 hover:bg-slate-900 transition-colors"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
            whileHover={{ y: -4, scale: 1.01 }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-50">{project.name}</h3>
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-primary-300 group-hover:text-primary-200">
                  View live →
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-400">{project.role}</p>
              <p className="mt-3 text-sm text-slate-200">{project.description}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-800/80 px-2.5 py-1 text-[0.7rem] text-slate-200 group-hover:bg-primary-500/30 group-hover:text-primary-50 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </SectionShell>
  )
}

