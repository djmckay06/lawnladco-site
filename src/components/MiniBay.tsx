import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Send, X, RotateCcw, MessageCircle } from 'lucide-react'
import { fallbackAnswer, isPersonalDetails, miniBayGuide, opening, suggestions, type MiniBayAnswer } from '../lib/mini-bay'
import './mini-bay.css'

type ChatMessage = { role: 'assistant'; answer: MiniBayAnswer } | { role: 'user'; text: string }
const avatar = '/images/mini-bay.webp'

export default function MiniBay() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', answer: opening }])
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const bottom = useRef<HTMLDivElement>(null)
  const request = useRef<AbortController | null>(null)
  const sending = useRef(false)

  function close() { setOpen(false); trigger.current?.focus() }
  useEffect(() => { if (open) input.current?.focus() }, [open])
  useEffect(() => { if (open) bottom.current?.scrollIntoView({ block: 'nearest' }) }, [messages, busy, open])
  useEffect(() => () => request.current?.abort(), [])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false); trigger.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function send(raw: string) {
    const text = raw.trim()
    if (!text || sending.current) return
    if (isPersonalDetails(text)) { setNotice('Please use the quote form for email or phone details.'); return }
    setNotice('')
    setValue('')
    sending.current = true
    const next: ChatMessage[] = [...messages, { role: 'user', text }]
    setMessages(next)
    const local = miniBayGuide(text)
    if (local) {
      setMessages([...next, { role: 'assistant', answer: local }])
      sending.current = false
      return
    }
    setBusy(true)
    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 18000)
    let result = fallbackAnswer()
    try {
      const history = next.slice(-6).map(m => ({ role: m.role, content: m.role === 'user' ? m.text : m.answer.text }))
      const response = await fetch('/api/mini-bay', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history }), signal: controller.signal,
      })
      if (response.ok) {
        const body = await response.json() as { text?: unknown; source?: unknown }
        if (typeof body.text === 'string' && body.source === 'ai') {
          result = { text: body.text.slice(0, 1800), source: 'ai', actions: [{ label: 'Read LawnGuide', href: '/lawn-guide' }, { label: 'Ask the Lawn Lad team', href: '/#contact' }] }
        }
      } else if (response.status === 429) {
        result = { ...result, text: 'Give me a moment! There have been a few messages in a short time. Try again shortly or use one of these links.' }
      }
    } catch { /* Keep the guide and contact paths available if the AI is offline. */ }
    finally {
      window.clearTimeout(timeout)
      if (request.current === controller) {
        setMessages([...next, { role: 'assistant', answer: result }])
        setBusy(false)
        sending.current = false
        request.current = null
      }
    }
  }

  function reset() {
    request.current?.abort()
    request.current = null
    sending.current = false
    setMessages([{ role: 'assistant', answer: opening }])
    setBusy(false); setNotice(''); setValue('')
    input.current?.focus()
  }

  return (
    <aside className="mini-bay" aria-label="Mini Bay lawn care guide">
      {open && (
        <section id="mini-bay-panel" className="mini-bay__panel" aria-label="Chat with Mini Bay">
          <header className="mini-bay__header">
            <div className="mini-bay__avatar"><img src={avatar} alt="" width={70} height={70} /></div>
            <div className="mini-bay__identity"><strong>Mini Bay <span>Beta</span></strong><small>Virtual lawn care guide</small></div>
            <button className="mini-bay__icon" onClick={reset} type="button" aria-label="Start a new chat" title="New chat"><RotateCcw size={17}/></button>
            <button className="mini-bay__icon" onClick={close} type="button" aria-label="Close chat"><X size={21}/></button>
          </header>
          <div className="mini-bay__messages" role="log" aria-live="polite" aria-label="Chat messages">
            {messages.map((m, i) => m.role === 'user'
              ? <div className="mini-bay__message mini-bay__message--user" key={i}>{m.text}</div>
              : <div className="mini-bay__message mini-bay__message--bot" key={i}>
                  <p>{m.answer.text}</p>
                  {m.answer.actions.length > 0 && <div className="mini-bay__actions">{m.answer.actions.map(a => <a href={a.href} key={a.href} onClick={() => setOpen(false)}>{a.label}<ArrowUpRight size={14}/></a>)}</div>}
                  {m.answer.source === 'ai' && <small className="mini-bay__source">AI-generated guidance</small>}
                </div>)}
            {messages.length === 1 && <div className="mini-bay__suggestions">{suggestions.map(s => <button key={s} type="button" onClick={() => void send(s)}>{s}</button>)}</div>}
            {busy && <div className="mini-bay__message mini-bay__message--bot" role="status">Mini Bay is thinking…</div>}
            <div ref={bottom}/>
          </div>
          <form className="mini-bay__composer" onSubmit={e => { e.preventDefault(); void send(value) }}>
            <label className="mini-bay__sr" htmlFor="mini-bay-input">Your lawn care question</label>
            <input id="mini-bay-input" ref={input} value={value} onChange={e => setValue(e.target.value)} maxLength={500} autoComplete="off" placeholder="Ask about your lawn…" disabled={busy}/>
            <button aria-label="Send message" type="submit" disabled={busy || !value.trim()}><Send size={19}/></button>
          </form>
          {notice && <p className="mini-bay__notice" role="alert">{notice} <a href="/#contact" onClick={() => setOpen(false)}>Quote form</a></p>}
          <p className="mini-bay__privacy">General guidance only. Chat resets on refresh. AI questions may be processed by an AI provider. Please don’t share personal or payment details.</p>
        </section>
      )}
      <button ref={trigger} className="mini-bay__trigger" type="button" onClick={() => open ? close() : setOpen(true)} aria-label={open ? 'Close Mini Bay chat' : 'Ask Mini Bay'} aria-expanded={open} aria-controls={open ? 'mini-bay-panel' : undefined}>
        <span className="mini-bay__trigger-avatar"><img src={avatar} alt="" width={72} height={72}/></span>
        <span>Ask Mini Bay<small>Here to help</small></span>
        {open ? <X size={18}/> : <MessageCircle size={20}/>}
      </button>
    </aside>
  )
}
