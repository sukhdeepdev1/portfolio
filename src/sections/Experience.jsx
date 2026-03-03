import SectionShell from '../components/layout/SectionShell'
import { motion } from 'framer-motion'

const roles = [
  {
    company: 'Zimo Technologies',
    title: 'ReactJS Developer',
    location: 'Mohali, Punjab',
    period: 'Jan 2025 – Present',
    projects: [
      {
        name: 'Oevent',
        url: 'https://oevent.net/dashboard',
        description:
          'Event management dashboard for organisers to manage events, attendees, and reporting.',
      },
      {
        name: 'Theratap',
        url: 'https://app.theratap.com/dashboard',
        description:
          'Therapy management platform with clinician dashboards and patient engagement flows.',
      },
      {
        name: 'Dental EMR',
        url: 'https://staging.iclouddental.zimotechnologies.in/auth/new-login',
        description: 'Electronic medical record solution for dental practices.',
      },
      {
        name: 'Rehab EMR',
        url: 'https://app.intelligentbh.com/inventory/facility',
        description: 'Rehabilitation EMR and inventory management system.',
      },
    ],
    bullets: [
      'Developed reusable React components and layout patterns across multiple dashboards.',
      'Implemented complex forms with validation, dynamic field behaviour, and multi-step flows.',
      'Integrated REST APIs, handled loading/error states, and ensured a smooth user experience.',
      'Collaborated with product and QA teams to refine UX and resolve front-end defects.',
    ],
  },
  {
    company: 'Softkiwi Technologies',
    title: 'ReactJS Developer',
    location: 'Gurgaon, Haryana',
    period: 'Nov 2023 – Dec 2024',
    projects: [
      {
        name: 'BIMASTREET',
        url: 'https://bimastreet.com/',
        description:
          'Insurance platform with product comparison and quote flows for multiple policy types.',
      },
      {
        name: 'SPORTSX9',
        url: 'https://sportsx9/',
        description: 'Gaming website with live match data and sports categories.',
      },
    ],
    bullets: [
      'Designed and implemented product sections such as car and bike insurance journeys.',
      'Integrated APIs for real-time data and ensured reliable error handling and edge cases.',
      'Built dynamic UI views for sports data, optimising components and state management.',
      'Worked closely with designers and backend developers to ship new features on schedule.',
    ],
  },
  {
    company: 'A2IT Software Development Company',
    title: 'Software Developer Trainee',
    location: 'Mohali, Punjab',
    period: 'Jul 2023 – Oct 2023',
    bullets: [
      'Developed an e-commerce prototype with product listing, cart, and checkout flows using HTML, CSS, and JavaScript.',
      'Solved JavaScript logic challenges, building algorithms for data manipulation and numerical computations.',
      'Built a foundation in clean markup, responsive layouts, and vanilla JavaScript problem solving.',
    ],
  },
]

export default function Experience() {
  return (
    <SectionShell id="experience" eyebrow="Experience" title="Professional experience">
      <div className="relative space-y-8 before:absolute before:left-[10px] before:top-1 before:h-full before:w-px before:bg-slate-800/70 sm:before:left-[13px]">
        {roles.map((role, index) => (
          <motion.article
            key={role.company}
            className="relative ml-8 rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-slate-950/95 p-5 shadow-soft-sm sm:ml-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
          >
            <span className="absolute left-[-27px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-primary-400 bg-slate-950 sm:left-[-30px]">
              <span className="h-2 w-2 rounded-full bg-primary-400" />
            </span>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-base font-semibold text-slate-50">
                  {role.title}{' '}
                  <span className="text-slate-400">
                    · {role.company}
                  </span>
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {role.location} · {role.period}
                </p>
              </div>
            </div>
            {role.projects && role.projects.length > 0 && (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Key projects
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {role.projects.map((project) => (
                    <motion.a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col rounded-xl border border-slate-800/80 bg-slate-950/80 px-3 py-2.5 text-sm hover:border-primary-400/80 hover:bg-slate-900/80 transition-colors"
                      whileHover={{ y: -2, scale: 1.01 }}
                    >
                      <span className="text-sm font-medium text-slate-50">
                        {project.name}
                      </span>
                      <span className="mt-0.5 text-[0.78rem] text-slate-400">
                        {project.description}
                      </span>
                      <span className="mt-1 text-[0.75rem] font-medium text-primary-300">
                        View live →
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            )}
            <ul className="mt-4 space-y-1.5 text-sm text-slate-200">
              {role.bullets.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[7px] h-[3px] w-[3px] rounded-full bg-primary-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  )
}

