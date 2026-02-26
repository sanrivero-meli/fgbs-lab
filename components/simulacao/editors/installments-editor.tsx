"use client"

import { cn } from "@/lib/utils"
import { calcLoanBR, formatBRL } from "@/lib/loan-calc-br"

interface InstallmentsEditorProps {
  value: number
  amount: number
  onChange: (v: number) => void
  options: number[]
}

export function InstallmentsEditor({
  value,
  amount,
  onChange,
  options,
}: InstallmentsEditorProps) {
  const estimated = calcLoanBR(amount, value)

  return (
    <div className="px-4 pb-2 pt-4">
      <div className="flex flex-wrap gap-2">
        {options.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={cn(
              "h-10 flex-1 rounded-full border text-sm font-medium transition-all duration-200",
              n === value
                ? "border-[var(--andes-interactive-loud)] bg-[var(--andes-interactive-loud)]/15 text-[var(--andes-interactive-loud)] scale-105"
                : "border-[var(--andes-border-primary)] text-[var(--andes-text-secondary)] hover:border-[var(--andes-interactive-loud)]/40"
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-[var(--andes-text-secondary)]">
        Parcela estimada:{" "}
        <strong className="text-[var(--andes-text-primary)]">
          {formatBRL(estimated.monthly, true)}
        </strong>
        /mês
      </p>
    </div>
  )
}
