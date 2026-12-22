import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, BookOpen, Download, Sprout } from 'lucide-react'

export const Route = createFileRoute('/lawn-guide')({
  head: () => ({meta: [
    { title: 'LawnGuide | Free Australian Lawn Care Guide | Lawn Lad Co.' },
    { name: 'description', content: 'Learn to grow a healthier lawn with Lawn Lad Co. Free beginner guide, practical checklist and links to LawnBrain, LawnBot and Lawn League.' },
  ]}),
  component: LawnGuidePage,
})

const chapters = [["01","Know your turf","Identify your grass before changing how you care for it. Buffalo, couch, kikuyu and zoysia have different tolerances for shade, mowing and wear.","Photograph the blades and runners; note sunny and shady areas. If unsure, use LawnBrain as a starting point."],["02","Mow for health, not just stripes","Use sharp blades, mow when the grass is dry and remove no more than roughly one third of the leaf in a routine cut. Adjust the height for your turf and season.","Raise the mowing height during heat stress. Avoid scalping an already stressed lawn."],["03","Water with purpose","Check soil moisture before watering. Established lawns generally benefit from watering deeply enough to wet the root zone rather than frequent shallow sprinkles.","Water early in the morning when needed; adjust for rainfall, soil drainage and local water restrictions."],["04","Feed the soil and grass","Choose nutrition suited to the turf and active growth. More fertiliser is not always better. Correct poor drainage and compaction before expecting nutrition to solve every problem.","Read the label, measure your lawn, and apply only the recommended rate. Sweep granules off paths and avoid runoff."],["05","Identify weeds, pests and dry patches","Brown areas can come from dry soil, compaction, disease, insects, pet urine or mowing damage. Treating every patch with the same product wastes money and may make it worse.","Compare affected and healthy turf, check moisture and roots, and seek identification before applying treatments."],["06","Recover and renovate thoughtfully","Aeration, dethatching and topdressing can help when they address a diagnosed problem. Time major work for active growth and suitable weather, not extreme heat or dormancy.","Start with a small test area; tailor renovation to the grass species and condition."],["07","Build a seasonal routine","In warm Queensland weather, growth and mowing frequency change with rainfall, temperature and turf type. Spring is often a good time to assess recovery needs; hot summers demand attention to moisture.","Review your lawn monthly. Reduce inputs when growth slows, and keep dated photos to compare progress."]]
const ecosystem = [["LawnBrain","Scan your lawn and find the next sensible step.","/lawnbrain","Scan"],["LawnPlans","Build a personalised care routine through LawnBrain, or explore local maintenance packages.","/lawnbrain","Plan"],["LawnBot","Explore our planned robotic mowing service.","/lawnbot","Mow"],["Lawn League","Track improvement and compare your lawn rating.","/lawn-league","Track"],["Lawn Lad products","Explore the product system in development and the existing shop.","/#products","Explore"],["Lawn Lad Academy","Take your knowledge further with practical lawn care education.","https://academy.lawnladco.com.au","Learn"]]
const checklist = ['Identify my grass type and measure my lawn', 'Check mowing height and blade condition', 'Check soil moisture and drainage', 'Note weeds, pests and damaged areas', 'Review nutrition needs and product labels', 'Take a baseline photo and set a review date']

