import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Bot, Brain, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'

export const Route = createFileRoute('/lawnbot')({
  head: () => ({
    meta: [
      { title: 'LawnBot | Coming Soon | Lawn Lad Co.' },
      { name: 'description', content: 'Register your interest in LawnBot, our planned robotic mowing subscription for Bargara, Innes Park and Headlands.' },
    ],
  }),
  component: LawnBotPage,
})

function LawnBotPage() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  async function submitInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => { if (typeof value === 'string') body.append(key, value) })
    setStatus('submitting')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error('Unable to submit')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9f5] text-[#122117]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c2919] text-white shadow-lg">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a href="/" aria-label="Lawn Lad Co. home"><img src="/images/lawn-lad-co-logo.webp" alt="Lawn Lad Co." className="h-14 w-auto" width="120" height="104" /></a>
          <nav aria-label="Primary navigation" className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[.1em]">
            <a href="/" className="inline-flex items-center gap-2 hover:text-[#efcc73]"><ArrowLeft size={15} /> Home</a>
            <a href="/lawnbrain" className="hover:text-[#efcc73]">LawnBrain</a>
            <a href="/lawn-guide" className="hover:text-[#efcc73]">LawnGuide</a>
            <a href="/lawnbot" aria-current="page" className="text-[#efcc73]">LawnBot</a>
          </nav>
        </div>
      </header>
      <section id="lawnbot" aria-labelledby="lawnbot-title" className="relative scroll-mt-24 overflow-hidden border-y border-[#d6ac47]/30 bg-[#0c2919] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:58px_58px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6ac47]/40 bg-[#d6ac47]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.12em] text-[#efcc73]"><Bot size={17} /> Coming soon · Planned for 2027</div>
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[.16em] text-[#efcc73]">LawnBot by Lawn Lad Co.</p>
            <h2 id="lawnbot-title" className="font-[Manrope] text-5xl font-extrabold leading-[1] tracking-[-.055em] sm:text-6xl">Your lawn. Our robot.<span className="mt-2 block text-[#d6ac47]">Your weekends back.</span></h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">Meet LawnBot, our next generation of intelligent lawn care. We are developing a robotic mowing subscription that brings automated mowing, professional support and LawnBrain lawn health insights together.</p>
            <p className="mt-4 text-white/65">No mower to buy. No fuel for the robot. More time to enjoy your lawn.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#interest" className="button button--gold">Register your interest <ArrowRight size={18} /></a>
              <a href="/lawnbrain" className="button button--ghost">Explore LawnBrain <Brain size={18} /></a>
            </div>
            <p className="mt-5 text-sm text-white/60">Planned initial rollout: Bargara, Innes Park and Headlands. Registering is free, with no payment or commitment required.</p>
          </div>
          <div className="rounded-[30px] border border-white/15 bg-white/[.06] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div><p className="text-xs font-bold uppercase tracking-[.14em] text-[#efcc73]">The future of mowing</p><h3 className="mt-2 text-3xl font-extrabold">LawnBot</h3><p className="mt-1 text-sm text-white/60">Designed to work alongside LawnBrain</p></div>
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#d6ac47] text-[#0c2919]"><Bot size={36} /></div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ['01', 'Robot supplied', 'Equipment and site setup'],
                ['02', 'Smarter mowing', 'Battery-powered automated cuts'],
                ['03', 'Ongoing care', 'Servicing and technical support'],
                ['04', 'LawnBrain insights', 'Optional lawn health and care plans'],
              ].map(([number, title, detail]) => (
                <div key={number} className="rounded-2xl border border-white/10 bg-black/15 p-5">
                  <span className="text-xs font-black tracking-[.16em] text-[#d6ac47]">{number}</span>
                  <strong className="mt-3 block text-lg">{title}</strong>
                  <p className="mt-1 text-sm text-white/60">{detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-2xl border border-[#d6ac47]/25 bg-[#d6ac47]/10 p-4 text-sm text-white/75">LawnBrain thinks. LawnBot mows. Lawn Lad Co. delivers.</p>
            <p className="mt-3 text-xs leading-5 text-white/55">Concept features only. Packages, pricing, lawn eligibility and launch timing will be confirmed before bookings open.</p>
          </div>
        </div>
      </section>


      <section id="interest" className="scroll-mt-24">
        <div className="quote-section">
          <div className="quote-section__intro">
            <span className="section-kicker">Early access · LawnBot</span>
            <h2>Be first in line for <em>smarter mowing.</em></h2>
            <p>Tell us a little about your property. We will contact you as the LawnBot pilot develops. Registration is free and does not commit you to a subscription.</p>
            <p className="mt-4">Questions? Call <a href="tel:0431913822">0431 913 822</a> or email <a href="mailto:info@lawnladco.com.au">info@lawnladco.com.au</a>.</p>
          </div>
          <div className="quote-card">
            {status === 'success' ? (
              <div className="form-success" role="status"><div><CheckCircle2 /></div><span>Interest registered</span><h3>You're on our radar.</h3><p>Thanks for your interest in LawnBot. We will be in touch as the pilot develops.</p></div>
            ) : (
              <form name="quote-request" onSubmit={submitInterest}>
                <input type="hidden" name="form-name" value="quote-request" />
                <input type="hidden" name="subject" value="New LawnBot expression of interest" />
                <input type="hidden" name="service" value="LawnBot - expression of interest" />
                <div className="form-heading"><div><Bot /></div><span>LawnBot expression of interest</span></div>
                <div className="field-row">
                  <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
                  <label>Phone<input name="phone" type="tel" required placeholder="04xx xxx xxx" autoComplete="tel" /></label>
                </div>
                <label>Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
                <label>Suburb<input name="suburb" required placeholder="e.g. Bargara" autoComplete="address-level2" /></label>
                <label>Tell us about your lawn (optional)<textarea name="message" placeholder="Approximate size, slopes, access, pets or other details…" rows={4} /></label>
                {status === 'error' && <p className="form-error" role="alert">Something went wrong. Please try again or call 0431 913 822.</p>}
                <button className="button button--gold form-submit" disabled={status === 'submitting'} type="submit">{status === 'submitting' ? 'Sending request…' : 'Register my interest'} <ArrowRight size={18} /></button>
                <p className="form-fineprint"><ShieldCheck size={14} /> No payment or commitment required.</p>
              </form>
            )}
          </div>
        </div>
      </section>
      <div className="bg-[#0c2919] px-5 py-8 text-center text-sm text-white/75"><a href="/" className="inline-flex items-center gap-2 text-[#efcc73]"><ArrowLeft size={16} /> Back to Lawn Lad Co.</a><p className="mt-3">Good Lawns. Done Properly.</p></div>
    </main>
  )
}
