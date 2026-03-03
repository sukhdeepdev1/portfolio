import SectionShell from '../components/layout/SectionShell'

export default function About() {
  return (
    <SectionShell id="about" eyebrow="About" title="A bit about me">
      <p className="text-[0.98rem] leading-relaxed">
        I&apos;m a front-end developer specialising in{' '}
        <span className="font-semibold text-primary-200">React.js</span> and modern UI libraries.
        Over the last few years I&apos;ve worked on dashboards and customer-facing products across
        healthcare, insurance, and gaming, with a focus on accessibility, performance, and clean
        component architecture.
      </p>
      <p className="text-[0.98rem] leading-relaxed">
        I enjoy turning complex requirements into intuitive interfaces, reusing design system
        primitives, and collaborating closely with designers and backend engineers. I&apos;m
        comfortable working end-to-end on the front end: from wireframes and responsive layouts to
        API integrations, routing, and state management.
      </p>
      <p className="text-[0.98rem] leading-relaxed">
        Outside of project work, I like sharpening my JavaScript and TypeScript fundamentals,
        keeping up with React ecosystem best practices, and solving logic challenges that improve
        how I think about code structure and problem solving.
      </p>
    </SectionShell>
  )
}

