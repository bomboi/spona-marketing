import { useEffect, useState } from 'react'
import { PhoneNotification } from './AppElements.jsx'
import { usePrefersReducedMotion } from '../hooks.js'
import { exampleDay, exampleOrder, exampleQuote } from '../exampleOrder.js'

const NOTIFICATIONS = [
  { title: `${exampleDay.workerName}: gornji elementi su gotovi`, line: exampleOrder.title },
  { title: `${exampleQuote.customer} je prihvatila ponudu`, line: `${exampleQuote.title} · ${exampleQuote.total} din` },
  { title: `${exampleDay.driverName}: predato, Bulevar oslobođenja 12`, line: 'Kupac je potpisao na ekranu' },
  { title: 'Rok ističe sutra', line: `${exampleOrder.title} · gornji elementi` },
]
const SHOWN_NOTIFICATION_COUNT = 2
const NEXT_NOTIFICATION_DELAY_MS = 3200

export default function TodayOnPhone({ isShown = true }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [newestNotificationIndex, setNewestNotificationIndex] = useState(SHOWN_NOTIFICATION_COUNT - 1)

  useEffect(() => {
    if (prefersReducedMotion || !isShown) return undefined
    const timer = setInterval(() => setNewestNotificationIndex((index) => index + 1), NEXT_NOTIFICATION_DELAY_MS)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, isShown])

  const shownNotificationIndexes = Array.from({ length: SHOWN_NOTIFICATION_COUNT }, (_, offset) => newestNotificationIndex - offset)

  return (
    <div className="today-phone" aria-label="Ekran „Danas“ na telefonu">
      <div className="today-phone__notifications">
        {isShown && shownNotificationIndexes.map((index) => {
          const notification = NOTIFICATIONS[index % NOTIFICATIONS.length]
          return <PhoneNotification key={index} title={notification.title} line={notification.line} />
        })}
      </div>
      <div className="today-phone__frame spona-inverse">
        <div className="today-phone__screen spona-light">
          <span className="today-phone__date">{exampleDay.weekdayAndDate}</span>
          <span className="today-phone__heading">Danas</span>
          <div className="today-phone__first">
            <span className="today-phone__first-label">Prvo</span>
            <span className="today-phone__first-text">Danas idu 3 isporuke, a vozač još nema spisak.</span>
            <span className="today-phone__button">Pošalji vozaču</span>
          </div>
          <div className="today-phone__counts">
            <span className="today-phone__count today-phone__count--late"><span>Kasni</span><b>2</b></span>
            <span className="today-phone__count"><span>Rok uskoro</span><b>5</b></span>
            <span className="today-phone__count today-phone__count--money"><span>Za naplatu</span><b>412.000</b></span>
            <span className="today-phone__count"><span>Ponude bez odgovora</span><b>2</b></span>
          </div>
        </div>
      </div>
    </div>
  )
}
