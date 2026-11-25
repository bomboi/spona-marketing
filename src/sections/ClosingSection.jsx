import Footer from '../components/Footer.jsx'
import { useLandingActions } from '../context/LandingActionsContext.jsx'
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'

export default function ClosingSection() {
  const { openRequestForm } = useLandingActions()
  return (
    <section className="closing spona-inverse" aria-labelledby="closing-title">
      <div className="page-width closing__inner">
        <div>
          <h2 className="closing__title" id="closing-title">Sutra ujutru već znate <em>šta gori.</em></h2>
          <p className="closing__text">Probajte 30 dana besplatno. Javimo vam se istog dana i zajedno unesemo prve porudžbine.</p>
        </div>
        <div className="closing__actions">
          <button className="button button--primary button--large" type="button" onClick={openRequestForm}>Probajte besplatno</button>
          <a className="closing__phone" href={PHONE_NUMBER_LINK}>{PHONE_NUMBER_DISPLAY}</a>
          <span>Radnim danima od 13 do 20h, i na Viberu</span>
        </div>
      </div>
      <Footer />
    </section>
  )
}
