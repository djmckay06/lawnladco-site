import SiteHeader from '../components/SiteHeader'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  ArrowRight,
  BatteryCharging,
  BarChart3,
  CheckCircle2,
  Leaf,
  Mail,
  Phone,
  ShieldCheck,
  Sun,
  Tractor,
  Zap,
} from 'lucide-react'

export const Route = createFileRoute('/green-fleet')({
  head: () => ({
    meta: [
      { title: 'Green Fleet Project | Lawn Lad Co.' },
      {
        name: 'description',
        content:
          'Follow Lawn Lad Co.’s Green Fleet Project: a youth-led transition toward battery-electric lawn care, solar-assisted mobile charging and measurable operating data.',
      },
    ],
  }),
  component: GreenFleetPage,
})

const projectItems = [
  {
    icon: Tractor,
    title: '80V mowing',
    text: 'The proposed anchor machine is the RYOBI 80V HP 54” ZT Ride-On Mower, selected to bring serious battery-electric capability into day-to-day lawn-care work.',
  },
  {
    icon: Sun,
    title: 'Solar-assisted charging',
    text: 'A purpose-built enclosed trailer is planned with roof-mounted solar generation and professionally designed charging infrastructure.',
  },
  {
    icon: BatteryCharging,
    title: 'Mobile energy storage',
    text: 'Stationary battery storage would buffer solar generation and support charging of the mower and handheld battery fleet between jobs.',
  },
  {
    icon: BarChart3,
    title: 'Measured, not guessed',
    text: 'The project will track machine hours, jobs completed, charging energy, solar contribution and operating outcomes so progress can be backed by real data.',
  },
]

const partnerBenefits = [
  'Real-world regional product use in an operating lawn-care business',
  'Documented mower hours, charging energy and project progress',
  'Partner recognition on the Green Fleet project, trailer and agreed content',
  'A youth-enterprise story connecting practical work, technology and sustainability',
]

type EnergyInputs = {
  hours: string
  weeks: string
  petrolPrice: string
  petrolRate: string
  electricityPrice: string
  electricityRate: string
}

const initialEnergyInputs: EnergyInputs = {
  hours: '15',
  weeks: '48',
  petrolPrice: '1.90',
  petrolRate: '1.4',
  electricityPrice: '0.30',
  electricityRate: '1.595',
}

const energyFields: { key: keyof EnergyInputs; label: string; step: string; max: number }[] = [
  { key: 'hours', label: 'Mowing hours per week', step: '0.5', max: 168 },
  { key: 'weeks', label: 'Working weeks per year', step: '1', max: 52 },
  { key: 'petrolPrice', label: 'Petrol price (A$/L)', step: '0.01', max: 100 },
  { key: 'petrolRate', label: 'Petrol use (L/hour)', step: '0.1', max: 100 },
  { key: 'electricityPrice', label: 'Electricity price (A$/kWh)', step: '0.01', max: 100 },
  { key: 'electricityRate', label: 'Electricity from socket (kWh/hour of mowing)', step: '0.001', max: 100 },
]

