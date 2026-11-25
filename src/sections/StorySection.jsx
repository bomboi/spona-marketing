const FACTS = [
  { headline: 'Od 2022. u Arbor nameštaju.', line: 'Spona je nastala tamo i koristi se svaki dan, od ponude do isporuke.' },
  { headline: 'Pomažemo vam da krenete.', line: 'Zajedno unesemo kupce i proizvode. Za pola sata sve radi.' },
  { headline: 'Cene vidite samo vi.', line: 'Majstori ne vide cene ni zaradu, a vozač vidi samo današnje adrese. Rezervnu kopiju pravimo svaki dan.' },
]

export default function StorySection() {
  return (
    <section className="band band--white" aria-labelledby="story-title">
      <div className="page-width story">
        <figure className="story__quote">
          <h2 className="story__kicker" id="story-title">Nastala u radionici, ne u kancelariji</h2>
          <blockquote>„Spona mi je iz korena promenila posao. Gde god da sam, znam šta se radi u radionici, šta kasni i ko je platio.“</blockquote>
          <figcaption className="story__person"><b>Jelena Bojović</b><span>Arbor nameštaj</span></figcaption>
        </figure>
        <div className="story__facts">
          {FACTS.map((fact) => (
            <p className="story__fact" key={fact.headline}>
              <b>{fact.headline}</b>
              <span>{fact.line}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
