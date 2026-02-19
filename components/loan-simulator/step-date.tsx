"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

interface StepDateProps {
  payDay: number | null
  onPayDayChange: (day: number) => void
}

export function StepDate({ payDay, onPayDayChange }: StepDateProps) {
  return (
    <div className="animate-step-enter rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
      <p className="mb-5 text-sm font-medium tracking-wide text-white/40 uppercase">
        ¿Qué día del mes pagás?
      </p>

      <ToggleGroup
        type="single"
        value={payDay?.toString() ?? ""}
        onValueChange={(v) => v && onPayDayChange(Number(v))}
        spacing={2}
        className="grid w-full grid-cols-7 gap-1.5"
      >
        {DAYS.map((day) => (
          <ToggleGroupItem
            key={day}
            value={day.toString()}
            aria-label={`Día ${day}`}
            className={cn(
              "aspect-square w-full rounded-lg border border-white/8 bg-transparent p-0",
              "flex items-center justify-center",
              "text-xs font-medium text-white/40",
              "transition-all duration-150",
              "hover:border-[#4f6ef7]/50 hover:bg-[#4f6ef7]/10 hover:text-white",
              "data-[state=on]:border-[#4f6ef7] data-[state=on]:bg-[#4f6ef7]/25 data-[state=on]:text-white",
              "data-[state=on]:shadow-[0_0_10px_rgba(79,110,247,0.35)]",
              "data-[state=on]:scale-110",
            )}
          >
            {day}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
