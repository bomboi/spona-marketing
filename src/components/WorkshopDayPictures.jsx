import { useEffect, useMemo, useState } from 'react'
import { OrderStatusArc, PhoneNotification } from './AppElements.jsx'
import { usePrefersReducedMotion } from '../hooks.js'
import { exampleDay, exampleOrder, exampleQuote } from '../exampleOrder.js'

const WORKER_FINISHES_AFTER_MS = 1400
const COUNT_UP_DURATION_MS = 1100
const QR_SIZE = 29
const QR_FINDER_CORNERS = [[0, 0], [22, 0], [0, 22]]

function formatThousands(value) {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function PhotoTiles({ label }) {
  return (
    <span className="photo-tiles" role="img" aria-label={label}>
      <i className="photo-tiles__wood" />
      <i className="photo-tiles__grey" />
    </span>
  )
}

export function MorningPicture() {
  return (
    <>
      <div className="day-card">
        <span className="day-card__muted day-card__small">Prvo</span>
        <span className="day-card__title">{exampleOrder.title}: rok je sutra, a gornji elementi nisu gotovi.</span>
        <span className="day-card__buttons"><span className="day-card__button day-card__button--primary">Otvori porudžbinu</span></span>
      </div>
      <div className="day-card">
        <span className="day-card__row"><span>Kasni</span><b className="day-card__late">2</b></span>
        <span className="day-card__row"><span>Ponude bez odgovora</span><b>2</b></span>
        <span className="day-card__row"><span>Reklamacije</span><b>1</b></span>
      </div>
    </>
  )
}

const WORKER_TASKS = [
  { name: '1× Gornji elementi', order: `${exampleOrder.title} · rok ${exampleOrder.deadlineShort}`, isStarted: true },
  { name: '2× Vrata za plakar', order: `${exampleQuote.title} Jovanović · rok 18. 12.`, isStarted: false },
  { name: '1× Radna ploča, hrast', order: `${exampleOrder.title} · rok ${exampleOrder.deadlineShort}`, isStarted: false },
]

export function WorkersPicture() {
  return (
    <div className="day-card">
      <span className="day-card__muted day-card__small">{exampleDay.workerName} · danas</span>
      {WORKER_TASKS.map((task) => (
        <span className="day-card__task" key={task.name}>
          <OrderStatusArc progressPercent={task.isStarted ? 40 : 0} />
          <span className="day-card__title">{task.name}</span>
          <span className="day-card__muted day-card__small">{task.order}</span>
        </span>
      ))}
    </div>
  )
}

function isQrFinderCell(x, y) {
  return QR_FINDER_CORNERS.some(([cornerX, cornerY]) => {
    const across = x - cornerX
    const down = y - cornerY
    if (across < 0 || down < 0 || across > 6 || down > 6) return false
    const isOnEdge = across === 0 || down === 0 || across === 6 || down === 6
    const isInCentre = across >= 2 && across <= 4 && down >= 2 && down <= 4
    return isOnEdge || isInCentre
  })
}

function isNearQrFinder(x, y) {
  return (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20)
}

function IpsQrCode() {
  const darkCells = useMemo(() => {
    let seed = 7
    const nextPseudoRandom = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    const cells = []
    for (let y = 0; y < QR_SIZE; y += 1) {
      for (let x = 0; x < QR_SIZE; x += 1) {
        const isDark = isNearQrFinder(x, y) ? isQrFinderCell(x, y) : nextPseudoRandom() > 0.52
        if (isDark) cells.push([x, y])
      }
    }
    return cells
  }, [])
  return (
    <svg className="ips-qr" viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} role="img" aria-label="IPS QR kod">
      {darkCells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
    </svg>
  )
}

export function QuotePicture() {
  return (
    <div className="day-card">
      <span className="day-card__pair">
        <span>
          <span className="day-card__title">{exampleQuote.title} · {exampleQuote.customer}</span>
          <span className="day-card__muted day-card__small">Ponuda poslata pre {exampleQuote.sentDaysAgo} dana · {exampleQuote.total} din</span>
        </span>
        <IpsQrCode />
      </span>
      <span className="day-card__buttons">
        <span className="day-card__button day-card__button--primary">Kupac je prihvatio</span>
        <span className="day-card__button day-card__button--quiet">Kupac je odbio</span>
      </span>
    </div>
  )
}

export function WorkerFinishedPicture({ isShown }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    if (!isShown) {
      setIsFinished(false)
      return undefined
    }
    const timer = setTimeout(() => setIsFinished(true), prefersReducedMotion ? 0 : WORKER_FINISHES_AFTER_MS)
    return () => clearTimeout(timer)
  }, [isShown, prefersReducedMotion])

  return (
    <>
      <div className="day-card">
        <span className="day-card__row">
          <span className="day-card__status">
            <OrderStatusArc progressPercent={isFinished ? 60 : 40} stage={isFinished ? 'ready' : 'in-production'} />
            {isFinished ? 'Spremno' : 'U izradi'}
          </span>
          <span className="day-card__muted day-card__small">rok {exampleOrder.deadlineShort}</span>
        </span>
        <span className="day-card__title">1× Gornji elementi</span>
        <PhotoTiles label="Slike iz radionice" />
        <span className="day-card__buttons"><span className="day-card__button day-card__button--primary">Završi</span></span>
      </div>
      <PhoneNotification title={`${exampleDay.workerName}: gornji elementi su gotovi`} line={`${exampleOrder.title} · upravo`} isOnDark />
    </>
  )
}

