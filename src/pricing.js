import { useEffect, useState } from 'react'
import builtInPricing from './pricing.json'

// Spona owns the prices; the copy above is what the last build saw, shown until Spona answers or if it can't.
export const PRICING_URL = import.meta.env.VITE_PRICING_URL || 'https://moja.spona.app/api/public/pricing'

const SUPPORTED_VERSION = 1

const formatDinars = (amount) => `${new Intl.NumberFormat('sr-RS', { maximumFractionDigits: 0 }).format(amount)} din`

const isReadable = (pricing) => pricing && pricing.version === SUPPORTED_VERSION && Array.isArray(pricing.plans)

export function usePricing() {
  const [pricing, setPricing] = useState(builtInPricing)
  useEffect(() => {
    let isStillShown = true
    fetch(PRICING_URL)
      .then((response) => (response.ok ? response.json() : null))
      .then((loaded) => { if (isStillShown && isReadable(loaded)) setPricing(loaded) })
      .catch(() => {})
    return () => { isStillShown = false }
  }, [])
  return pricing
}

/** Everything the price band says, worked out from the prices: the main plan, the small one, and the plan agreed by phone. */
export function describePriceBand(pricing) {
  const findPlan = (name) => pricing.plans.find((plan) => plan.plan === name)
  const discountPrice = (name) => pricing.discountPrices?.[name]
  const standard = findPlan('standard')
  const starter = findPlan('starter')
  const custom = findPlan('custom')

  const standardDiscount = standard && discountPrice('standard')
  const hasStandardDiscount = standardDiscount !== undefined && standardDiscount < standard.regularPrice
  const starterDiscount = starter && discountPrice('starter')
  const hasStarterDiscount = starterDiscount !== undefined && starterDiscount < starter.regularPrice

  return {
    figure: standard ? formatDinars(hasStandardDiscount ? standardDiscount : standard.regularPrice) : null,
    figureCaption: standard?.userLimit ? `mesečno, za do ${standard.userLimit} ljudi` : 'mesečno',
    regularPriceLine: hasStandardDiscount ? `Redovna cena ${formatDinars(standard.regularPrice)}.` : null,
    standardLine: standard?.siteLine || '',
    starterLine: starter
      ? `${starter.siteLine} ${formatDinars(hasStarterDiscount ? starterDiscount : starter.regularPrice)} mesečno${hasStarterDiscount ? ` (redovno ${formatDinars(starter.regularPrice)})` : ''}.`.trim()
      : null,
    customLine: custom ? custom.siteLine : null,
  }
}
