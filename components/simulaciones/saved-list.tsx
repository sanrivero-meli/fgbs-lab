"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getSaved, type SavedSimulation } from "@/lib/saved-simulations"
import { SavedItem } from "./saved-item"
import { ComparisonCard } from "./comparison-card"

const MAX_COMPARE = 3

export function SavedList() {
  const [simulations, setSimulations] = useState<SavedSimulation[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [comparing, setComparing] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    setSimulations(getSaved())
  }, [])

  const refresh = () => {
    setSimulations(getSaved())
    setExpandedId(null)
  }

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else if (next.size < MAX_COMPARE) {
        next.add(id)
      }
      return next
    })
  }

  const enterCompare = () => {
    setComparing(true)
    setExpandedId(null)
  }

  const exitCompare = () => {
    setComparing(false)
    setSelectedIds(new Set())
  }

  if (simulations.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <div className="text-4xl opacity-30">📋</div>
        <p className="text-sm text-white/40">Todavía no guardaste ninguna simulación.</p>
        <Link
          href="/prestamo"
          className="text-sm font-medium text-[#4f6ef7] opacity-70 hover:opacity-100 transition-opacity"
        >
          Creá tu primera simulación →
        </Link>
      </div>
    )
  }

  const selectedSims = simulations.filter((s) => selectedIds.has(s.id))

  return (
    <div className="space-y-3">
      {/* Header bar — compare toggle */}
      {simulations.length >= 2 && (
        <div className="flex items-center justify-between">
          {comparing ? (
            <span className="text-xs tabular-nums text-white/40">
              {selectedIds.size}/{MAX_COMPARE} seleccionadas
            </span>
          ) : (
            <span />
          )}

          <button
            onClick={comparing ? exitCompare : enterCompare}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/10 hover:text-white/70"
          >
            {comparing ? "Salir" : "Comparar"}
          </button>
        </div>
      )}

      {/* Simulation list */}
      <div className="space-y-2">
        {simulations.map((sim) => (
          <SavedItem
            key={sim.id}
            simulation={sim}
            isExpanded={!comparing && expandedId === sim.id}
            onToggle={() => comparing ? toggleSelect(sim.id) : toggleExpand(sim.id)}
            onDeleted={refresh}
            comparing={comparing}
            isSelected={selectedIds.has(sim.id)}
          />
        ))}
      </div>

      {/* Comparison card */}
      {comparing && selectedSims.length >= 2 && (
        <ComparisonCard simulations={selectedSims} />
      )}
    </div>
  )
}