function LawnGuidePage() {
  return (
    <main className="lg-guide bg-[#faf9f5] text-[#122117]">
      <header className="lg-guide-nav bg-[#0c2919] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" aria-label="Lawn Lad Co. home"><img src="/images/lawn-lad-co-logo.webp" alt="Lawn Lad Co." className="h-16 w-auto" /></a>
          <nav aria-label="LawnGuide navigation" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-bold uppercase tracking-wide">
            <a href="/">Home</a><a href="/lawn-guide" aria-current="page" className="text-[#efcc73]">LawnGuide</a><a href="/lawn-calculator">Calculator</a><a href="/lawnbrain">LawnBrain</a><a href="/lawnbot">LawnBot</a><a href="/lawn-league">Lawn League</a><a href="/#packages">Packages</a><a href="/shop">Shop</a>
          </nav>
        </div>
      </header>
      <section className="lg-guide-hero bg-[#0c2919] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#efcc73]"><Sprout size={18}/> Free Australian lawn care guide</span>
            <h1 className="mt-5 font-[Manrope] text-5xl font-extrabold leading-[1.05] tracking-[-.05em] sm:text-7xl">Great lawns.<br/><span className="text-[#efcc73]">Start here.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">Your first cut to a healthier backyard. Learn what your grass actually needs, build a simple routine and take the guesswork out of lawn care.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#guide" className="button button--gold">Read the free guide <ArrowRight size={18}/></a><a href="/lawn-guide.txt" download className="button button--ghost">Download guide <Download size={18}/></a></div>
            <p className="mt-5 text-sm text-white/65">Free to read and download. No email required.</p>
          </div>
          <div className="lg-guide-cover mx-auto w-full max-w-sm rounded-3xl border border-[#efcc73]/50 bg-[#173f27] p-8 shadow-2xl sm:p-12">
            <img src="/images/lawn-lad-co-logo.webp" alt="" className="mb-10 h-24 w-auto" />
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#efcc73]">The Lawn Lad field guide · 01</p>
            <h2 className="mt-4 font-[Manrope] text-5xl font-extrabold leading-[.95] tracking-tight text-white">From first cut to <span className="text-[#efcc73]">proud lawn.</span></h2>
            <div className="my-8 h-20 rounded-lg" style={{background:'repeating-linear-gradient(110deg,#2e6740 0 20px,#204e30 20px 40px)'}}/>
            <div className="flex items-center gap-2 border-t border-white/25 pt-5 text-xs font-bold uppercase tracking-widest text-[#efcc73]"><BookOpen size={18}/> Good lawns. Done properly.</div>
          </div>
        </div>
      </section>
      <section id="guide" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <p className="section-kicker">The fundamentals · 7 steps</p>
        <h2 className="mt-3 font-[Manrope] text-4xl font-extrabold tracking-tight sm:text-5xl">Learn the basics. <span className="text-[#2e6740]">Grow with confidence.</span></h2>
        <p className="mt-4 max-w-3xl text-lg text-[#58655d]">Start with the grass, soil and conditions you have. This general guide is designed for Australian home lawns; adapt advice to your local climate, turf type and product labels.</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#173f27]/20 bg-[#f3f0e8] p-5"><div><h3 className="font-[Manrope] text-xl font-extrabold">Free application &amp; quote calculator</h3><p className="mt-1 text-sm text-[#58655d]">Enter the lawn area and rate from your product label to work out quantities and estimated costs.</p></div><a href="/lawn-calculator" className="button button--dark">Open calculator</a></div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {chapters.map(([num,title,body,action]) => <article key={num} className="rounded-2xl border border-[#173f27]/15 bg-white p-6 sm:p-8"><span className="text-sm font-extrabold text-[#2e6740]">{num} / FIELD NOTES</span><h3 className="mt-3 font-[Manrope] text-2xl font-extrabold">{title}</h3><p className="mt-3 leading-7 text-[#58655d]">{body}</p><p className="mt-5 rounded-xl bg-[#f3f0e8] p-4 text-sm leading-6"><strong>Try this: </strong>{action}</p></article>)}
          <article className="rounded-2xl bg-[#173f27] p-6 text-white sm:p-8"><span className="text-sm font-extrabold text-[#efcc73]">NEXT STEP</span><h3 className="mt-3 text-3xl font-extrabold">Make it personal.</h3><p className="mt-4 leading-7 text-white/80">Start a LawnBrain scan for a more tailored starting point, or ask Lawn Lad Co. about hands-on help in our local service area.</p><a href="/lawnbrain" className="mt-6 inline-flex items-center gap-2 font-bold text-[#efcc73]">Explore LawnBrain <ArrowRight size={18}/></a></article>
        </div>
        <div className="mt-10 rounded-2xl border border-[#173f27]/20 bg-[#f3f0e8] p-6 sm:p-8"><h3 className="text-2xl font-extrabold">Your first-week checklist</h3><div className="mt-5 grid gap-4 sm:grid-cols-2">{checklist.map(item => <label key={item} className="flex cursor-pointer items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#173f27]"/><span>{item}</span></label>)}</div><p className="mt-5 text-sm text-[#58655d]">Checklist ticks are for this visit only. Download the guide to keep a copy.</p><button type="button" onClick={() => window.print()} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#173f27] px-5 py-3 font-bold text-white">Print / save as PDF <Download size={16}/></button></div>
      </section>
      <section className="bg-[#0c2919] px-5 py-16 text-white sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-extrabold uppercase tracking-widest text-[#efcc73]">The connected Lawn Lad ecosystem</p><h2 className="mt-4 font-[Manrope] text-4xl font-extrabold tracking-tight">Learn. Scan. Plan. Mow. Improve.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ecosystem.map(([name,desc,url,verb])=><a key={name} href={url} className="rounded-2xl border border-white/20 bg-white/5 p-6 transition hover:border-[#efcc73]"><span className="text-xs font-bold uppercase tracking-widest text-[#efcc73]">{verb}</span><h3 className="mt-3 text-2xl font-bold">{name}</h3><p className="mt-3 text-sm leading-6 text-white/75">{desc}</p><span className="mt-5 inline-flex items-center gap-2 font-bold text-[#efcc73]">Explore <ArrowRight size={17}/></span></a>)}</div><a href="/#packages" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#efcc73]">See local Lawn Lad maintenance packages <ArrowRight size={16}/></a></div></section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><p className="section-kicker">Lawn Lad turf care</p><h2 className="mt-3 text-4xl font-extrabold tracking-tight">Products with a purpose.</h2><p className="mt-4 max-w-3xl leading-7 text-[#58655d]">We are developing our own branded lawn nutrition, protection and equipment range to complement LawnBrain. Availability, pricing and fulfilment will be confirmed before products go on sale.</p><div className="mt-6 flex flex-wrap gap-3"><a href="/#products" className="button button--dark">Explore the product range <ArrowRight size={17}/></a><a href="/shop" className="button button--outline">Visit the existing shop</a></div></section>
      <footer className="bg-[#071a10] px-5 py-7 text-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm"><a href="/">Lawn Lad Co. home</a><a href="/#contact">Contact Lawn Lad Co.</a><span>Good lawns. Done properly.</span></div></footer>
    </main>
  )
}
