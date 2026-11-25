import Dialog from './Dialog.jsx'
import { featureGroups } from '../sponaFeatures.js'

export default function AllFeaturesDialog({ onTryForFree, onClose }) {
  return (
    <Dialog labelledBy="all-features-title" onClose={onClose} className="dialog--features">
      <div className="dialog__head">
        <h2 id="all-features-title">Sve što Spona ume</h2>
        <button className="dialog__close" type="button" aria-label="Zatvori" onClick={onClose}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
        </button>
      </div>
      <div className="all-features">
        {featureGroups.map((group) => (
          <section className="all-features__group" key={group.name}>
            <h3>{group.name}<small>{group.features.length}</small></h3>
            <ul>
              {group.features.map((feature) => (
                <li key={feature.name}>{feature.name}<small>{feature.line}</small></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="all-features__foot">
        <p>Sve ovo dobijate odmah, 30 dana besplatno.</p>
        <button className="button button--primary" type="button" onClick={onTryForFree}>Probajte besplatno</button>
      </div>
    </Dialog>
  )
}
