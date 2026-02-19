"use client"

import { useRef, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { formatARS } from "@/lib/loan-calc"
import { cn } from "@/lib/utils"

interface StepAmountProps {
  amount: number
  onAmountChange: (value: number) => void
}

export function StepAmount({ amount, onAmountChange }: StepAmountProps) {
  const [popKey, setPopKey] = useState(0)
  const lastPop = useRef(0)

  const handleChange = (values: number[]) => {
    onAmountChange(values[0])
    const now = Date.now()
    if (now - lastPop.current > 80) {
      lastPop.current = now
      setPopKey((k) => k + 1)
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
      <p className="mb-5 text-sm font-medium tracking-wide text-white/40 uppercase">
        ¿Cuánto necesitás?
      </p>

      <div className="mb-7 text-center">
        <span
          key={popKey}
          className={cn(
            "inline-block font-black tabular-nums text-white",
            "text-[clamp(2.4rem,10vw,3.2rem)] leading-none tracking-tight",
            "animate-num-pop",
          )}
        >
          {formatARS(amount)}
        </span>
      </div>

      <Slider
        value={[amount]}
        onValueChange={handleChange}
        min={5000}
        max={500000}
        step={5000}
        className={cn(
          "mb-4",
          "[&_[data-slot=slider-track]]:bg-white/10",
          "[&_[data-slot=slider-range]]:bg-gradient-to-r",
          "[&_[data-slot=slider-range]]:from-[#4f6ef7]",
          "[&_[data-slot=slider-range]]:to-[#7c3aed]",
          "[&_[data-slot=slider-thumb]]:size-5",
          "[&_[data-slot=slider-thumb]]:border-2",
          "[&_[data-slot=slider-thumb]]:border-[#4f6ef7]",
          "[&_[data-slot=slider-thumb]]:bg-white",
          "[&_[data-slot=slider-thumb]]:shadow-lg",
          "[&_[data-slot=slider-thumb]]:shadow-[#4f6ef7]/30",
        )}
        aria-label="Monto del préstamo"
      />

      <div className="flex justify-between text-xs text-white/25">
        <span>$ 5.000</span>
        <span>$ 500.000</span>
      </div>
    </div>
  )
}
