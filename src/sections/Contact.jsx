import SectionShell from '../components/layout/SectionShell'

export default function Contact() {
  return (
    <SectionShell id="contact" eyebrow="Contact" title="Let’s work together">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)]">
        <div className="space-y-4 text-sm text-slate-300">
          <p>
            If you&apos;re looking for a React.js developer to help build or improve modern web
            interfaces, I&apos;d be happy to connect. I&apos;m open to full-time roles and
            impactful front-end projects.
          </p>
          <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-slate-900/90 p-5 text-[13px] shadow-soft-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Contact details
            </p>
            <div className="mt-3 space-y-1.5">
              <p>
                <span className="text-slate-400">Email:</span>{' '}
                <a
                  href="mailto:sukhdeep.dev@gmail.com"
                  className="font-medium text-primary-200 hover:text-primary-100"
                >
                  sukhdeep.dev@gmail.com
                </a>
              </p>
              <p>
                <span className="text-slate-400">Phone:</span>{' '}
                <a
                  href="tel:+916239360731"
                  className="font-medium text-primary-200 hover:text-primary-100"
                >
                  +91 62393 60731
                </a>
              </p>
              <p>
                <span className="text-slate-400">Location:</span>{' '}
                <span className="font-medium text-slate-100">Mohali, Punjab</span>
              </p>
            </div>
          </div>
        </div>
        <form
          className="space-y-4 rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 via-slate-950/90 to-slate-900/90 p-5 shadow-soft-sm"
          onSubmit={(e) => e.preventDefault()}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Quick message
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-medium text-slate-300">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-500/70"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-medium text-slate-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-500/70"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-500/70"
              placeholder="Briefly describe what you’d like to work on."
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-primary-500 via-sky-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-soft-lg hover:from-primary-400 hover:via-sky-400 hover:to-indigo-400 transition-all"
          >
            Send (opens email)
          </button>
          <p className="text-[11px] text-slate-500">
            This form is for demo purposes. To reach me directly, please use the email address
            above.
          </p>
        </form>
      </div>
    </SectionShell>
  )
}