export function CustomerMessagePicture() {
  return (
    <div className="day-card">
      <span className="day-card__message">
        Dobar dan, gospodine {exampleOrder.customerSurname}u! Kuhinja je gotova. Dovozimo je sutra, {exampleOrder.deliveryDay}, između 9 i 12h. Za uplatu je ostalo {exampleOrder.leftToPay} din. {exampleDay.workshopName}
      </span>
      <span className="day-card__buttons">
        <span className="day-card__button day-card__button--tonal">Viber</span>
        <span className="day-card__button day-card__button--tonal">WhatsApp</span>
        <span className="day-card__button day-card__button--quiet">SMS</span>
        <span className="day-card__button day-card__button--quiet">Mejl</span>
      </span>
    </div>
  )
}

const DELIVERY_STOPS = [
  { address: 'Bulevar oslobođenja 12', state: 'Predato', isDelivered: true },
  { address: 'Zmaj Jovina 7', state: 'sledeća', isDelivered: false },
  { address: 'Cara Dušana 40', state: 'čeka', isDelivered: false },
]

export function DriverPicture() {
  return (
    <div className="day-card">
      <span className="day-card__muted day-card__small">Današnje isporuke · {exampleDay.driverName}</span>
      {DELIVERY_STOPS.map((stop, index) => (
        <span className="day-card__stop" key={stop.address}>
          <span className="day-card__stop-number">{index + 1}</span>
          <span>{stop.address}</span>
          <span className={stop.isDelivered ? 'day-card__delivered' : 'day-card__muted'}>{stop.state}</span>
        </span>
      ))}
    </div>
  )
}

export function ComplaintPicture() {
  return (
    <div className="day-card">
      <span className="day-card__row">
        <span className="day-card__title">{exampleQuote.title} · {exampleQuote.customer}</span>
        <span className="day-card__muted day-card__small">primljeno 9. 12.</span>
      </span>
      <span>Vrata se ne zatvaraju do kraja.</span>
      <PhotoTiles label="Slike reklamacije" />
      <span className="day-card__deadline">Odgovor do 17. 12. · još 6 dana</span>
      <span className="day-card__buttons"><span className="day-card__button day-card__button--tonal">Pošalji potvrdu o prijemu</span></span>
    </div>
  )
}

function CountingAmount({ amount, isCounting, className = '' }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [shownAmount, setShownAmount] = useState(amount)

  useEffect(() => {
    if (!isCounting || prefersReducedMotion) {
      setShownAmount(amount)
      return undefined
    }
    let frame = 0
    let startedAt = null
    const step = (now) => {
      if (startedAt === null) startedAt = now
      const progress = Math.min((now - startedAt) / COUNT_UP_DURATION_MS, 1)
      setShownAmount(amount * (1 - (1 - progress) ** 3))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [amount, isCounting, prefersReducedMotion])

  return <span className={`day-card__amount ${className}`}>{formatThousands(shownAmount)} <small>din</small></span>
}

export function EveningPicture({ isShown }) {
  return (
    <div className="day-card">
      <span className="day-card__row"><span className="day-card__muted">Za naplatu</span><CountingAmount amount={exampleDay.amountOwed} isCounting={isShown} /></span>
      <span className="day-card__row"><span className="day-card__muted">Zarada ovog meseca</span><CountingAmount amount={exampleDay.profitThisMonth} isCounting={isShown} className="day-card__amount--profit" /></span>
      <span className="day-card__row"><span className="day-card__muted">Danas uplaćeno</span><CountingAmount amount={exampleDay.paidToday} isCounting={isShown} /></span>
    </div>
  )
}
