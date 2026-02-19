"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { calcLoan, formatARS } from "@/lib/loan-calc"
import { cn } from "@/lib/utils"

interface StepInstallmentsProps {
  months: number | null
  amount: number
  availableMonths: number[]
  onMonthsChange: (months: number) => void
}

export function StepInstallments({
  months,
  amount,
  availableMonths,
  onMonthsChange,
}: StepInstallmentsProps) {
  const preview = months ? calcLoan(amount, months) : null

  return (
    <div className="animate-step-enter rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
      <p className="mb-5 text-sm font-medium tracking-wide text-white/40 uppercase">
        ¿En cuántas cuotas?
      </p>

      <ToggleGroup
        type="single"
        value={months?.toString() ?? ""}
        onValueChange={(v) => v && onMonthsChange(Number(v))}
        spacing={2}
        className="mb-4 flex w-full flex-wrap gap-2"
      >
        {availableMonths.map((n) => (
          <ToggleGroupItem
            key={n}
            value={n.toString()}
            aria-label={`${n} cuotas`}
            className={cn(
              "h-11 flex-1 rounded-full border border-white/10 bg-transparent",
              "text-sm font-semibold text-white/50",
              "transition-all duration-200",
              "hover:border-[#4f6ef7]/60 hover:bg-[#4f6ef7]/10 hover:text-white",
              "data-[state=on]:border-[#4f6ef7] data-[state=on]:bg-[#4f6ef7]/20 data-[state=on]:text-white",
              "data-[state=on]:shadow-[0_0_12px_rgba(79,110,247,0.3)]",
              "data-[state=on]:scale-105",
            )}
          >
            {n}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          preview ? "max-h-16 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="animate-token-in rounded-xl bg-white/5 px-4 py-3 text-center">
          <span className="text-xs text-white/40">Cuota estimada · </span>
          <span className="font-bold tabular-nums text-white">
            {preview ? formatARS(preview.monthly) : ""}
          </span>
          <span className="text-xs text-white/40"> / mes</span>
        </div>
      </div>
    </div>
  )
}
