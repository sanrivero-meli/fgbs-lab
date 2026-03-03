"use client"

import { Slider } from "@/components/ui/slider"
import { formatBRL } from "@/lib/loan-calc-br"

interface StepAmountProps {
  value: number
  onChange: (v: number) => void
}

export function StepAmount({ value, onChange }: StepAmountProps) {
  // Split into currency symbol and number
  const formatted = new Intl.NumberFormat("pt-BR").format(value)

  return (
    <div className="flex flex-1 flex-col px-4 pb-14 pt-[72px]">
      <div className="flex flex-col gap-8">
        <p className="text-sm leading-[18px] text-[var(--andes-text-secondary)]">
          Comece escolhendo quanto você precisa
        </p>

        {/* Large money display */}
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-normal text-[var(--andes-text-secondary)]">
            R$
          </span>
          <span className="text-[56px] font-normal leading-[66px] tracking-[-1px] text-[var(--andes-text-primary)]">
            {formatted}
          </span>
        </div>

        {/* Slider */}
        <div>
          <Slider
            value={[value]}
            onValueChange={(vals) => onChange(vals[0])}
            min={1_000}
            max={500_000}
            step={1_000}
            className="mb-3 [&_[data-slot=slider-range]]:bg-[var(--andes-interactive-loud)] [&_[data-slot=slider-thumb]]:border-[var(--andes-interactive-loud)] [&_[data-slot=slider-track]]:bg-[var(--andes-border-primary)]"
          />
          <div className="flex justify-between text-xs text-[var(--andes-text-primary)]">
            <span>{formatBRL(1_000)}</span>
            <span>{formatBRL(500_000)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
