import { createFileRoute } from '@tanstack/react-router'
import { Calculator, Leaf, ShieldCheck, Bug, Copy, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { calculateQuantity, calculateQuote, rateOptions, type RateUnit } from '../lib/treatment-calculator'

export const Route = createFileRoute('/lawn-calculator')({
  head: () => ({ meta: [
    { title: 'Lawn Application & Quote Calculator | Lawn Lad Co.' },
    { name: 'description', content: 'Calculate fertiliser, herbicide and insecticide quantities from your product label and estimate the cost of a lawn treatment. Free Australian lawn care tool.' },
  ] }),
  component: LawnCalculatorPage,
})

const categories = [
  { name: 'Fertiliser', icon: Leaf },
  { name: 'Herbicide', icon: ShieldCheck },
  { name: 'Insecticide', icon: Bug },
] as const

const empty = {
  area: '', product: '', rate: '', carrier: '', packSize: '', packPrice: '',
  hours: '', hourly: '', fixed: '', markup: '',
}

const money = (n: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(n)
const quantity = (n: number, unit: string) => {
  const useSmall = n < 1 && (unit === 'kg' || unit === 'L')
  return new Intl.NumberFormat('en-AU', { maximumSignificantDigits: 6 }).format(useSmall ? n * 1000 : n) + ' ' + (useSmall ? (unit === 'kg' ? 'g' : 'mL') : unit)
}
const inputClass = 'mt-2 w-full min-h-12 rounded-lg border border-[#173f27]/25 bg-[#faf9f5] px-3 py-2 text-base text-[#122117] outline-none focus:border-[#2e6740] focus:ring-2 focus:ring-[#2e6740]/25'

type NumberFieldProps = {
  label: string; id: string; value: string; onChange: (value: string) => void; placeholder?: string; hint?: string;
}

function NumberField({ label, id, value, onChange, placeholder, hint }: NumberFieldProps) {
  return <label htmlFor={id} className="block text-sm font-bold text-[#122117]">
    {label}
    <input id={id} type="number" inputMode="decimal" min="0" step="any" className={inputClass}
      value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-describedby={hint ? id + '-hint' : undefined}/>
    {hint && <span id={id + '-hint'} className="mt-1 block text-sm font-normal text-[#58655d]">{hint}</span>}
  </label>
}

function LawnCalculatorPage() {
  const [category, setCategory] = useState<typeof categories[number]['name']>('Fertiliser')
  const [unit, setUnit] = useState<RateUnit>('kg/100m2')
  const [fields, setFields] = useState(empty)
  const [copyState, setCopyState] = useState('')
  const update = (key: keyof typeof empty, value: string) => {
    setFields(current => ({ ...current, [key]: value }))
    setCopyState('')
  }
  const selectedRate = rateOptions.find(option => option.value === unit)!
  const result = calculateQuantity(fields.area, fields.rate, unit, fields.carrier)
  const quote = result ? calculateQuote(result.amount, fields.packSize, fields.packPrice, fields.hours, fields.hourly, fields.fixed, fields.markup) : null
  const quoteStarted = [fields.packSize, fields.packPrice, fields.hours, fields.hourly, fields.fixed, fields.markup].some(v => v.trim())
  const summary = result ? [
    'Lawn Lad Co. – treatment calculator enquiry',
    'Category: ' + category,
    'Product: ' + (fields.product.trim() || 'Not specified'),
    'Lawn area: ' + quantity(result.area, 'm²'),
    'Entered label rate: ' + result.rate + ' ' + result.rateLabel,
    'Calculated product quantity: ' + quantity(result.amount, result.unit),
    ...(result.water !== null ? ['Entered spray volume: ' + quantity(result.water, 'L') + ' water'] : []),
    ...(quote ? ['Estimated material used: ' + money(quote.material), 'User-entered estimated treatment total: ' + money(quote.total)] : []),
    'Estimate only; subject to product-label, site and professional assessment.',
  ].join('\n') : ''

  const copyEstimate = async () => {
    try { await navigator.clipboard.writeText(summary); setCopyState('Copied to clipboard.') }
    catch { setCopyState('Could not copy automatically. You can select the summary below and copy it.') }
  }
  const prepareQuote = () => {
    if (summary) {
      try { sessionStorage.setItem('lawnlad-treatment-enquiry', summary) } catch { /* The contact form remains accessible without storage. */ }
    }
  }
  const reset = () => { setFields(empty); setCategory('Fertiliser'); setUnit('kg/100m2'); setCopyState('') }

  return (
    <main className="min-h-screen bg-[#faf9f5] text-[#122117]">
      <header className="bg-[#0c2919] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" aria-label="Lawn Lad Co. home"><img src="/images/lawn-lad-co-logo.webp" alt="Lawn Lad Co." className="h-16 w-auto"/></a>
          <nav aria-label="Calculator navigation" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold">
            <a href="/">Home</a><a href="/lawn-guide">LawnGuide</a><a href="/lawn-calculator" className="text-[#efcc73]" aria-current="page">Calculator</a><a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <section className="bg-[#0c2919] px-5 pb-14 pt-8 text-white sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#efcc73]"><Calculator size={20}/> Free lawn care tool</div>
          <h1 className="mt-4 max-w-4xl font-[Manrope] text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-6xl">Lawn application &amp; quote calculator</h1>
          <p className="mt-4 max-w-3xl text-lg leading-7 text-white/80">Measure what you need before you treat. Calculate the quantity of product for your lawn and estimate the cost of the application.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 rounded-xl border border-[#173f27]/20 bg-[#f3f0e8] p-4 text-sm leading-6 sm:p-5">
          <strong>Always use your current Australian product label.</strong> This tool performs arithmetic using your entered rate, not product or pest recommendations. Confirm the product is suitable for your turf and target, and follow all label directions, precautions and applicable requirements. Do not apply on the basis of the estimate alone.
        </div>
        <div className="grid items-start gap-7 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-[#173f27]/15 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="application-title">
              <h2 id="application-title" className="font-[Manrope] text-2xl font-extrabold tracking-tight">Application quantity</h2>
              <fieldset className="mt-6">
                <legend className="text-sm font-bold">Treatment type</legend>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {categories.map(({name, icon: Icon}) => <label key={name} className={'flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-bold ' + (category === name ? 'border-[#173f27] bg-[#173f27] text-white' : 'border-[#173f27]/20 bg-[#faf9f5] text-[#122117]')}>
                    <input type="radio" name="category" value={name} checked={category === name} onChange={() => { setCategory(name); setFields(current => ({ ...current, product: '', rate: '', carrier: '', packSize: '', packPrice: '' })); setCopyState('') }} className="h-4 w-4 accent-[#d6ac47]"/><Icon size={18}/>{name}
                  </label>)}
                </div>
              </fieldset>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <NumberField id="area" label="Lawn area (m²)" value={fields.area} onChange={v => update('area', v)} placeholder="e.g. 500"/>
                <label htmlFor="product" className="block text-sm font-bold">Product name (optional)<input id="product" value={fields.product} maxLength={100} onChange={e => update('product', e.target.value)} className={inputClass} placeholder="Enter product name"/></label>
                <NumberField id="rate" label="Application rate from label" value={fields.rate} onChange={v => update('rate', v)} placeholder="Enter label rate"/>
                <label htmlFor="rate-unit" className="block text-sm font-bold">Label rate unit<select id="rate-unit" value={unit} onChange={e => { setUnit(e.target.value as RateUnit); setFields(current => ({ ...current, rate: '', carrier: '', packSize: '', packPrice: '' })); setCopyState('') }} className={inputClass}>
                  <optgroup label="Granular / solid">{rateOptions.filter(o => o.kind === 'kg').map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>
                  <optgroup label="Liquid">{rateOptions.filter(o => o.kind === 'L').map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>
                </select></label>
                {unit === 'ml/l' && <div className="sm:col-span-2"><NumberField id="carrier" label="Calibrated water volume (L per 100 m²)" value={fields.carrier} onChange={v => update('carrier', v)} hint="Enter the label-compatible, calibrated spray volume. Do not guess the volume." placeholder="Enter water volume"/></div>}
              </div>
            </section>
            <section className="rounded-2xl border border-[#173f27]/15 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="cost-title">
              <h2 id="cost-title" className="font-[Manrope] text-2xl font-extrabold tracking-tight">Treatment cost estimate</h2>
              <p className="mt-2 text-sm leading-6 text-[#58655d]">Optional: enter purchase costs and your own service charges. All amounts are AUD; these are not Lawn Lad Co.'s published service prices.</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <NumberField id="pack-size" label={'Pack size (' + selectedRate.kind + ')'} value={fields.packSize} onChange={v => update('packSize', v)} placeholder={selectedRate.kind === 'kg' ? 'e.g. 10' : 'e.g. 1'}/>
                <NumberField id="pack-price" label="Pack price ($)" value={fields.packPrice} onChange={v => update('packPrice', v)} placeholder="Enter price"/>
                <NumberField id="hours" label="Labour time (hours)" value={fields.hours} onChange={v => update('hours', v)} placeholder="Optional"/>
                <NumberField id="hourly" label="Labour rate ($/hour)" value={fields.hourly} onChange={v => update('hourly', v)} placeholder="Optional"/>
                <NumberField id="fixed" label="Travel / other costs ($)" value={fields.fixed} onChange={v => update('fixed', v)} placeholder="Optional"/>
                <NumberField id="markup" label="Markup on total cost (%)" value={fields.markup} onChange={v => update('markup', v)} placeholder="Optional"/>
              </div>
              <p className="mt-4 text-sm leading-6 text-[#58655d]">The treatment estimate charges for product used, not the full packs purchased. Include GST in your inputs if applicable; no extra tax is calculated.</p>
            </section>
          </div>
          <aside className="rounded-2xl bg-[#173f27] p-5 text-white shadow-lg sm:p-7 lg:sticky lg:top-6">
            <h2 className="font-[Manrope] text-2xl font-extrabold">Your results</h2>
            <div className="mt-5 rounded-xl border border-white/20 bg-[#0c2919] p-5" aria-live="polite">
              <p className="text-sm font-bold text-[#efcc73]">Product required</p>
              <p className="mt-2 break-words font-[Manrope] text-4xl font-extrabold tracking-tight">{result ? quantity(result.amount, result.unit) : '—'}</p>
              <p className="mt-2 text-sm text-white/75">{result ? 'For ' + quantity(result.area, 'm²') + ' at your entered rate' : 'Enter lawn area and a positive label rate to calculate.'}</p>
              {result && result.water !== null && <p className="mt-2 text-sm text-white/80">Calculated water volume: {quantity(result.water, 'L')}</p>}
            </div>
            <div className="mt-6 space-y-3 text-sm" aria-live="polite">
              {quote ? <>
                <div className="flex justify-between gap-3"><span className="text-white/80">Product used</span><strong>{money(quote.material)}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-white/80">Labour</span><strong>{money(quote.labour)}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-white/80">Travel / other</span><strong>{money(quote.fixed)}</strong></div>
                <div className="flex justify-between gap-3"><span className="text-white/80">Markup</span><strong>{money(quote.markupAmount)}</strong></div>
                <div className="border-t border-white/25 pt-4"><p className="text-[#efcc73]">Estimated treatment total</p><p className="mt-1 break-words font-[Manrope] text-4xl font-extrabold">{money(quote.total)}</p></div>
                <div className="rounded-lg border border-white/20 p-3 text-white/85"><strong>Buying product from scratch:</strong> {quote.packs} full pack{quote.packs !== 1 ? 's' : ''} · {money(quote.purchase)} upfront. This is separate from the treatment total.</div>
              </> : <p className="leading-6 text-white/80">{quoteStarted ? 'Complete valid pack size and price fields. Enter both labour fields, or leave both blank; other costs must be non-negative.' : 'Enter pack size and price to estimate material cost and total treatment cost.'}</p>}
            </div>
            <a href="/#contact" onClick={prepareQuote} className="button button--gold mt-7 w-full">Request a Lawn Lad Co. quote</a>
            {result && <button type="button" onClick={copyEstimate} className="button button--ghost mt-3 w-full"><Copy size={17}/> Copy estimate</button>}
            {copyState && <p role="status" className="mt-3 text-sm text-white/90">{copyState}</p>}
            {copyState.startsWith('Could not') && <textarea readOnly value={summary} aria-label="Estimate summary" className="mt-3 w-full rounded-lg bg-white p-3 text-sm text-[#122117]" rows={6}/>}
            <button type="button" onClick={reset} className="mt-4 w-full rounded-lg border border-white/25 px-3 py-2 text-sm font-bold text-white hover:bg-white/10">Clear calculator</button>
            <p className="mt-5 flex items-start gap-2 text-sm leading-5 text-white/75"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#efcc73]"/> No account needed. Your inputs stay in this browser unless you choose to request a quote.</p>
          </aside>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#173f27]/15 bg-[#f3f0e8] p-5">
          <div><h3 className="font-[Manrope] text-xl font-extrabold">Not sure what your lawn needs?</h3><p className="mt-1 text-sm text-[#58655d]">Start with the free LawnGuide or get professional help with your turf.</p></div>
          <a href="/lawn-guide" className="button button--outline">Read LawnGuide</a>
        </div>
      </section>
      <footer className="bg-[#071a10] px-5 py-7 text-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm"><a href="/">Lawn Lad Co. home</a><a href="/#contact">Contact Lawn Lad Co.</a><span>Good lawns. Done properly.</span></div></footer>
    </main>
  )
}
