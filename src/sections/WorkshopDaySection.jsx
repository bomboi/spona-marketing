import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion, useIsOnScreen } from '../hooks.js'
import { workshopDayMoments } from '../workshopDayMoments.js'

const MOMENT_COUNT = workshopDayMoments.length

export default function WorkshopDaySection() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const hourButtonRefs = useRef([])
  const isOnScreen = useIsOnScreen(sectionRef)
  const [shownIndex, setShownIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasStartedOnce, setHasStartedOnce] = useState(false)
  const [isPointerOverMoment, setIsPointerOverMoment] = useState(false)
  const [isTimelineAtEnd, setIsTimelineAtEnd] = useState(false)

  useEffect(() => {
    if (!isOnScreen || hasStartedOnce || prefersReducedMotion) return
    setHasStartedOnce(true)
    setIsPlaying(true)
  }, [isOnScreen, hasStartedOnce, prefersReducedMotion])

  useEffect(() => {
    const timeline = timelineRef.current
    const hourButton = hourButtonRefs.current[shownIndex]
    if (!timeline || !hourButton) return
    const centredLeft = hourButton.offsetLeft - timeline.offsetLeft - (timeline.clientWidth - hourButton.offsetWidth) / 2
    const largestLeft = timeline.scrollWidth - timeline.clientWidth
    timeline.scrollTo({ left: Math.max(0, Math.min(centredLeft, largestLeft)), behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [shownIndex, prefersReducedMotion])

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return undefined
    const checkTimelineEnd = () => setIsTimelineAtEnd(timeline.scrollLeft + timeline.clientWidth >= timeline.scrollWidth - 4)
    checkTimelineEnd()
    timeline.addEventListener('scroll', checkTimelineEnd, { passive: true })
    window.addEventListener('resize', checkTimelineEnd)
    return () => {
      timeline.removeEventListener('scroll', checkTimelineEnd)
      window.removeEventListener('resize', checkTimelineEnd)
    }
  }, [])

  function chooseMoment(index) {
    setIsPlaying(false)
    setShownIndex(index)
  }

  function playFromStart() {
    setShownIndex(0)
    setIsPlaying(true)
  }

  function moveWithArrowKeys(event) {
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!direction) return
    event.preventDefault()
    const nextIndex = (shownIndex + direction + MOMENT_COUNT) % MOMENT_COUNT
    chooseMoment(nextIndex)
    hourButtonRefs.current[nextIndex]?.focus()
  }

  const isPaused = !isOnScreen || isPointerOverMoment
  const sectionClasses = ['workshop-day', 'spona-inverse', isPlaying && 'is-playing', isPaused && 'is-paused'].filter(Boolean).join(' ')

  return (
    <section className={sectionClasses} ref={sectionRef} aria-labelledby="workshop-day-title">
      <div className="page-width">
        <div className="section-head">
          <h2 className="section-title" id="workshop-day-title">Jedan dan u radionici.</h2>
          <p className="lead">Ovako izgleda dan sa Sponom. Kliknite na bilo koji sat.</p>
        </div>

        <div
          className={`workshop-day__hours${isTimelineAtEnd ? ' is-at-end' : ''}`}
          ref={timelineRef}
          role="tablist"
          aria-label="Sati u toku dana"
          onKeyDown={moveWithArrowKeys}
        >
          {workshopDayMoments.map((moment, index) => (
            <button
              key={moment.time}
              ref={(element) => { hourButtonRefs.current[index] = element }}
              className={`workshop-day__hour${index < shownIndex ? ' is-passed' : ''}`}
              id={`workshop-hour-${index}`}
              type="button"
              role="tab"
              aria-selected={index === shownIndex}
              aria-controls={`workshop-moment-${index}`}
              tabIndex={index === shownIndex ? 0 : -1}
              onClick={() => chooseMoment(index)}
              onAnimationEnd={() => { if (isPlaying) setShownIndex((index + 1) % MOMENT_COUNT) }}
            >
              <b>{moment.time}</b>
              <span>{moment.label}</span>
            </button>
          ))}
        </div>
        {!isPlaying && hasStartedOnce && (
          <button className="workshop-day__replay" type="button" onClick={playFromStart}>Pusti ponovo</button>
        )}

        <div
          className="workshop-day__moments"
          onMouseEnter={() => setIsPointerOverMoment(true)}
          onMouseLeave={() => setIsPointerOverMoment(false)}
        >
          {workshopDayMoments.map((moment, index) => {
            const isShown = index === shownIndex
            const { Picture } = moment
            return (
              <article
                key={moment.time}
                className={`workshop-moment${isShown ? ' is-shown' : ''}`}
                id={`workshop-moment-${index}`}
                role="tabpanel"
                aria-labelledby={`workshop-hour-${index}`}
                aria-hidden={!isShown}
              >
                <div className="workshop-moment__copy">
                  <span className="workshop-moment__time">{moment.time}</span>
                  <h3>{moment.title}</h3>
                  <p>{moment.text}</p>
                </div>
                <div className="workshop-moment__picture spona-light">
                  <Picture isShown={isShown} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
