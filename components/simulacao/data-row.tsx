"use client"

import { useEffect, useRef, useState } from "react"
import { Pencil, Calendar, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface DataRowProps {
  label: string
  value: string
  icon: "edit" | "calendar"
  showDivider?: boolean
  inputType?: "number" | "date" | "select"
  inputProps?: {
    min?: number
    max?: number
    step?: number
    options?: number[]
  }
  rawValue: number | string
  onValueChange: (value: number | string) => void
}

export function DataRow({
  label,
  value,
  icon,
  showDivider = true,
  inputType = "number",
  inputProps,
  rawValue,
  onValueChange,
}: DataRowProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(String(rawValue))
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null)

  useEffect(() => {
    if (editing) {
      setDraft(String(rawValue))
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [editing, rawValue])

  const commit = () => {
    setEditing(false)
    if (inputType === "date") {
      onValueChange(draft)
    } else {
      const num = Number(draft)
      if (!isNaN(num) && num > 0) onValueChange(num)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") commit()
    if (e.key === "Escape") setEditing(false)
  }

  const IconComponent = icon === "edit" ? Pencil : Calendar

  return (
    <div>
      <div className="flex h-[51px] items-end justify-between px-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs leading-4 text-[var(--andes-text-secondary)]">
            {label}
          </p>
          <div className="mt-2">
            {editing ? (
              <div className="flex items-center gap-2">
                {inputType === "select" && inputProps?.options ? (
                  <select
                    ref={inputRef as React.RefObject<HTMLSelectElement>}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={commit}
                    onKeyDown={handleKeyDown}
                    className="h-8 rounded-lg border border-[var(--andes-border-primary)] bg-white px-2 text-sm text-[var(--andes-text-primary)] outline-none focus:border-[var(--andes-interactive-loud)]"
                  >
                    {inputProps.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    type={inputType}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={commit}
                    onKeyDown={handleKeyDown}
                    min={inputProps?.min}
                    max={inputProps?.max}
                    step={inputProps?.step}
                    className={cn(
                      "h-8 rounded-lg border border-[var(--andes-border-primary)] bg-white px-2 text-sm text-[var(--andes-text-primary)] outline-none focus:border-[var(--andes-interactive-loud)]",
                      inputType === "number" ? "w-32" : "w-40",
                    )}
                  />
                )}
                <button
                  onClick={commit}
                  className="flex size-6 items-center justify-center rounded-md bg-[var(--andes-interactive-loud)] text-white"
                  aria-label="Confirmar"
                >
                  <Check className="size-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-lg font-semibold leading-[22px] text-[var(--andes-text-primary)]">
                {value}
              </p>
            )}
          </div>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="ml-3 flex size-6 shrink-0 items-center justify-center text-[var(--andes-interactive-icon)]"
            aria-label={icon === "edit" ? "Editar" : "Selecionar data"}
          >
            <IconComponent className="size-5" />
          </button>
        )}
      </div>
      {showDivider && <div className="h-7" />}
    </div>
  )
}
