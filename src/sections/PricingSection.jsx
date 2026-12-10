import { useLandingActions } from '../context/LandingActionsContext.jsx'
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'
import { describePriceBand, usePricing } from '../pricing.js'

export default function PricingSection() {
  const { openRequestForm } = useLandingActions()
  const band = describePriceBand(usePricing())
  return (
    <section className="price-band" aria-labelledby="price-title">
      <div className="page-width price-band__inner">
        <div>
          <h2 className="price-band__figure" id="price-title">{band.figure}<small>{band.figureCaption}</small></h2>
          {band.regularPriceLine && <p className="price-band__regular">{band.regularPriceLine}</p>}
          <p className="price-band__line">Manje od jedne zaboravljene rate.</p>
        </div>
        <div className="price-band__side">
          <p>{band.standardLine} Prvih 30 dana ne plaćate ništa. Bez ugovora, otkazujete kad hoćete.</p>
          <button className="button button--dark button--large" type="button" onClick={openRequestForm}>Probajte besplatno</button>
          <p className="price-band__small">
            {band.starterLine}
            {band.customLine && <> {band.customLine} <a href={PHONE_NUMBER_LINK}>Pozovite {PHONE_NUMBER_DISPLAY}</a>.</>}
          </p>
        </div>
      </div>
    </section>
  )
}
