import { HttpTypes } from "@medusajs/types"

export type PriceTier = {
  min_quantity: number
  max_quantity: number | null
  amount: number
  currency_code: string
  priceId: string
}

/**
 * Filter prices by region and currency
 */
export function filterPricesByRegion(
  prices: any[] | undefined,
  region: HttpTypes.StoreRegion
): any[] {
  if (!prices || !region) return []

  const regionCurrencyCode = region.currency_code

  return prices.filter((price) => {
    // Check if price matches the region's currency
    if (price.currency_code !== regionCurrencyCode) {
      return false
    }

    // If price has region rules, check if it matches current region
    if (price.rules && Object.keys(price.rules).length > 0) {
      return price.rules.region_id === region.id
    }

    // If no rules, accept it (default price)
    return true
  })
}

/**
 * Group prices into tiers and deduplicate by min_quantity
 */
export function groupPriceTiers(prices: any[]): PriceTier[] {
  if (!prices || prices.length === 0) return []

  // Group by min_quantity, prefer prices with region rules
  const tierMap = new Map<number, PriceTier>()

  prices.forEach((price) => {
    const minQty = price.min_quantity || 1
    const existing = tierMap.get(minQty)

    // Prefer prices with region rules (more specific)
    const hasRules = price.rules && Object.keys(price.rules).length > 0
    const existingHasRules =
      existing?.priceId &&
      prices.find((p) => p.id === existing.priceId)?.rules &&
      Object.keys(prices.find((p) => p.id === existing.priceId)?.rules || {})
        .length > 0

    if (!existing || (!existingHasRules && hasRules)) {
      tierMap.set(minQty, {
        min_quantity: minQty,
        max_quantity: price.max_quantity || null,
        amount: price.amount,
        currency_code: price.currency_code,
        priceId: price.id,
      })
    }
  })

  // Convert to array and sort by min_quantity
  return Array.from(tierMap.values()).sort(
    (a, b) => a.min_quantity - b.min_quantity
  )
}

/**
 * Calculate percentage savings compared to base price
 */
export function calculateSavings(
  currentAmount: number,
  baseAmount: number
): number {
  if (baseAmount === 0) return 0
  const savings = ((baseAmount - currentAmount) / baseAmount) * 100
  return Math.round(savings)
}

/**
 * Format tier label for display (e.g., "1 unit", "3-9 units", "10+ units")
 */
export function formatTierLabel(tier: PriceTier): string {
  const min = tier.min_quantity
  const max = tier.max_quantity

  if (min === 1 && !max) {
    return "1 unit"
  }

  if (!max) {
    return `${min}+ units`
  }

  if (min === max) {
    return `${min} unit${min > 1 ? "s" : ""}`
  }

  return `${min}-${max} units`
}
