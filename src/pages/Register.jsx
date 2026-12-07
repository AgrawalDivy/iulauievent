import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowLeft, CalendarDays, Clock, Users, ChevronRight, Phone } from 'lucide-react'
import { EVENT, REGISTRATION, DESIGNATIONS, STATES, OFFICERS } from '../lib/eventData.js'

const EMPTY = {
  title: 'Mr.', fullName: '', gender: '', email: '', designation: '', department: '',
  institution: '', whatsapp: '', country: 'India', state: 'Uttar Pradesh', city: '',
  category: 'officer', consent: false,
}

const initials = (name) =>
  name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.|Er\.)\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export default function Register() {
  const [d, setD] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (k, v) => { setD((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })) }
  const selected = REGISTRATION.categories.find((c) => c.id === d.category)
  const payable = selected ? selected.fee : '—'

  const validate = () => {
    const e = {}
    const req = ['fullName', 'gender', 'email', 'designation', 'institution', 'whatsapp', 'country', 'state', 'city']
    req.forEach((k) => { if (!String(d[k]).trim()) e[k] = 'Required' })
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Enter a valid email'
    if (!d.category) e.category = 'Select a category'
    if (!d.consent) e.consent = 'Please confirm to proceed'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    console.log('Registration submitted:', d) // placeholder handler
    setDone(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const inp = (k) =>
    `w-full rounded-md border bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-[#2f6fb3] ${errors[k] ? 'border-red-400' : 'border-gray-300'}`

  return (
    <>
      <Helmet><title>Registration · {EVENT.fullName}</title></Helmet>

      {/* light geometric header band */}
      <header
        className="border-b border-gray-200 pt-28 pb-7"
        style={{
          backgroundImage: "url('/assets/texture-bw.png')",
          backgroundRepeat: 'repeat',
          backgroundPosition: 'center center',
        }}
      >
        <div className="wrap flex items-center justify-between">
          <h1 className="text-[clamp(22px,3vw,32px)] font-bold uppercase tracking-[0.2em] text-[#2a2a3a]">Registration</h1>
          <nav className="flex items-center gap-2 text-[12px] uppercase tracking-[0.1em]">
            <Link to="/" className="text-[#2f6fb3] hover:underline">Home</Link>
            <ChevronRight size={13} className="text-gray-400" />
            <span className="text-[#9a7b2e]">Registration</span>
          </nav>
        </div>
      </header>

      {done ? (
        <section className="wrap py-14 md:py-24">
          <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <CheckCircle2 className="mx-auto text-[#1a9c57]" size={52} />
            <h2 className="mt-5 font-serif text-[32px] text-navy">Registration received</h2>
            <p className="mt-3 text-[16px] text-muted">
              Thank you, {d.fullName.split(' ')[0] || 'Delegate'}. Your details for the {EVENT.fullName} have been recorded. A confirmation will follow at <b className="text-navy">{d.email}</b>.
            </p>
            <p className="mt-3 text-[13px] text-muted">(Demo: no payment is processed yet &mdash; the form is ready to connect to your chosen system.)</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn-ghost"><ArrowLeft size={16} /> Back to Home</Link>
              <button onClick={() => { setD(EMPTY); setDone(false) }} className="btn-primary">Register Another</button>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-[1100px] px-6 py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-2">

            {/* ───── LEFT: info card ───── */}
            <aside className="h-fit overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-[0_12px_35px_rgba(15,23,42,0.08)]">
              <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">Hosted By</div>
                  <div className="mt-0.5 text-[15px] font-bold text-[#1d2430]">{EVENT.hostShort}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">Convened By</div>
                  <div className="mt-0.5 text-[15px] font-bold text-[#1d2430]">Association of Indian Universities</div>
                </div>
              </div>

              {/* banner */}
              <div className="relative mx-5 overflow-hidden rounded-xl bg-[linear-gradient(135deg,#0f172a_0%,#1e1b4b_50%,#312e81_100%)] px-6 py-9 text-center text-white">
                <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)', backgroundSize: '24px 24px' }} />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#d97706]/40 bg-[#d97706]/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#fbbf24]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24] shadow-[0_0_8px_#fbbf24]" /> North Zone Meet
                  </span>
                  <h2 className="mt-4 text-[clamp(26px,4.5vw,40px)] font-extrabold leading-none tracking-wide">VC MEET 2027</h2>
                  <div className="mx-auto mt-4 h-px w-[78%] bg-[linear-gradient(90deg,transparent,rgba(217,119,6,0.7),transparent)]" />
                  <p className="mt-4 text-[12.5px] font-medium tracking-wide text-white/85">Vice Chancellors&rsquo; Meet &middot; AIU North Zone</p>
                </div>
              </div>

              {/* schedule + window */}
              <div className="mt-4 grid grid-cols-2 gap-3 px-5">
                <div className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-[#eff6ff]"><CalendarDays size={15} className="text-[#3b82f6]" /></span>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-gray-400">Event Schedule</div>
                  </div>
                  <div className="mt-2 text-[13.5px] font-bold text-[#1d2430]">{REGISTRATION.schedule}</div>
                  <div className="text-[11px] text-[#3b82f6]">{REGISTRATION.scheduleTime}</div>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-[#fef2f2]"><Clock size={15} className="text-[#ef4444]" /></span>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-gray-400">Registration Window</div>
                  </div>
                  <div className="mt-2 text-[13.5px] font-bold text-[#1d2430]">{REGISTRATION.window}</div>
                  <div className="text-[11px] font-semibold text-[#ef4444]">Hurry Up! Register Now</div>
                </div>
              </div>

              {/* registration structure */}
              <div className="px-6 pt-6">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1d2430]">Registration Structure</div>
                <div className="mt-3 space-y-2.5">
                  {REGISTRATION.categories.map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-lg border border-[#cbd5e1] border-l-[4px] border-l-[#d97706] bg-[#f8fafc] px-5 py-3.5">
                      <span className="text-[13.5px] font-medium text-[#1d2430]">{c.label}</span>
                      <span className="text-[16px] font-bold text-[#059669]">{c.fee}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* event scope */}
              <div className="px-6 pt-6">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1d2430]">Event Scope</div>
                <div className="mt-3 rounded-xl border border-[#e9d5ff] bg-[#faf5ff] p-5">
                  <div className="flex items-center gap-2 text-[#9333ea]">
                    <Users size={16} />
                    <span className="text-[13px] font-bold">Target Audience</span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-gray-600">{REGISTRATION.audience}</p>
                </div>
              </div>

              {/* coordinators */}
              <div className="mx-6 mt-6 mb-7 border-t border-gray-200 pt-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-gray-400">Contact Coordinators</div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {OFFICERS.slice(0, 2).map((o, i) => (
                    <div key={i} className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white p-2.5">
                      <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-[#fef3c7] text-[12px] font-bold text-[#b45309]">{initials(o.name)}</span>
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-bold text-[#1d2430]">{o.name}</div>
                        <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="flex items-center gap-1 text-[11px] text-[#3b82f6]"><Phone size={10} /> {o.phone}</a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* ───── RIGHT: form ───── */}
            <form onSubmit={onSubmit} noValidate>
              <p className="text-[13px] font-bold text-[#1d2430]">Note: All fields are mandatory</p>

              <div className="mt-4 space-y-3.5">
                <div className="grid grid-cols-[96px_1fr] gap-3">
                  <select value={d.title} onChange={(e) => set('title', e.target.value)} className={inp('title')}>
                    {['Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Prof.'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <div>
                    <input placeholder="Full Name" value={d.fullName} onChange={(e) => set('fullName', e.target.value)} className={inp('fullName')} />
                    {errors.fullName && <p className="mt-1 text-[12px] text-red-500">{errors.fullName}</p>}
                  </div>
                </div>

                <select value={d.gender} onChange={(e) => set('gender', e.target.value)} className={`${inp('gender')} ${!d.gender ? 'text-gray-400' : ''}`}>
                  <option value="">Gender</option>
                  {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => <option key={g} value={g} className="text-ink">{g}</option>)}
                </select>
                {errors.gender && <p className="-mt-2 text-[12px] text-red-500">{errors.gender}</p>}

                <input type="email" placeholder="Email" value={d.email} onChange={(e) => set('email', e.target.value)} className={inp('email')} />
                {errors.email && <p className="-mt-2 text-[12px] text-red-500">{errors.email}</p>}

                <select value={d.designation} onChange={(e) => set('designation', e.target.value)} className={`${inp('designation')} ${!d.designation ? 'text-gray-400' : ''}`}>
                  <option value="">-- Select Designation --</option>
                  {DESIGNATIONS.map((x) => <option key={x} value={x} className="text-ink">{x}</option>)}
                </select>
                {errors.designation && <p className="-mt-2 text-[12px] text-red-500">{errors.designation}</p>}

                <input placeholder="Department Name" value={d.department} onChange={(e) => set('department', e.target.value)} className={inp('department')} />

                <input placeholder="Institution/College/University Name" value={d.institution} onChange={(e) => set('institution', e.target.value)} className={inp('institution')} />
                {errors.institution && <p className="-mt-2 text-[12px] text-red-500">{errors.institution}</p>}

                <input placeholder="Whatsapp/Telegram Number" value={d.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} className={inp('whatsapp')} />
                {errors.whatsapp && <p className="-mt-2 text-[12px] text-red-500">{errors.whatsapp}</p>}

                <select value={d.country} onChange={(e) => set('country', e.target.value)} className={inp('country')}>
                  {['India', 'Other'].map((c) => <option key={c}>{c}</option>)}
                </select>

                <select value={d.state} onChange={(e) => set('state', e.target.value)} className={inp('state')}>
                  {STATES.map((s) => <option key={s}>{s}</option>)}
                </select>

                <input placeholder="City" value={d.city} onChange={(e) => set('city', e.target.value)} className={inp('city')} />
                {errors.city && <p className="-mt-2 text-[12px] text-red-500">{errors.city}</p>}
              </div>

              {/* choose category */}
              <div className="mt-7">
                <div className="text-[14px] font-bold text-[#1d2430]">Choose Category</div>
                <div className="mt-3 space-y-2.5">
                  {REGISTRATION.categories.map((c) => (
                    <label key={c.id} className={`flex cursor-pointer items-center justify-between rounded-md border px-5 py-3.5 transition ${d.category === c.id ? 'border-[#2f6fb3] bg-[#f3f8fd]' : 'border-gray-200 bg-white'}`}>
                      <span className="flex items-center gap-3">
                        <input type="radio" name="category" checked={d.category === c.id} onChange={() => set('category', c.id)} className="h-4 w-4 accent-[#2f6fb3]" />
                        <span className="text-[14px] text-[#1d2430]">{c.label}</span>
                      </span>
                      <span className="text-[16px] font-bold text-[#1a9c57]">{c.fee}</span>
                    </label>
                  ))}
                </div>
                {errors.category && <p className="mt-1 text-[12px] text-red-500">{errors.category}</p>}
                <div className="mt-5 text-center text-[16px] font-bold text-[#1d2430]">Payable Amount: <span>{payable}</span></div>
              </div>

              {/* consent */}
              <label className="mt-5 flex cursor-pointer items-start gap-2.5">
                <input type="checkbox" checked={d.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#2f6fb3]" />
                <span className="text-[12.5px] leading-relaxed text-[#c0392b]">
                  I confirm that I have verified the details and they are correct for future registration and payment tracking.
                </span>
              </label>
              {errors.consent && <p className="mt-1 text-[12px] text-red-500">{errors.consent}</p>}

              {/* button */}
              <div className="mt-6 text-center">
                <button type="submit" className="rounded-md bg-[#5b8fc7] px-8 py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#2f6fb3]">
                  Proceed &amp; Pay
                </button>
                <p className="mt-3 text-[11px] text-gray-400">Fees indicative; no online payment is processed in this demo.</p>
              </div>
            </form>
          </div>
        </section>
      )}
    </>
  )
}
