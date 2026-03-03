import SectionShell from '../components/layout/SectionShell'

const education = [
  {
    level: 'Diploma in Computer Science / IT',
    institution: 'Technology of Institute',
    year: '2022',
    detail: 'Completed with 85%, focusing on core CS fundamentals and software development.',
  },
  {
    level: 'Senior Secondary (12th)',
    institution: 'Board of Secondary Education, Punjab',
    year: '2020',
    detail: 'Passed with 85%, emphasising science and mathematics.',
  },
  {
    level: 'Higher Secondary (10th)',
    institution: 'Board of Secondary Education, Punjab',
    year: '2018',
    detail: 'Passed with 70%.',
  },
]

export default function Education() {
  return (
    <SectionShell id="education" eyebrow="Education" title="Academic background">
      <div className="space-y-4">
        {education.map((item) => (
          <div
            key={item.level}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-800/80 bg-gradient-to-r from-slate-900/80 via-slate-950/90 to-slate-900/80 p-5 shadow-soft-sm sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-base font-semibold text-slate-50">{item.level}</p>
              <p className="text-xs text-slate-400">{item.institution}</p>
              <p className="mt-1 text-sm text-slate-200">{item.detail}</p>
            </div>
            <div className="text-right text-xs font-semibold text-primary-200">
              {item.year}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}

