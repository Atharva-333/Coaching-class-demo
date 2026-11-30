import { useState } from 'react'
import Reveal from './Reveal'
import { sendDemoRequest } from '../email'

const inputCls =
  'w-full border border-line rounded-lg px-4 py-2.5 text-sm bg-surface text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-brand-ring'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value || 'Not provided',
      program: form.program.value,
      message: form.message.value || 'No message',
      reply_to: form.email.value,
    }

    setStatus('sending')
    try {
      await sendDemoRequest(data)
      setStatus('sent')
      form.reset()
    } catch (err) {
      console.error('Failed to send demo request:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl overflow-hidden grid md:grid-cols-2">
          <div className="p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold font-display">Book your free demo class</h2>
            <p className="mt-4 text-indigo-100 leading-relaxed">
              Fill in the form and we'll call you within 24 hours to schedule a trial session
              in the batch that suits your goals.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-indigo-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-indigo-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                admissions@ajeyaclasses.edu
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-indigo-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                12 Knowledge Park, Sector 21, Gurugram
              </li>
            </ul>
          </div>

          <div className="p-8 md:p-12 bg-surface">
            {status === 'sent' ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-ink">Request received!</h3>
                <p className="mt-2 text-sm text-ink-2">
                  Thanks for your interest. Our team will reach out shortly to confirm your demo slot.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-semibold text-brand hover:text-brand-hover"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Parent / student name"
                    className={inputCls}
                  />
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="Phone number"
                    className={inputCls}
                  />
                </div>
                <input
                  name="email"
                  type="email"
                  placeholder="Email (optional)"
                  className={inputCls}
                />
                <select
                  required
                  name="program"
                  defaultValue=""
                  className={`${inputCls} text-ink-2`}
                >
                  <option value="" disabled>
                    Interested in
                  </option>
                  <option>School Academics</option>
                  <option>Competitive Exams</option>
                  <option>Career & Skills</option>
                  <option>Foundation Courses</option>
                </select>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Anything we should know? (grade, goals, preferred timing)"
                  className={`${inputCls} resize-none`}
                ></textarea>
                {status === 'error' && (
                  <p className="text-sm text-red-600">
                    Something went wrong sending your request. Please try again or call us directly.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-brand text-on-brand font-semibold py-3 rounded-lg hover:bg-brand-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending…' : 'Request Demo Class'}
                </button>
                <p className="text-xs text-ink-3 text-center">
                  No spam, ever. Just a call to schedule your demo.
                </p>
              </form>
            )}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
