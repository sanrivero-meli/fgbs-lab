"use client"

import { Slider } from "@/components/ui/slider"
import { formatBRL } from "@/lib/loan-calc-br"
import { SlideValue } from "../slide-value"

interface AmountEditorProps {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
}

export function AmountEditor({
  value,
  onChange,
  min = 1_000,
  max = 500_000,
  step = 1_000,
}: AmountEditorProps) {
  return (
    <div className="px-4 pb-2 pt-4">
      <div className="mb-5 flex justify-center">
        <SlideValue
          value={formatBRL(value)}
          height={32}
          className="text-2xl font-black tabular-nums text-[var(--andes-text-primary)]"
        />
      </div>
      <Slider
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
        min={min}
        max={max}
        step={step}
        className="mb-3 [&_[data-slot=slider-range]]:bg-[var(--andes-interactive-loud)] [&_[data-slot=slider-thumb]]:border-[var(--andes-interactive-loud)] [&_[data-slot=slider-track]]:bg-[var(--andes-border-primary)]"
      />
      <div className="flex justify-between text-xs text-[var(--andes-text-secondary)]">
        <span>{formatBRL(min)}</span>
        <span>{formatBRL(max)}</span>
      </div>
    </div>
  )
}
