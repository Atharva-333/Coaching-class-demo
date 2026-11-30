import Reveal from './Reveal'

const testimonials = [
  {
    quote:
      'My daughter went from dreading math to actually enjoying it. The mentors explain things two or three different ways until it clicks.',
    name: 'Meera Shah',
    role: 'Parent, Grade 9 student',
  },
  {
    quote:
      'The mock tests here are the closest thing to the real exam. I walked in feeling prepared instead of panicking.',
    name: 'Kabir Mehta',
    role: 'Grade 12 · JEE aspirant',
  },
  {
    quote:
      'Small batches made all the difference — I could ask questions I would never have asked in a lecture hall of 200.',
    name: 'Ananya Iyer',
    role: 'Grade 10 student',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-surface-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-ink font-display">What families say</h2>
            <p className="mt-3 text-ink-2">
              Real feedback from students and parents who've been through the program.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
            <figure
              className="bg-surface border border-line rounded-xl p-6 flex flex-col"
            >
              <div className="text-amber-400 text-lg tracking-widest mb-3">★★★★★</div>
              <blockquote className="text-ink-2 text-sm leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-line">
                <p className="font-semibold text-ink text-sm">{t.name}</p>
                <p className="text-xs text-ink-3">{t.role}</p>
              </figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
