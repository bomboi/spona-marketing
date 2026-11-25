import { Chevron } from '../components/AppElements.jsx'
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_LINK } from '../contact.js'

const QUESTIONS = [
  { question: 'Da li vozač mora da ima nalog?', answer: 'Ne mora. Pošaljete mu link na Viber i to je to. Link važi samo tog dana i samo na njegovom telefonu.' },
  { question: 'Da li moram nešto da instaliram?', answer: 'Ne morate. Spona radi u pregledaču, kao svaki sajt. Na telefonu je stavite na početni ekran i radi kao aplikacija, sa obaveštenjima.' },
  { question: 'Vidi li se ko je šta menjao?', answer: 'Vidi se. Kod svake izmene piše ko je menjao, kada i šta tačno.' },
  { question: 'Da li Spona izdaje fiskalni račun?', answer: 'Ne. Spona pravi ponude, predračune, radne naloge i otpremnice. Fiskalni račun i e-fakturu izdajete kao i do sada.' },
  { question: 'Šta ako mi se ne svidi?', answer: 'Ništa ne plaćate. Proba traje 30 dana, bez ugovora i bez kartice.' },
]

export default function QuestionsSection() {
  return (
    <section className="band" aria-labelledby="questions-title">
      <div className="page-width questions-layout">
        <div className="questions-layout__intro">
          <h2 className="section-title" id="questions-title">Pitanja.</h2>
          <p>Nema odgovora ovde? Pozovite <a href={PHONE_NUMBER_LINK}>{PHONE_NUMBER_DISPLAY}</a> ili pišite na Viber.</p>
        </div>
        <div className="questions">
          {QUESTIONS.map(({ question, answer }, index) => (
            <details className="question" key={question} open={index === 0}>
              <summary>{question}<Chevron /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
