"use client"

import { useMemo } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown } from "lucide-react"
import { calcLoanBR, formatBRL } from "@/lib/loan-calc-br"

export type SummaryVariant = "chips" | "subtitle" | "bands"

interface SummaryBarProps {
  step: number
  amount: number
  months: number
  payDay: number
  variant: SummaryVariant
  onNavigate: (step: number) => void
}

interface EntryData {
  label: string
  targetStep: number
}

function useEntries(step: number, amount: number, months: number, payDay: number): EntryData[] {
  return useMemo(() => {
    const entries: EntryData[] = []
    const computed = calcLoanBR(amount, months)

    if (step >= 1) {
      entries.push({ label: `Você recebe ${formatBRL(amount)}`, targetStep: 0 })
    }
    if (step >= 2) {
      entries.push({
        label: `Paga em ${months}x de ${formatBRL(computed.monthly, true)}`,
        targetStep: 1,
      })
    }
    if (step >= 3) {
      entries.push({ label: `Todo dia ${payDay}`, targetStep: 2 })
    }
    return entries
  }, [step, amount, months, payDay])
}

/* ── Variant A: Inline Chips ── */
function ChipsVariant({
  entries,
  onNavigate,
}: {
  entries: EntryData[]
  onNavigate: (step: number) => void
}) {
  if (entries.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 px-4 pb-2">
      <AnimatePresence>
        {entries.map((entry) => (
          <motion.button
            key={entry.targetStep}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            onClick={() => onNavigate(entry.targetStep)}
            className="rounded-full border border-[var(--andes-border-primary)] px-3 py-1.5 text-xs font-medium text-[var(--andes-text-secondary)] transition-colors hover:border-[var(--andes-interactive-loud)] hover:text-[var(--andes-interactive-loud)]"
          >
            {entry.label}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ── Variant B: Header Subtitle ── */
function SubtitleVariant({
  entries,
  onNavigate,
}: {
  entries: EntryData[]
  onNavigate: (step: number) => void
}) {
  if (entries.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 pb-2"
    >
      <p className="text-sm leading-5 text-[var(--andes-text-secondary)]">
        {entries.map((entry, i) => (
          <span key={entry.targetStep}>
            {i > 0 && <span className="mx-1.5 opacity-40">·</span>}
            <button
              onClick={() => onNavigate(entry.targetStep)}
              className="transition-colors hover:text-[var(--andes-interactive-loud)]"
            >
              {entry.label}
            </button>
          </span>
        ))}
      </p>
    </motion.div>
  )
}

/* ── Variant C: Stacked Color Bands (BTG-inspired) ── */
const BAND_COLORS = [
  "rgba(67, 76, 228, 0.08)",  // lightest
  "rgba(67, 76, 228, 0.14)",  // medium
  "rgba(67, 76, 228, 0.22)",  // darkest
]

function BandsVariant({
  entries,
  onNavigate,
}: {
  entries: EntryData[]
  onNavigate: (step: number) => void
}) {
  if (entries.length === 0) return null

  return (
    <div className="flex flex-col">
      <AnimatePresence>
        {entries.map((entry, i) => (
          <motion.button
            key={entry.targetStep}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 48 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
              mass: 0.8,
            }}
            onClick={() => onNavigate(entry.targetStep)}
            className="flex w-full shrink-0 items-center justify-between overflow-hidden px-4"
            style={{ backgroundColor: BAND_COLORS[i] ?? BAND_COLORS[2] }}
          >
            <span className="text-sm font-medium text-[var(--andes-text-primary)]">
              {entry.label}
            </span>
            <ChevronDown className="size-4 text-[var(--andes-text-secondary)]" />
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function SummaryBar({ step, amount, months, payDay, variant, onNavigate }: SummaryBarProps) {
  const entries = useEntries(step, amount, months, payDay)

  if (variant === "chips") {
    return <ChipsVariant entries={entries} onNavigate={onNavigate} />
  }
  if (variant === "subtitle") {
    return <SubtitleVariant entries={entries} onNavigate={onNavigate} />
  }
  return <BandsVariant entries={entries} onNavigate={onNavigate} />
}
