import Reveal from './Reveal'

const days = [
  { day: 'Monday', slots: ['Math · Gr. 8–10', 'Physics · Gr. 11–12'] },
  { day: 'Tuesday', slots: ['Chemistry · Gr. 11–12', 'English · Gr. 6–8'] },
  { day: 'Wednesday', slots: ['Math · Gr. 11–12', 'Biology · Gr. 11–12'] },
  { day: 'Thursday', slots: ['Science · Gr. 6–8', 'Aptitude & reasoning'] },
  { day: 'Friday', slots: ['Mock tests & doubt clinic', 'Interview prep'] },
  { day: 'Saturday', slots: ['Foundation batch', 'Competitive exam intensive'] },
  { day: 'Sunday', slots: ['Weekly revision workshop', 'Parent-teacher update'] },
]

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 bg-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink font-display">Weekly schedule</h2>
            <p className="mt-3 text-ink-2">
              Batches run morning (7–9 AM) and evening (4–7 PM). Pick what fits your routine.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
        <div className="border border-line rounded-xl overflow-hidden divide-y divide-line">
          {days.map((d) => (
            <div
              key={d.day}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 px-6 py-4 hover:bg-surface-alt transition-colors"
            >
              <p className="w-28 font-semibold text-ink shrink-0">{d.day}</p>
              <div className="flex flex-wrap gap-2">
                {d.slots.map((s) => (
                  <span
                    key={s}
                    className="text-sm bg-brand-soft text-brand-soft-ink px-3 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        </Reveal>
      </div>
    </section>
  )
}
