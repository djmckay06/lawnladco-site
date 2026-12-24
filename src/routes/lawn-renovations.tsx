import SiteHeader from '../components/SiteHeader'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Brain, Clock3, Shovel, Sprout, Tractor } from 'lucide-react'
import TikTokIcon from '../components/TikTokIcon'
import { ProductFamilyIcon } from '@/ProductFamilyIcon'

export const Route = createFileRoute('/lawn-renovations')({
  head: () => ({
    meta: [{ title: 'Lawn renovations, products & equipment hire | Lawn Lad Co.' }],
  }),
  component: LawnRenovations,
})

const LAWN_SCAN_URL = 'https://lawnbrain.base44.app/#/register?source=lawnladco'
const equipment = [
  { icon: Tractor, name: 'Scarifier', price: '200', note: 'Remove thatch & open the canopy' },
  { icon: Sprout, name: 'Aerator', price: '200', note: 'Relieve compaction & improve roots' },
  { icon: Shovel, name: 'Topdresser', price: '350', note: 'Spread soil evenly & efficiently' },
]

const productFamilies = [
  { name: 'FEED', role: 'Core lawn nutrition', group: 'Core range' },
  { name: 'GREEN', role: 'Colour and iron support', group: 'Core range' },
  { name: 'ROOT', role: 'Soil and root conditioning', group: 'Core range' },
  { name: 'HYDRATE', role: 'Wetting and water movement', group: 'Core range' },
  { name: 'REVIVE', role: 'Recovery and soil tonic', group: 'Core range' },
  { name: 'PET PEE', role: 'Urine spot recovery and soil support', group: 'Core range' },
  { name: 'WEED', role: 'Targeted weed control', group: 'Specialist range' },
  { name: 'BARRIER', role: 'Pre-emergent protection', group: 'Specialist range' },
  { name: 'GRUB', role: 'Insect treatment', group: 'Specialist range' },
  { name: 'SHIELD', role: 'Preventative pest protection', group: 'Specialist range' },
  { name: 'DEFEND', role: 'Disease treatment', group: 'Specialist range' },
]

function LawnRenovations() {
  return (
    <main className="site-shell">
      <SiteHeader page="/lawn-renovations" />
      <h1 className="sr-only">Lawn renovations, LawnLad Products and equipment hire</h1>
      <section className="renovation-band" id="renovations">
        <div className="renovation-band__image" role="img" aria-label="Freshly mown striped green lawn" />
        <div className="renovation-band__content">
          <span className="section-kicker section-kicker--light">Built for the Queensland climate</span>
          <h2>Tired lawn?<br /><em>Let’s bring it back.</em></h2>
          <p>Heat, compaction, thatch and poor soil can leave even a well-watered lawn struggling. Our renovation process starts by identifying what’s holding your lawn back.</p>
          <div className="process-list">
            <span><b>01</b> Assess</span>
            <span><b>02</b> Prepare</span>
            <span><b>03</b> Renovate</span>
            <span><b>04</b> Recover</span>
          </div>
          <a href="/#contact" className="text-link">Plan my lawn renovation <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading section-heading--split">
          <div>
            <span className="section-kicker">LawnLad Products</span>
            <h2>Use what your lawn <em>actually needs.</em></h2>
          </div>
          <p>The Lawn Lad range is being developed to work alongside LawnBrain recommendations, with clear roles rather than a shelf full of guesswork.</p>
        </div>

        <div className="product-grid">
          {productFamilies.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-card__top">
                <div className="product-card__icon"><ProductFamilyIcon code={product.name} /></div>
                <span>{product.group}</span>
              </div>
              <h3>{product.name}</h3>
              <p>{product.role}</p>
            </article>
          ))}
        </div>

        <div className="product-note">
          <div>
            <strong>Product range in development.</strong>
            <p>Final formulations, pack sizes, pricing, availability, labels and directions will be published before products are offered for sale.</p>
          </div>
          <div className="product-note__actions"><a href="/shop" className="button button--dark">Visit the shop <ArrowRight size={17} /></a><a href={LAWN_SCAN_URL} className="button button--outline">Get a LawnBrain recommendation <Brain size={17} /></a></div>
        </div>
      </section>

      <section className="equipment-section" id="hire">
        <div className="section-heading section-heading--split section-heading--light">
          <div>
            <span className="section-kicker section-kicker--light">For the weekend lawn warrior</span>
            <h2>Professional gear.<br /><em>Your project.</em></h2>
          </div>
          <p>Commercial renovation machinery available for daily hire. Clean, maintained and ready to work.</p>
        </div>

        <div className="equipment-showcase">
          <div className="equipment-showcase__main">
            <div className="equipment-grid">
              {equipment.map((item) => {
                const Icon = item.icon
                return (
                  <article className="equipment-card" key={item.name}>
                    <Icon />
                    <span>Daily hire</span>
                    <h3>{item.name}</h3>
                    <p>{item.note}</p>
                    <div><strong>${item.price}</strong><small>/ day</small></div>
                  </article>
                )
              })}
            </div>
            <div className="equipment-footer">
              <span><Clock3 size={17} /> Pick-up and return times arranged at booking</span>
              <a href="/#contact" className="button button--gold">Check availability <ArrowRight size={17} /></a>
            </div>
          </div>

          <aside className="equipment-reel-card" aria-label="TikTok lawn renovation video reel">
            <div className="equipment-reel-card__header">
              <div className="equipment-reel-card__badge">
                <TikTokIcon size={15} />
                <span>@thelawnladco</span>
              </div>
              <span className="equipment-reel-card__status">
                <span className="equipment-reel-card__pulse" />
                In action
              </span>
            </div>

            <div className="equipment-reel-card__player-wrap">
              <iframe
                src="https://www.tiktok.com/player/v1/7457363623799688456?autoplay=1&loop=1&music_info=0&description=0&rel=0"
                title="TikTok Reel - Lawn renovation and scarify by @thelawnladco"
                className="equipment-reel-card__iframe"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; clipboard-write"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <div className="equipment-reel-card__info">
              <div className="equipment-reel-card__text">
                <strong>Scarifier &amp; Renovation Demo</strong>
                <p>Watch commercial renovation equipment removing thatch and prepping the lawn turf.</p>
              </div>
              <a
                href="https://www.tiktok.com/@thelawnladco/video/7457363623799688456"
                target="_blank"
                rel="noopener noreferrer"
                className="equipment-reel-card__link"
                aria-label="View original reel on TikTok (@thelawnladco)"
              >
                <span>Watch on TikTok</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <div className="flex justify-center py-10"><a className="button button--dark" href="/">Back to home</a></div>
    </main>
  )
}
