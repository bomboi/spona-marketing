import SponaLogo from './SponaLogo.jsx'

export function OrderStatusArc({ progressPercent, stage = 'in-production' }) {
  return (
    <svg className={`status-arc status-arc--${stage}`} viewBox="0 0 16 16" aria-hidden="true">
      <circle className="status-arc__track" cx="8" cy="8" r="5.5" />
      {progressPercent > 0 && (
        <circle className="status-arc__progress" cx="8" cy="8" r="5.5" pathLength="100" strokeDasharray={`${progressPercent} 100`} />
      )}
    </svg>
  )
}

export function Chevron() {
  return (
    <svg className="chevron" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}

export function TickInCircle() {
  return (
    <svg className="tick-circle" viewBox="0 0 28 28" aria-hidden="true">
      <circle cx="14" cy="14" r="13" />
      <path d="M8.5 14.5l3.5 3.5 7.5-8" />
    </svg>
  )
}

export function PhoneNotification({ title, line, isOnDark = false }) {
  return (
    <div className={`phone-notification${isOnDark ? ' phone-notification--on-dark spona-inverse' : ''}`}>
      <span className="phone-notification__icon spona-inverse"><SponaLogo className="phone-notification__logo" /></span>
      <span className="phone-notification__text">
        <b>{title}</b>
        <span>{line}</span>
      </span>
    </div>
  )
}
