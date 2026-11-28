import { useState, type FormEvent } from 'react'
import { SITE_CONFIG } from '../config/site'
import { sanitizeInput } from '../utils/security'

export function Reservation() {
  const [requestUrl, setRequestUrl] = useState('')
  const [today] = useState(() => {
    const now = new Date()
    return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
  })

  function buildRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = sanitizeInput(String(fields.get('name') ?? ''), 70)
    if (!name) {
      event.currentTarget.querySelector('input')?.focus()
      return
    }

    const note = sanitizeInput(String(fields.get('note') ?? ''), 250)
    const message = [
      `Hello ${SITE_CONFIG.name}, I’d like to ask about a table.`,
      `Name: ${name}`,
      `Guests: ${fields.get('guests')}`,
      `Date: ${fields.get('date')}`,
      `Time: ${fields.get('time')}`,
      note && `Note: ${note}`,
    ].filter(Boolean).join('\n')
    const url = SITE_CONFIG.buildWhatsAppUrl(message)
    setRequestUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="coffee-shell coffee-info" id="reservation" aria-label="Table request">
      <form className="coffee-form" onSubmit={buildRequest} onChange={() => setRequestUrl('')}>
        <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={70} /></label>
        <label>Guests<input name="guests" type="number" min="1" step="1" defaultValue="2" required /></label>
        <label>Date<input name="date" type="date" min={today} required /></label>
        <label>Time<input name="time" type="time" required /></label>
        <label className="coffee-form-wide">Anything else? <textarea name="note" rows={3} maxLength={250} /></label>
        <button className="coffee-button coffee-form-wide" type="submit">Request a table on WhatsApp</button>
        {requestUrl && <p className="coffee-form-wide" role="status">You can review and send your request in WhatsApp. <a className="coffee-text-link" href={requestUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a></p>}
      </form>
    </section>
  )
}
