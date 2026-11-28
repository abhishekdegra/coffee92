import { Reservation } from '../components/Reservation'

export function ReservationPage() {
  return (
    <div className="coffee-page">
      <header className="coffee-shell coffee-page-heading">
        <p className="coffee-kicker">Coffee 92</p>
        <h1>Plan a coffee catch-up.</h1>
        <p>Send a table request on WhatsApp and ask the café to confirm availability.</p>
      </header>
      <Reservation />
    </div>
  )
}
