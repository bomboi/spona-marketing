import { TickInCircle } from '../components/AppElements.jsx'
import { exampleOrder } from '../exampleOrder.js'

const LOSSES = [
  {
    name: 'Zaboravljen ostatak',
    problem: `Kupac duguje još ${exampleOrder.leftToPay}, a to piše samo u svesci.`,
    fix: 'Spona pamti ko je koliko dao i koliko još duguje.',
  },
  {
    name: 'Probijen rok',
    problem: 'Kupac zove ljut. Sledeći put ide kod drugog.',
    fix: 'Svako jutro vidite šta kasni i kome ističe rok.',
  },
  {
    name: 'Telefon zvoni ceo dan',
    problem: 'Je l\' gotovo? Kad dolazite? Gde je vozač?',
    fix: 'Majstor sam javi kad završi, a vi kupcu pošaljete poruku jednim klikom.',
  },
]

export default function LossesSection() {
  return (
    <section className="band" aria-labelledby="losses-title">
      <div className="page-width">
        <div className="section-head">
          <h2 className="section-title" id="losses-title">Gde vam cure pare?</h2>
          <p className="lead">Svaka radionica ovo zna. Malo ko izračuna koliko ga košta.</p>
        </div>
        <div className="losses">
          {LOSSES.map((loss) => (
            <div className="loss" key={loss.name}>
              <span className="loss__name">{loss.name}</span>
              <span className="loss__problem">{loss.problem}</span>
              <span className="loss__fix">
                <TickInCircle />
                <span>{loss.fix} <b className="verdict">Sređeno.</b></span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
