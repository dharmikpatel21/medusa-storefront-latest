"use client"

import { HttpTypes } from "@medusajs/types"
import { useMemo, useState } from "react"
import { convertToLocale } from "@lib/util/money"
import {
  filterPricesByRegion,
  groupPriceTiers,
  calculateSavings,
  formatTierLabel,
  PriceTier,
} from "./utils"
import { clx } from "@medusajs/ui"

type QuantityTierSelectorProps = {
  variant: HttpTypes.StoreProductVariant
  region: HttpTypes.StoreRegion
  onTierSelect: (quantity: number, pricePerUnit: number) => void
  selectedQuantity?: number
}

export default function QuantityTierSelector({
  variant,
  region,
  onTierSelect,
  selectedQuantity = 1,
}: QuantityTierSelectorProps) {
  // Filter and group prices into tiers
  const tiers = useMemo(() => {
    const variantWithPrices = variant as any
    const filteredPrices = filterPricesByRegion(
      variantWithPrices.prices,
      region
    )
    return groupPriceTiers(filteredPrices)
  }, [variant, region])

  // If there are no tiers or only one tier, don't show the selector
  if (tiers.length <= 1) {
    return null
  }

  // Base price (first tier, usually quantity 1)
  const basePrice = tiers[0].amount

  return (
    <div className="flex flex-col gap-y-3">
      <div className="text-sm font-medium text-ui-fg-base">
        Quantity Pricing
      </div>
      <div className="flex flex-col gap-y-2">
        {tiers.map((tier) => {
          const isSelected = selectedQuantity === tier.min_quantity
          const savings = calculateSavings(tier.amount, basePrice)
          const totalPrice = tier.amount * tier.min_quantity

          return (
            <button
              key={tier.priceId}
              onClick={() => onTierSelect(tier.min_quantity, tier.amount)}
              className={clx(
                "relative flex items-center justify-between p-3 rounded-lg border transition-all",
                "hover:border-ui-fg-interactive hover:shadow-sm",
                {
                  "border-ui-fg-interactive bg-ui-bg-interactive shadow-sm":
                    isSelected,
                  "border-ui-border-base bg-ui-bg-subtle": !isSelected,
                }
              )}
              type="button"
            >
              <div className="flex flex-col items-start gap-y-1">
                <span
                  className={clx("text-sm font-medium", {
                    "text-ui-fg-interactive": isSelected,
                    "text-ui-fg-base": !isSelected,
                  })}
                >
                  {formatTierLabel(tier)}
                </span>
                <span className="text-xs text-ui-fg-subtle">
                  {convertToLocale({
                    amount: tier.amount,
                    currency_code: tier.currency_code,
                  })}{" "}
                  per unit
                </span>
              </div>
              <div className="flex flex-col items-end gap-y-1">
                <span
                  className={clx("text-sm font-semibold", {
                    "text-ui-fg-interactive": isSelected,
                    "text-ui-fg-base": !isSelected,
                  })}
                >
                  {convertToLocale({
                    amount: totalPrice,
                    currency_code: tier.currency_code,
                  })}
                </span>
                {savings > 0 && (
                  <span className="text-xs font-medium text-green-600">
                    Save {savings}%
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
