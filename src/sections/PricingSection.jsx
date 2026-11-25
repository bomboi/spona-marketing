import { useLandingActions } from '../context/LandingActionsContext.jsx'
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'

export default function PricingSection() {
  const { openRequestForm } = useLandingActions()
  return (
    <section className="price-band" aria-labelledby="price-title">
      <div className="page-width price-band__inner">
        <div>
          <h2 className="price-band__figure" id="price-title">4.900 din<small>mesečno, za do 10 ljudi</small></h2>
          <p className="price-band__line">Manje od jedne zaboravljene rate.</p>
        </div>
        <div className="price-band__side">
          <p>Majstori, partneri i sve mogućnosti su uključeni. Prvih 30 dana ne plaćate ništa. Bez ugovora, otkazujete kad hoćete.</p>
          <button className="button button--dark button--large" type="button" onClick={openRequestForm}>Probajte besplatno</button>
          <p className="price-band__small">
            Mala radionica, do 3 čoveka: 2.200 din mesečno. Više od 10 ljudi? <a href={PHONE_NUMBER_LINK}>Pozovite {PHONE_NUMBER_DISPLAY}</a>, dogovorićemo se.
          </p>
        </div>
      </div>
    </section>
  )
}
