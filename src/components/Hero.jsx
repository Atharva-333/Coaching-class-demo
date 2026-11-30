import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-br from-brand-soft via-surface to-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-soft-ink bg-brand-soft px-3 py-1 rounded-full mb-6">
              Admissions open for 2027 batch
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display font-extrabold text-ink leading-[0.95] tracking-tight">
              <span className="block text-5xl md:text-7xl">Ajeya</span>
              <span className="block text-5xl md:text-7xl text-brand">Classes</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-lg text-ink-2 leading-relaxed max-w-md">
              Personalized coaching across academics, competitive exams, and career skills —
              with small batches and mentors who actually know your name.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-brand text-on-brand font-semibold px-6 py-3 rounded-lg hover:bg-brand-hover transition-colors"
              >
                Book a Free Demo Class
              </a>
              <a
                href="#programs"
                className="border border-line text-ink-2 font-semibold px-6 py-3 rounded-lg hover:bg-surface-alt transition-colors"
              >
                Explore Programs
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex gap-8 text-sm">
              <div>
                <p className="text-2xl font-bold text-ink">2,400+</p>
                <p className="text-ink-3">Students coached</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ink">15+</p>
                <p className="text-ink-3">Expert mentors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ink">92%</p>
                <p className="text-ink-3">Goal success rate</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250} className="relative">
          <div className="bg-surface rounded-2xl shadow-xl border border-line p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-brand-soft flex items-center justify-center text-brand-soft-ink font-bold">
                AR
              </div>
              <div>
                <p className="font-semibold text-ink">Aarav R.</p>
                <p className="text-xs text-ink-3">Grade 11 · Mathematics batch</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Algebra mastery', value: 88 },
                { label: 'Calculus', value: 74 },
                { label: 'Mock test score', value: 91 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-ink-2">{item.label}</span>
                    <span className="font-semibold text-ink">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-line rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full"
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-line flex items-center justify-between text-sm">
              <span className="text-ink-3">Next demo class</span>
              <span className="font-semibold text-emerald-600">Tomorrow · 5:00 PM</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg hidden md:block animate-float">
            +18% avg. score improvement
          </div>
        </Reveal>
      </div>
    </section>
  )
}
