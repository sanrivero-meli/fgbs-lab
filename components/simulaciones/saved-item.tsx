"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { formatARS } from "@/lib/loan-calc"
import { deleteSimulation, type SavedSimulation } from "@/lib/saved-simulations"
import { cn } from "@/lib/utils"

interface SavedItemProps {
  simulation: SavedSimulation
  isExpanded: boolean
  onToggle: () => void
  onDeleted: () => void
  comparing?: boolean
  isSelected?: boolean
}

function relativeDate(ts: number): string {
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return "Ahora mismo"
  if (mins < 60) return `Hace ${mins} min`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `Hace ${hrs}h`
  const days = Math.floor(hrs / 24)
  return `Hace ${days}d`
}

export function SavedItem({ simulation, isExpanded, onToggle, onDeleted, comparing, isSelected }: SavedItemProps) {
  const router = useRouter()
  const [takeStatus, setTakeStatus] = useState<"idle" | "loading" | "done">("idle")
  const { id, savedAt, amount, months, payDay, monthly, total, interest } = simulation

  const handleTake = () => {
    if (takeStatus !== "idle") return
    setTakeStatus("loading")
    setTimeout(() => setTakeStatus("done"), 2500)
  }

  const handleEdit = () => {
    router.push(`/prestamo?amount=${amount}&months=${months}&payDay=${payDay}`)
  }

  const handleDelete = () => {
    deleteSimulation(id)
    onDeleted()
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md",
        "transition-all duration-200",
        isExpanded && "border-white/15 bg-white/7",
        comparing && isSelected && "border-[#4f6ef7]/30 bg-[#4f6ef7]/5",
      )}
    >
      {/* Collapsed row — always visible, click to toggle */}
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        {comparing && (
          <span
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
              isSelected
                ? "border-[#4f6ef7] bg-[#4f6ef7]"
                : "border-white/20 bg-transparent",
            )}
          >
            {isSelected && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 3.5L3.5 6L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
        )}

        <span className="font-semibold tabular-nums text-white/90">
          {formatARS(amount)}
        </span>
        <span className="text-white/20">·</span>
        <span className="text-sm text-white/55">{months} cuotas</span>
        <span className="text-white/20">·</span>
        <span className="text-sm text-white/55">día {payDay}</span>
        <span className="text-white/20">·</span>
        <span className="text-sm font-medium tabular-nums text-white/55">
          {formatARS(monthly)}/mes
        </span>

        {!comparing && (
          <>
            <span className="ml-auto shrink-0 text-xs text-white/25">
              {relativeDate(savedAt)}
            </span>

            <span
              className={cn(
                "text-white/30 transition-transform duration-300 text-xs",
                isExpanded && "rotate-180",
              )}
            >
              ▾
            </span>
          </>
        )}
      </button>

      {/* Expanded detail — cell-birth grow */}
      {isExpanded && (
        <div className="animate-step-enter px-5 pb-5">
          <Separator className="mb-5 bg-white/5" />

          {/* Summary rows */}
          <div className="mb-5 space-y-0 overflow-hidden rounded-xl border border-white/8 bg-white/3">
            {[
              { label: "Monto solicitado", value: formatARS(amount) },
              { label: "Cuota mensual", value: formatARS(monthly), highlight: true },
              { label: "Total a pagar", value: formatARS(total) },
              { label: "Interés total", value: formatARS(interest) },
              { label: "Día de débito", value: `Día ${payDay}`, last: true },
            ].map(({ label, value, highlight, last }, i) => (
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

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button
              onClick={handleTake}
              disabled={takeStatus !== "idle"}
              className={cn(
                "w-full rounded-xl py-5 text-sm font-bold transition-all duration-300",
                takeStatus === "idle" &&
                  "bg-gradient-to-r from-[#4f6ef7] to-[#7c3aed] text-white hover:opacity-90",
                takeStatus === "loading" && "bg-white/10 text-white/50 cursor-not-allowed",
                takeStatus === "done" && "bg-[#10b981] text-white",
              )}
            >
              {takeStatus === "idle" && "Quiero mi préstamo"}
              {takeStatus === "loading" && (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Ya casi es tuyo...
                </span>
              )}
              {takeStatus === "done" && "¡Préstamo solicitado! 🎉"}
            </Button>

            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={handleEdit}
                className="flex-1 rounded-xl py-4 text-sm text-white/50 hover:bg-white/5 hover:text-white"
              >
                Editar
              </Button>
              <Button
                variant="ghost"
                onClick={handleDelete}
                className="flex-1 rounded-xl py-4 text-sm text-white/30 hover:bg-red-500/10 hover:text-red-400"
              >
                Borrar
              </Button>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-white/20">
            Tasa anual 79% · Costo financiero estimado · Sujeto a aprobación
          </p>
        </div>
      )}
    </div>
  )
}
