"use client"

import { useMemo } from "react"
import { Slider } from "@/components/ui/slider"
import { calcLoanBR, formatBRL } from "@/lib/loan-calc-br"

const MONTHS_OPTIONS = [12, 24, 36, 48, 60, 84, 120]

interface StepInstallmentsProps {
  value: number
  amount: number
  onChange: (v: number) => void
}

// Map slider position (0-6) to actual month values
function positionToMonths(pos: number): number {
  return MONTHS_OPTIONS[Math.round(pos)] ?? MONTHS_OPTIONS[0]
}

function monthsToPosition(months: number): number {
  const idx = MONTHS_OPTIONS.indexOf(months)
  return idx >= 0 ? idx : 0
}

export function StepInstallments({ value, amount, onChange }: StepInstallmentsProps) {
  const position = monthsToPosition(value)
  const computed = useMemo(() => calcLoanBR(amount, value), [amount, value])

  return (
    <div className="flex flex-1 flex-col px-4 pb-14 pt-[72px]">
      <div className="flex flex-col gap-8">
        <p className="text-sm leading-[18px] text-[var(--andes-text-secondary)]">
          Agora, o prazo
        </p>

        {/* Large installments display */}
        <div className="flex items-baseline gap-3">
          <span className="text-[56px] font-normal leading-[66px] tracking-[-1px] text-[var(--andes-text-primary)]">
            {value}
          </span>
          <span className="text-lg text-[var(--andes-text-secondary)]">
            x {formatBRL(computed.monthly, true)}
          </span>
        </div>

        {/* Slider with discrete ticks */}
        <div>
          <Slider
            value={[position]}
            onValueChange={(vals) => onChange(positionToMonths(vals[0]))}
            min={0}
            max={MONTHS_OPTIONS.length - 1}
            step={1}
            className="mb-3 [&_[data-slot=slider-range]]:bg-[var(--andes-interactive-loud)] [&_[data-slot=slider-thumb]]:border-[var(--andes-interactive-loud)] [&_[data-slot=slider-track]]:bg-[var(--andes-border-primary)]"
          />
          <div className="flex justify-between text-xs text-[var(--andes-text-primary)]">
            {MONTHS_OPTIONS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
