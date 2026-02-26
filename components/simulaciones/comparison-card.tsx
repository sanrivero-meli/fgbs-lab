"use client"

import { Separator } from "@/components/ui/separator"
import { formatARS } from "@/lib/loan-calc"
import type { SavedSimulation } from "@/lib/saved-simulations"
import { cn } from "@/lib/utils"

interface ComparisonCardProps {
  simulations: SavedSimulation[]
}

type MetricKey = "amount" | "months" | "monthly" | "total" | "interest"

interface Metric {
  label: string
  key: MetricKey
  best?: number
  format: (n: number) => string
}

export function ComparisonCard({ simulations }: ComparisonCardProps) {
  const bestMonthly = Math.min(...simulations.map((s) => s.monthly))
  const bestTotal = Math.min(...simulations.map((s) => s.total))
  const bestInterest = Math.min(...simulations.map((s) => s.interest))

  const metrics: Metric[] = [
    { label: "Monto", key: "amount", format: formatARS },
    { label: "Cuotas", key: "months", format: (n) => `${n} cuotas` },
    { label: "Cuota mensual", key: "monthly", best: bestMonthly, format: formatARS },
    { label: "Total a pagar", key: "total", best: bestTotal, format: formatARS },
    { label: "Interés total", key: "interest", best: bestInterest, format: formatARS },
  ]

  return (
    <div className="animate-step-enter rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
      <p className="mb-4 text-sm font-medium tracking-wide text-white/40 uppercase">
        Comparativa
      </p>

      {/* Column headers */}
      <div
        className="mb-3 grid items-end gap-2"
        style={{ gridTemplateColumns: `100px repeat(${simulations.length}, 1fr)` }}
      >
        <div />
        {simulations.map((sim) => (
          <div key={sim.id} className="text-center">
            <span className="text-xs font-semibold tabular-nums text-white/60">
              {formatARS(sim.amount)}
            </span>
            <br />
            <span className="text-[10px] text-white/25">{sim.months}c · día {sim.payDay}</span>
          </div>
        ))}
      </div>

      {/* Metric rows */}
      <div className="overflow-hidden rounded-xl border border-white/8 bg-white/3">
        {metrics.map(({ label, key, best, format }, i) => {
          const values = simulations.map((s) => s[key])
          const allEqual = best !== undefined && values.every((v) => v === best)

          return (
            <div key={label}>
              <div
                className="grid items-center gap-2 px-3 py-2.5"
                style={{ gridTemplateColumns: `100px repeat(${simulations.length}, 1fr)` }}
              >
                <span className="text-xs text-white/50">{label}</span>
                {simulations.map((sim) => {
                  const val = sim[key]
                  const isBest = best !== undefined && val === best && !allEqual

                  return (
                    <span
                      key={sim.id}
                      className={cn(
                        "text-center text-xs font-semibold tabular-nums",
                        isBest ? "text-[#10b981]" : "text-white/80",
                      )}
                    >
                      {format(val)}
                      {isBest && (
                        <span className="ml-1 text-[9px] font-medium text-[#10b981]/60">
                          Menor
                        </span>
                      )}
                    </span>
                  )
                })}
              </div>
              {i < metrics.length - 1 && <Separator className="bg-white/5" />}
            </div>
          )
        })}
      </div>

      <p className="mt-3 text-center text-[10px] text-white/20">
        Menor cuota no siempre significa menor costo total.
      </p>
    </div>
  )
}
