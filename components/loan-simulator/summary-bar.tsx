"use client"

import { formatARS } from "@/lib/loan-calc"
import { cn } from "@/lib/utils"

interface SummaryBarProps {
  amount: number
  months: number | null
  payDay: number | null
  visibleSteps: Set<number>
}

export function SummaryBar({
  amount,
  months,
  payDay,
  visibleSteps,
}: SummaryBarProps) {
  if (!visibleSteps.has(2)) return null

  return (
    <div className="animate-step-enter flex items-center justify-center gap-2 border-t border-white/5 pt-2">
      <span className="text-sm font-semibold tabular-nums text-white/60">
        {formatARS(amount)}
      </span>

      {months !== null && (
        <>
          <span className="text-white/20">·</span>
          <span
            className={cn(
              "text-sm font-medium text-white/60",
              "animate-token-in",
            )}
          >
            {months} cuotas
          </span>
        </>
      )}

      {payDay !== null && (
        <>
          <span className="text-white/20">·</span>
          <span
            className={cn(
              "text-sm font-medium text-white/60",
              "animate-token-in",
            )}
          >
            día {payDay}
          </span>
        </>
      )}
    </div>
  )
}