function EnergyCalculator() {
  const [inputs, setInputs] = useState<EnergyInputs>(initialEnergyInputs)
  const valid = energyFields.every(({ key, max }) => inputs[key].trim() !== '' && Number.isFinite(Number(inputs[key])) && Number(inputs[key]) >= 0 && Number(inputs[key]) <= max)
  const annualHours = Number(inputs.hours) * Number(inputs.weeks)
  const petrol = annualHours * Number(inputs.petrolPrice) * Number(inputs.petrolRate)
  const electric = annualHours * Number(inputs.electricityPrice) * Number(inputs.electricityRate)
  const difference = petrol - electric
  const maxCost = Math.max(petrol, electric, 1)
  const currency = (amount: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(amount)

  return (
    <div className="rounded-3xl border border-[#173f27]/15 bg-white p-5 shadow-[0_18px_55px_rgba(12,41,25,.07)] sm:p-8">
      <h3 className="font-[Manrope] text-2xl font-extrabold">Petrol vs electric</h3>
      <p className="mb-5 mt-2 text-sm text-[#5f6962]">Change any of the example values below.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {energyFields.map(({ key, label, step, max }) => (
          <label key={key} className="grid content-start gap-2 text-sm font-semibold text-[#173f27]">
            {label}
            <input type="number" min="0" max={max} step={step} inputMode="decimal" value={inputs[key]} onChange={event => setInputs(current => ({ ...current, [key]: event.target.value }))} className="min-w-0 rounded-lg border border-[#173f27]/25 bg-[#faf9f5] px-3 py-2.5 text-base text-[#122117] outline-offset-2 focus-visible:outline-[#2e6740]" />
          </label>
        ))}
      </div>
      <button type="button" onClick={() => setInputs(initialEnergyInputs)} className="mt-4 text-sm font-bold text-[#2e6740] underline underline-offset-4">Reset example values</button>
      <div className="mt-6 border-t border-[#173f27]/15 pt-5" aria-live="polite">
        {!valid ? <p className="text-sm font-semibold text-[#8b361e]">Enter a valid non-negative value for every field within its allowed range.</p> : (
          <>
            <p className="text-sm font-bold text-[#5f6962]">Estimated annual energy costs</p>
            {[{ label: 'Petrol', value: petrol, colour: 'bg-[#8a8e85]' }, { label: 'Electric', value: electric, colour: 'bg-[#2e6740]' }].map(item => (
              <div key={item.label} className="mt-4">
                <div className="flex items-center justify-between gap-2 text-sm font-semibold">
                  <span>{item.label}</span><span>{currency(item.value)}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#e8e9e3]" aria-hidden="true"><div className={`h-full rounded-full ${item.colour}`} style={{ width: `${item.value / maxCost * 100}%` }} /></div>
              </div>
            ))}
            <div className="mt-6 rounded-xl bg-[#f3f0e8] p-4">
              <p className="text-sm font-semibold text-[#5f6962]">{difference >= 0 ? 'Estimated electric energy savings per year' : 'Estimated extra electric energy cost per year'}</p>
              <p className="mt-1 font-[Manrope] text-3xl font-extrabold text-[#173f27]">{currency(Math.abs(difference))}</p>
              {petrol > 0 && <p className="mt-1 text-sm text-[#5f6962]">{(Math.abs(difference) / petrol * 100).toFixed(1)}% {difference >= 0 ? 'lower' : 'higher'} than petrol energy costs</p>}
            </div>
          </>
        )}
      </div>
      <p className="mt-5 text-xs leading-5 text-[#5f6962]">Energy only, at equal operating hours. Actual area covered and productivity may differ. Excludes purchase price, batteries, servicing, labour, solar installation and other costs. Default energy prices are illustrative, not live tariffs; use your own fuel receipts and electricity bill. Electric consumption includes charging losses in the example.</p>
    </div>
  )
}

function GreenFleetPage() {

  return (
    <main className="min-h-screen bg-[#faf9f5] text-[#122117]">
      <SiteHeader page="/green-fleet" />

      <section className="relative overflow-hidden bg-[#0c2919] text-white">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#d6ac47]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#d6ac47]/40 bg-[#d6ac47]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#efcc73]">
              <Zap size={15} />
              Lawn Lad Co. Green Fleet Project
            </div>
            <h1 className="max-w-4xl font-[Manrope] text-5xl font-extrabold leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">
              Building a smarter way to
              <span className="block text-[#d6ac47]">power lawn care.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
              A youth-led regional Queensland project exploring battery-electric mowing, solar-assisted mobile charging and measurable real-world performance.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#energy-calculator"
                className="inline-flex min-h-12 items-center gap-2 bg-[#d6ac47] px-6 text-sm font-extrabold uppercase tracking-[.08em] text-[#0c2919] transition hover:bg-[#efcc73]"
              >
                Compare energy costs <ArrowRight size={18} />
              </a>
              <a
                href="mailto:info@lawnladco.com.au?subject=Green%20Fleet%20Partnership"
                className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-6 text-sm font-extrabold uppercase tracking-[.08em] transition hover:border-[#d6ac47] hover:text-[#efcc73]"
              >
                Partner with us
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-xl rounded-[30px] border border-white/15 bg-white/[.06] p-6 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="grid grid-cols-[auto_1fr] items-center gap-5 border-b border-white/10 pb-7">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#d6ac47] text-[#0c2919]">
                  <Tractor size={34} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[.15em] text-[#efcc73]">Proposed anchor machine</span>
                  <h2 className="mt-2 font-[Manrope] text-2xl font-bold leading-tight">RYOBI 80V HP 54” ZT Ride-On Mower</h2>
                </div>
              </div>
              <div className="grid gap-4 pt-7 sm:grid-cols-2">
                <div className="rounded-2xl bg-black/15 p-5">
                  <Sun className="text-[#d6ac47]" />
                  <strong className="mt-4 block text-lg">Solar-assisted</strong>
                  <span className="mt-1 block text-sm leading-6 text-white/65">Mobile charging trailer concept</span>
                </div>
                <div className="rounded-2xl bg-black/15 p-5">
                  <BarChart3 className="text-[#d6ac47]" />
                  <strong className="mt-4 block text-lg">Data-led</strong>
                  <span className="mt-1 block text-sm leading-6 text-white/65">Track energy, hours and outcomes</span>
                </div>
              </div>
              <p className="mt-6 text-xs leading-5 text-white/50">
                Project concept. Final equipment, trailer and electrical specifications will be confirmed with qualified suppliers and installers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#f3f0e8]">
        <div className="mx-auto grid max-w-7xl gap-0 px-5 py-5 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="border-black/10 py-3 sm:border-r sm:px-6">
            <span className="block text-xs font-bold uppercase tracking-[.14em] text-[#6b746d]">Founder</span>
            <strong className="mt-1 block text-lg">Baylin McKay, 15</strong>
          </div>
          <div className="border-black/10 py-3 sm:border-r sm:px-6">
            <span className="block text-xs font-bold uppercase tracking-[.14em] text-[#6b746d]">Region</span>
            <strong className="mt-1 block text-lg">Bundaberg, Queensland</strong>
          </div>
          <div className="py-3 sm:px-6">
            <span className="block text-xs font-bold uppercase tracking-[.14em] text-[#6b746d]">Direction</span>
            <strong className="mt-1 block text-lg">Toward an electric fleet</strong>
          </div>
        </div>
      </section>

      <section id="project" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#2e6740]">The project</span>
            <h2 className="mt-4 font-[Manrope] text-4xl font-extrabold tracking-[-.045em] sm:text-5xl">
              From mower obsession to a working green fleet.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5f6962]">
              Baylin’s interest in lawn care started at four. At eight, he used Christmas savings to buy his first mower. Lawn Lad Co. is the next chapter: turning that long-running interest into a genuine service business with a plan to reduce reliance on petrol-powered equipment over time.
            </p>
            <p className="mt-5 leading-7 text-[#5f6962]">
              The Green Fleet Project is intended to combine commercial battery equipment with a professionally designed mobile energy system. The aim is practical, visible and measurable: use the equipment in real jobs, record the data and learn what works.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {projectItems.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="rounded-3xl border border-black/10 bg-white p-7 shadow-[0_18px_55px_rgba(12,41,25,.07)]">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#173f27] text-[#efcc73]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 font-[Manrope] text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#6b746d]">{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="energy-calculator" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#2e6740]">Compare operating costs</span>
            <h2 className="mt-4 font-[Manrope] text-4xl font-extrabold tracking-[-.045em] sm:text-5xl">Less fuel. Same mint finish.</h2>
            <p className="mt-5 text-lg leading-8 text-[#5f6962]">
              What could switching to electric equipment mean for a lawn care business? Explore an illustrative annual energy-cost comparison in Australian dollars, then change the inputs to match your own equipment and bills.
            </p>
            <p className="mt-4 leading-7 text-[#5f6962]">
              These are example assumptions, not measured Lawn Lad Co. results. The starting consumption rates are based on a manufacturer’s cylinder mower comparison, not our proposed ride-on mower.
            </p>
          </div>
          <EnergyCalculator />
        </div>
        <div className="mt-12 border-t border-[#173f27]/15 pt-10">
          <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#2e6740]">2027 research plan</span>
          <h2 className="mt-3 font-[Manrope] text-3xl font-extrabold tracking-[-.035em] sm:text-4xl">The Green Fleet Challenge</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#5f6962]">Our aim is to test comparable petrol and battery-powered equipment on real jobs in the Wide Bay, then share what we learn once the results are available.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Match the work', text: 'Compare similar areas, grass conditions, cut heights and finish quality. Record mowing time and area completed.' },
              { title: 'Measure the energy', text: 'Record litres of fuel, wall-socket kWh, charging wait time, battery performance and noise under comparable conditions.' },
              { title: 'Report the results', text: 'Use real cost per hour and per area, track maintenance and productivity, and estimate emissions using appropriate Australian factors.' },
            ].map(item => (
              <article key={item.title} className="rounded-2xl border border-[#173f27]/15 bg-white p-5">
                <h3 className="font-[Manrope] text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5f6962]">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-[#5f6962]">The trial is planned, not a current all-electric service. You can also explore our upcoming robotic mowing concept, <a href="/lawnbot" className="font-bold text-[#2e6740] underline underline-offset-4">LawnBot</a>.</p>
        </div>
      </section>

      <section className="bg-[#173f27] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#efcc73]">Why measure it?</span>
              <h2 className="mt-4 font-[Manrope] text-4xl font-extrabold tracking-[-.045em] sm:text-5xl">
                Better claims need better numbers.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                We do not want to call something “green” because it has a battery sticker on it. The project is designed to establish a baseline, record operating data and make future sustainability claims from evidence.
              </p>
            </div>
            <div className="grid gap-3">
              {[
                'Machine operating hours and jobs completed',
                'Charging electricity and solar contribution',
                'Battery performance across real working conditions',
                'Petrol equipment displaced where comparable',
                'Operating and maintenance observations over time',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.055] p-4">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#d6ac47]" />
                  <span className="leading-6 text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="rounded-[34px] border border-black/10 bg-[#f3f0e8] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#d6ac47] text-[#0c2919]">
                <ShieldCheck size={28} />
              </div>
              <span className="mt-6 block text-xs font-extrabold uppercase tracking-[.16em] text-[#2e6740]">Founding partners</span>
              <h2 className="mt-3 font-[Manrope] text-4xl font-extrabold tracking-[-.045em]">Help build the first fleet.</h2>
              <p className="mt-5 max-w-xl leading-7 text-[#6b746d]">
                Lawn Lad Co. is seeking equipment, renewable-energy and fabrication partners who see value in a genuine regional test bed for battery-powered lawn care.
              </p>
            </div>

            <div>
              <div className="grid gap-3">
                {partnerBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 rounded-2xl bg-white p-4">
                    <Leaf size={19} className="mt-0.5 shrink-0 text-[#2e6740]" />
                    <span className="leading-6">{benefit}</span>
                  </div>
                ))}
              </div>
              <a
                href="mailto:info@lawnladco.com.au?subject=Green%20Fleet%20Partnership"
                className="mt-6 inline-flex min-h-12 items-center gap-2 bg-[#0c2919] px-6 text-sm font-extrabold uppercase tracking-[.08em] !text-[#d6ac47] transition hover:bg-[#173f27] hover:!text-[#efcc73]"
              >
                Become a Green Fleet partner <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0c2919] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#d6ac47]">Lawn Lad Co.</span>
            <h2 className="mt-2 font-[Manrope] text-3xl font-extrabold">Good lawns. Done properly.</h2>
            <p className="mt-3 max-w-2xl text-white/60">Follow the Green Fleet project as it moves from concept to working equipment, measured data and real regional jobs.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:info@lawnladco.com.au" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-semibold hover:border-[#d6ac47]">
              <Mail size={18} /> Email us
            </a>
            <a href="tel:0431913822" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-semibold hover:border-[#d6ac47]">
              <Phone size={18} /> 0431 913 822
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#081e12] px-5 py-6 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Lawn Lad Co. · Bundaberg Region, Queensland · lawnladco.com.au
      </footer>
    </main>
  )
}
