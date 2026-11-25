import { useEffect, useRef, useState } from 'react'
import NotebookPage, { NOTEBOOK_LINE_COUNT } from './NotebookPage.jsx'
import TodayOnPhone from './TodayOnPhone.jsx'
import { useIsOnScreen, usePrefersReducedMotion } from '../hooks.js'

const FIRST_LINE_DELAY_MS = 250
const LINE_WRITING_MS = 440
const PAUSE_AFTER_WRITING_MS = 1100
const WRITING_DURATION_MS = FIRST_LINE_DELAY_MS + NOTEBOOK_LINE_COUNT * LINE_WRITING_MS + PAUSE_AFTER_WRITING_MS
const PHONE_ARRIVING_MS = 900

export default function HeroPicture() {
  const pictureRef = useRef(null)
  const isOnScreen = useIsOnScreen(pictureRef, 0.3)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [stage, setStage] = useState(prefersReducedMotion ? 'settled' : 'waiting')

  useEffect(() => {
    if (prefersReducedMotion) setStage('settled')
    else if (isOnScreen && stage === 'waiting') setStage('writing')
  }, [isOnScreen, prefersReducedMotion, stage])

  useEffect(() => {
    if (stage === 'writing') {
      const timer = setTimeout(() => setStage('replaced'), WRITING_DURATION_MS)
      return () => clearTimeout(timer)
    }
    if (stage === 'replaced') {
      const timer = setTimeout(() => setStage('settled'), PHONE_ARRIVING_MS)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [stage])

  const isPhoneShown = stage === 'replaced' || stage === 'settled'

  return (
    <div className={`hero__picture hero__picture--${isPhoneShown ? 'replaced' : stage}`} ref={pictureRef}>
      <NotebookPage />
      <TodayOnPhone isShown={stage === 'settled'} />
    </div>
  )
}
