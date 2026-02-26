"use client"

import { Button } from "@/components/ui/button"
import { formatBRL, formatBRLParts } from "@/lib/loan-calc-br"
import { SlideValue } from "./slide-value"

interface FooterSummaryProps {
  months: number
  monthly: number
  total: number
  interestRate: number
}

export function FooterSummary({ months, monthly, total, interestRate }: FooterSummaryProps) {
  const ratePercent = Math.round(interestRate * 100)
  const monthlyParts = formatBRLParts(monthly)

  return (
    <footer
      className="absolute bottom-0 left-0 right-0 z-10 bg-[var(--andes-surface-primary)]"
      style={{ boxShadow: "0 -2px 4px rgba(40, 40, 52, 0.1)" }}
    >
      <div className="mx-auto max-w-[412px] px-4 pt-4">
        {/* Inline summary */}
        <div className="mb-3">
          <p className="text-base font-semibold text-[var(--andes-text-primary)]">
            <SlideValue value={`${months}x de ${monthlyParts.integer}`} height={20} />
            <sup className="text-[10px]">
              <SlideValue value={monthlyParts.cents} height={14} />
            </sup>
          </p>
          <p className="mt-0.5 text-xs text-[var(--andes-text-secondary)]">
            <SlideValue
              value={`total ${formatBRL(total)} · juros ${ratePercent}% ao mês`}
              height={16}
            />
          </p>
        </div>

        {/* CTA */}
        <div className="pb-4">
          <Button
            className="h-12 w-full rounded-xl bg-[var(--andes-interactive-loud)] text-base font-semibold text-white hover:bg-[var(--andes-interactive-loud)]/90"
          >
            Revisar detalhes
          </Button>
        </div>
      </div>
    </footer>
  )
}
