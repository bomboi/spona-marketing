import SponaLogo from './SponaLogo.jsx'
import SponaWordmark from './SponaWordmark.jsx'
import { APP_URL, PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'

export default function Header() {
  return (
    <header className="site-header">
      <div className="page-width site-header__inner">
        <a className="brand" href="#" aria-label="Spona, početak">
          <SponaLogo className="brand__logo" />
          <SponaWordmark className="brand__wordmark" />
        </a>
        <div className="site-header__end">
          <a className="site-header__phone" href={PHONE_NUMBER_LINK}>{PHONE_NUMBER_DISPLAY}</a>
          <a className="site-header__login" href={APP_URL}>Prijava</a>
        </div>
      </div>
    </header>
  )
}
