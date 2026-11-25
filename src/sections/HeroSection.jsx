import HeroPicture from '../components/HeroPicture.jsx'
import { useLandingActions } from '../context/LandingActionsContext.jsx'
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'

export default function HeroSection() {
  const { openRequestForm } = useLandingActions()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-width hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Za radionice koje rade po porudžbini</p>
          <h1 className="hero__title" id="hero-title">Rokovi, majstori, naplata. <em>Sređeno.</em></h1>
          <p className="hero__lead">Bacite svesku. Svako jutro na telefonu vidite šta gori i ko vam još duguje.</p>
          <div className="hero__actions">
            <button className="button button--primary button--large" type="button" onClick={openRequestForm}>Probajte besplatno</button>
            <span className="hero__call">ili pozovite <a href={PHONE_NUMBER_LINK}>{PHONE_NUMBER_DISPLAY}</a></span>
          </div>
          <ul className="hero__promises">
            <li>30 dana besplatno</li>
            <li>Bez ugovora i bez kartice</li>
            <li>Sve unosimo zajedno</li>
          </ul>
        </div>
        <HeroPicture />
      </div>
    </section>
  )
}
