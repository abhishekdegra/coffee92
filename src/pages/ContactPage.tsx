import { Contact } from '../components/Contact'

export function ContactPage() {
  return (
    <div className="coffee-page">
      <header className="coffee-shell coffee-page-heading">
        <p className="coffee-kicker">Coffee 92</p>
        <h1>Get in touch.</h1>
        <p>Ask us about today’s hours, directions, or what’s available at the coffee bar.</p>
      </header>
      <Contact />
    </div>
  )
}
