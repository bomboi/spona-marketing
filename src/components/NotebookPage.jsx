import '@fontsource/caveat/latin-500.css'
import '@fontsource/caveat/latin-ext-500.css'

const NOTEBOOK_LINES = [
  <span className="notebook__heading">Petrović – kuhinja</span>,
  <><s>rok 1. 12.</s> 12. 12. !!</>,
  <>avans 100 + 80 = 180</>,
  <>ostalo 68? ili 88?</>,
  <>Stefan – gornji gotov??</>,
  <>ploča → zvati Marka</>,
  <>Ana plakar – javiti se</>,
  <span className="notebook__circled">zarada ???</span>,
]

export const NOTEBOOK_LINE_COUNT = NOTEBOOK_LINES.length

export default function NotebookPage() {
  return (
    <div className="notebook" role="img" aria-label="Stranica iz sveske: rokovi, avansi i majstori, sve rukom">
      <span className="notebook__holes" aria-hidden="true" />
      <div className="notebook__lines" aria-hidden="true">
        {NOTEBOOK_LINES.map((line, index) => (
          <span key={index} style={{ '--line-index': index }}>{line}</span>
        ))}
      </div>
    </div>
  )
}
