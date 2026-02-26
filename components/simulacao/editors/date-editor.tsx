"use client"

import { cn } from "@/lib/utils"

interface DateEditorProps {
  value: number // day of month 1-28
  onChange: (day: number) => void
}

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

export function DateEditor({ value, onChange }: DateEditorProps) {
  return (
    <div className="px-4 pb-2 pt-3">
      <div className="grid grid-cols-7 gap-2">
        {DAYS.map((day) => {
          const isSelected = day === value
          return (
            <button
              key={day}
              onClick={() => onChange(day)}
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-xs transition-all duration-150",
                isSelected
                  ? "bg-[var(--andes-interactive-loud)] font-semibold text-white scale-110"
                  : "border border-[var(--andes-border-primary)] text-[var(--andes-text-primary)] hover:border-[var(--andes-interactive-loud)]/40",
              )}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}
