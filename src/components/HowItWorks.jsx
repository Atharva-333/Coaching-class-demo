import Reveal from './Reveal'

const steps = [
  {
    title: 'Book a free demo class',
    desc: 'Pick any batch and sit in as a trial — no commitment, no paperwork.',
  },
  {
    title: 'Get a personalized plan',
    desc: 'We assess strengths and weak spots, then map a study plan around them.',
  },
  {
    title: 'Learn in small batches',
    desc: 'Maximum 15 students per batch so every doubt gets real attention.',
  },
  {
    title: 'Track progress together',
    desc: 'Weekly tests and parent updates keep everyone in the loop.',
  },
]

const features = [
  'Certified, experienced mentors',
  'Flexible morning & evening slots',
  'Study material included',
  'Doubt-clearing sessions weekly',
  'Monthly progress reports',
  'Affordable monthly fees',
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-surface-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-14 items-start">
        <Reveal>
          <div>
            <h2 className="text-3xl font-bold text-ink font-display">Simple to start, serious about results</h2>
          <p className="mt-4 text-ink-2 leading-relaxed">
            Our method is straightforward: understand the student, teach the concept, then
            verify it with practice. No gimmicks — just consistent, measurable progress.
          </p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink-2">
                <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
          </div>
        </Reveal>

        <div className="space-y-6">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-brand text-on-brand font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </div>
              <div className="bg-surface border border-line rounded-xl p-5 flex-1">
                <h3 className="font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-2">{s.desc}</p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
