"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Pencil } from "lucide-react"

const DAY_OPTIONS = [5, 10, 15, 20, 30]

interface StepDateProps {
  value: number
  onChange: (day: number) => void
}

export function StepDate({ value, onChange }: StepDateProps) {
  const [customMode, setCustomMode] = useState(false)
  const [customInput, setCustomInput] = useState("")

  const now = new Date()
  const monthName = now.toLocaleDateString("pt-BR", { month: "long" })
  const year = now.getFullYear()
  const displayMonth = `${monthName.charAt(0).toUpperCase()}${monthName.slice(1)} ${year}`

  const handleCustomSubmit = () => {
    const num = parseInt(customInput, 10)
    if (num >= 1 && num <= 28) {
      onChange(num)
      setCustomMode(false)
      setCustomInput("")
    }
  }

  const isPreset = DAY_OPTIONS.includes(value)

  return (
    <div className="flex flex-1 flex-col px-4 pb-14 pt-[108px]">
      <div className="flex flex-col gap-8">
        <p className="text-sm leading-[18px] text-[var(--andes-text-secondary)]">
          Quando prefere pagar?
        </p>

        {/* Large day display */}
        <div className="flex flex-col">
          {customMode ? (
            <input
              type="number"
              min={1}
              max={28}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit()}
              onBlur={handleCustomSubmit}
              autoFocus
              className="w-[173px] border-none bg-transparent text-[56px] font-normal leading-[66px] tracking-[-1px] text-[var(--andes-text-primary)] outline-none"
              placeholder="01"
            />
          ) : (
            <span className="text-[56px] font-normal leading-[66px] tracking-[-1px] text-[var(--andes-text-primary)]">
              {String(value).padStart(2, "0")}
            </span>
          )}
          <span className="text-sm text-[var(--andes-text-secondary)]">
            {displayMonth}
          </span>
        </div>

        {/* Box selector */}
        <div className="grid grid-cols-3 gap-2">
          {DAY_OPTIONS.map((day) => (
            <button
              key={day}
              onClick={() => {
                onChange(day)
                setCustomMode(false)
              }}
              className={cn(
                "flex h-11 items-center justify-center rounded-full border text-sm transition-all duration-200",
                day === value && !customMode
                  ? "border-[var(--andes-interactive-loud)] text-[var(--andes-interactive-loud)] font-medium"
                  : "border-[var(--andes-border-primary)] text-[var(--andes-text-primary)]"
              )}
            >
              {day}
            </button>
          ))}
          <button
            onClick={() => {
              setCustomMode(true)
              setCustomInput("")
            }}
            className={cn(
              "flex h-11 items-center justify-center rounded-full border text-sm transition-all duration-200",
              !isPreset && !customMode
                ? "border-[var(--andes-interactive-loud)] text-[var(--andes-interactive-loud)]"
                : "border-[var(--andes-border-primary)] text-[var(--andes-text-secondary)]"
            )}
          >
            <Pencil className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
