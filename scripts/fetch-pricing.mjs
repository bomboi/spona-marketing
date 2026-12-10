// Runs before every build: saves Spona's current prices as the site's built-in copy, or keeps the copy in the repo.
import { writeFile } from 'node:fs/promises'

const PRICING_URL = process.env.VITE_PRICING_URL || 'https://moja.spona.app/api/public/pricing'
const BUILT_IN_COPY = new URL('../src/pricing.json', import.meta.url)

try {
  const response = await fetch(PRICING_URL, { signal: AbortSignal.timeout(10000) })
  if (!response.ok) throw new Error(`answered ${response.status}`)
  const pricing = await response.json()
  if (pricing.version !== 1 || !Array.isArray(pricing.plans)) throw new Error('unexpected shape')
  await writeFile(BUILT_IN_COPY, `${JSON.stringify(pricing, null, 2)}\n`)
  console.log('[prices] Saved the current prices from Spona')
} catch (error) {
  console.log(`[prices] Kept the prices in the repo: ${error.message}`)
}
