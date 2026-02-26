"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { formatARS } from "@/lib/loan-calc"
import { cn } from "@/lib/utils"

interface Computed {
  monthly: number
  total: number
  interest: number
}

interface StepSummaryProps {
  amount: number
  months: number
  payDay: number
  computed: Computed
  onSave: () => void
}

const rows = (
  amount: number,
  months: number,
  payDay: number,
  computed: Computed,
) => [
  { label: "Monto solicitado", value: formatARS(amount) },
  { label: "Cuota mensual", value: formatARS(computed.monthly), highlight: true },
  { label: "Total a pagar", value: formatARS(computed.total) },
  { label: "Interés total", value: formatARS(computed.interest) },
  { label: "Día de débito", value: `Día ${payDay}`, last: true },
]

export function StepSummary({ amount, months, payDay, computed, onSave }: StepSummaryProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")
  const [saved, setSaved] = useState(false)

  const handleTake = () => {
    if (status !== "idle") return
    setStatus("loading")
    setTimeout(() => setStatus("done"), 2500)
  }

  const handleSave = () => {
    onSave()
    setSaved(true)
  }

  const summaryRows = rows(amount, months, payDay, computed)

  return (
    <div className="animate-step-enter rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
      <p className="mb-5 text-sm font-medium tracking-wide text-white/40 uppercase">
        Tu préstamo, listo
      </p>

      <div className="mb-6 space-y-0 rounded-xl border border-white/8 bg-white/3 overflow-hidden">
        {summaryRows.map(({ label, value, highlight, last }, i) => (
          <div key={i}>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-white/50">{label}</span>
              <span
                className={cn(
                  "tabular-nums",
                  highlight
                    ? "text-lg font-black text-white"
                    : "text-sm font-semibold text-white/80",
                )}
              >
                {value}
              </span>
            </div>
            {!last && <Separator className="bg-white/5" />}
          </div>
        ))}
      </div>

      <Button
        onClick={handleTake}
        disabled={status !== "idle"}
        style={status === "idle" ? { animationIterationCount: 3 } : undefined}
        className={cn(
          "w-full rounded-xl py-6 text-base font-bold transition-all duration-300",
          status === "idle" &&
            "animate-cta-pulse bg-gradient-to-r from-[#4f6ef7] to-[#7c3aed] text-white hover:opacity-90 hover:scale-[1.01]",
          status === "loading" && "bg-white/10 text-white/50 cursor-not-allowed",
          status === "done" && "bg-[#10b981] text-white",
        )}
      >
        {status === "idle" && "Quiero mi préstamo"}
        {status === "loading" && (
          <span className="flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Ya casi es tuyo...
          </span>
        )}
        {status === "done" && "¡Préstamo solicitado! 🎉"}
      </Button>

      {/* Save action */}
      <div className="mt-3 flex items-center justify-center gap-3">
        {!saved ? (
          <button
            onClick={handleSave}
            className="text-sm text-white/30 transition-colors hover:text-white/70"
          >
            Guardar esta simulación
          </button>
        ) : (
          <>
            <span className="text-sm text-[#10b981]/80">✓ Guardada</span>
            <span className="text-white/20">·</span>
            <Link
              href="/simulaciones"
              className="text-sm text-[#4f6ef7]/70 transition-opacity hover:opacity-100"
            >
              Ver mis simulaciones →
            </Link>
          </>
        )}
      </div>

      <p className="mt-3 text-center text-xs text-white/20">
        Tasa anual 79% · Costo financiero estimado · Sujeto a aprobación
      </p>
    </div>
  )
}
