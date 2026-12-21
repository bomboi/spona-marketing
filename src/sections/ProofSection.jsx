const FACTS = [
  { headline: 'Od 2022.', line: 'radi svaki dan u Arbor nameštaju' },
  { headline: 'Pola sata', line: 'i sve je uneto. To radimo zajedno.' },
  { headline: 'Živ čovek', line: 'na telefonu i Viberu, kad god vam zatreba' },
  { headline: 'Bez instalacije', line: 'na telefonu, tabletu i računaru' },
]

export default function ProofSection() {
  return (
    <section className="proof" aria-label="Ukratko">
      <div className="page-width proof__inner">
        {FACTS.map((fact) => (
          <p className="proof__fact" key={fact.headline}>
            <b>{fact.headline}</b>
            <span>{fact.line}</span>
          </p>
        ))}
      </div>
    </section>
  )
}
