import { ArrowRight, Brain, Facebook, Instagram, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import './site-header.css'

const groups = [
  { label: 'Lawn care', links: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'LawnLad Care', href: '/#packages' },
    { label: 'Lawn renovations', href: '/lawn-renovations#renovations' },
    { label: 'Equipment hire', href: '/lawn-renovations#hire' },
    { label: 'LawnLad Products', href: '/lawn-renovations#products' },
    { label: 'Contact', href: '/#contact' },
  ] },
  { label: 'Smart lawn tools', links: [
    { label: 'LawnBrain', href: '/lawnbrain' },
    { label: 'LawnLeague', href: '/lawn-league' },
    { label: 'LawnGuide', href: '/lawn-guide' },
    { label: 'Application calculator', href: '/lawn-calculator' },
    { label: 'LawnBot', href: '/lawnbot' },
  ] },
  { label: 'Lawn Lad Co.', links: [
    { label: 'Why choose us', href: '/#about' },
    { label: 'LawnLad Academy', href: 'https://academy.lawnladco.com.au' },
    { label: 'Green Fleet', href: '/green-fleet' },
    { label: 'Shop & Adventures', href: '/shop' },
  ] },
] as const

type HeaderAction = { label: string; href: string; compactLabel?: string; external?: boolean }

const quoteAction: HeaderAction = { label: 'Get a free quote', compactLabel: 'Get a quote', href: '/#contact' }
const scanUrl = 'https://lawnbrain.base44.app/#/register?source=lawnladco'

export default function SiteHeader({ page = '/', action = quoteAction }: { page?: string; action?: HeaderAction }) {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    const onHash = () => setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [open])

  return (
    <header className="ll-header" ref={header}>
      <div className="ll-header__bar">
        <a href="/" className="ll-header__brand" aria-label="Lawn Lad Co. home" onClick={close}>
          <img src="/images/lawn-lad-co-logo.webp" alt="Lawn Lad Co." width="120" height="104" />
        </a>
        <div className="ll-header__actions">
          <a className="ll-header__primary" href={action.href} target={action.external ? '_blank' : undefined} rel={action.external ? 'noopener noreferrer' : undefined} onClick={close}>
            <span className="ll-header__action-label">{action.label}</span>
            <span className="ll-header__action-compact">{action.compactLabel || action.label}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <button ref={trigger} type="button" className="ll-header__toggle" aria-label={open ? 'Close main menu' : 'Open main menu'} aria-expanded={open} aria-controls="ll-main-navigation" onClick={() => setOpen(value => !value)}>
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
      <nav className="ll-nav" id="ll-main-navigation" aria-label="Main menu" hidden={!open}>
        <div className="ll-nav__groups">
          {groups.map(group => (
            <div className="ll-nav__group" key={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.links.map(link => (
                  <li key={link.href}><a href={link.href} aria-current={link.href === page ? 'page' : undefined} onClick={close}>{link.label}<ArrowRight size={14} aria-hidden="true" /></a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ll-nav__footer">
          <div className="ll-nav__quick">
            <a href={scanUrl} onClick={close}><Brain size={18} aria-hidden="true" /> Scan my lawn</a>
            <a href="tel:0431913822" onClick={close}><Phone size={17} aria-hidden="true" /> 0431 913 822</a>
            <a href="/#contact" onClick={close}>Get a free quote <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="ll-nav__social" aria-label="Social media">
            <a href="https://www.instagram.com/lawnladco2026" target="_blank" rel="noopener noreferrer" aria-label="Instagram" onClick={close}><Instagram size={18} aria-hidden="true" /></a>
            <a href="https://www.facebook.com/profile.php?id=61593666958921" target="_blank" rel="noopener noreferrer" aria-label="Facebook" onClick={close}><Facebook size={18} aria-hidden="true" /></a>
            <a href="https://www.tiktok.com/@thelawnladco" target="_blank" rel="noopener noreferrer" aria-label="TikTok" onClick={close}><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg></a>
          </div>
        </div>
      </nav>
    </header>
  )
}
