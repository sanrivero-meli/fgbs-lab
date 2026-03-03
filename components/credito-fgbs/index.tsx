"use client"

import { useState, useCallback, useRef } from "react"
import { AnimatePresence, motion } from "motion/react"
import { StatusBar } from "@/components/simulacao/status-bar"
import { StepAmount } from "./step-amount"
import { StepInstallments } from "./step-installments"
import { StepDate } from "./step-date"
import { StepReview } from "./step-review"
import { ViewIndicator } from "./view-indicator"
import { SummaryBar, type SummaryVariant } from "./summary-bar"
import { ChevronDown } from "lucide-react"

const VARIANTS: SummaryVariant[] = ["chips", "subtitle", "bands"]
const VARIANT_LABELS: Record<SummaryVariant, string> = { chips: "A", subtitle: "B", bands: "C" }

const TOTAL_STEPS = 4 // amount, installments, date, review

export function CreditoFGBS() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const [amount, setAmount] = useState(107_000)
  const [months, setMonths] = useState(12)
  const [payDay, setPayDay] = useState(5)
  const [summaryVariant, setSummaryVariant] = useState<SummaryVariant>("bands")

  const navigateTo = useCallback(
    (target: number) => {
      if (target === step || target < 0 || target >= TOTAL_STEPS) return
      setDirection(target > step ? 1 : -1)
      setStep(target)
    },
    [step]
  )

  const goForward = useCallback(() => navigateTo(step + 1), [navigateTo, step])
  const goBack = useCallback(() => navigateTo(step - 1), [navigateTo, step])

  // Trackpad / wheel scroll to navigate steps
  const scrollAccum = useRef(0)
  const scrollLock = useRef(false)
  const prevStep = useRef(step)
  const SCROLL_THRESHOLD = 120

  // Reset lock + accumulator whenever step actually changes
  if (prevStep.current !== step) {
    prevStep.current = step
    scrollAccum.current = 0
    scrollLock.current = true
    setTimeout(() => {
      scrollLock.current = false
    }, 600)
  }

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (step === 3) return

      e.preventDefault()
      if (scrollLock.current) return

      scrollAccum.current += e.deltaY

      if (Math.abs(scrollAccum.current) >= SCROLL_THRESHOLD) {
        const dir = scrollAccum.current > 0 ? 1 : -1
        scrollAccum.current = 0
        navigateTo(step + dir)
      }
    },
    [step, navigateTo]
  )

  const isReview = step === 3

  return (
    <div
      onWheel={handleWheel}
      className="relative flex h-full min-h-full flex-col transition-colors duration-300"
      style={
        isReview
          ? {
              backgroundColor: "#191a2e",
              ["--andes-text-primary" as string]: "#dedfed",
            }
          : undefined
      }
    >
      <StatusBar />

      {/* Header */}
      <header className="flex items-center gap-2 px-4 py-3">
        <button
          onClick={step === 0 ? undefined : goBack}
          className="flex size-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: isReview ? "rgba(255,255,255,0.1)" : "var(--andes-header-button-fill)",
          }}
          aria-label="Voltar"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isReview ? "#dedfed" : "var(--andes-interactive-icon)"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <h2
          className="min-w-0 flex-1 truncate text-center text-base font-bold leading-5"
          style={{ color: isReview ? "#dedfed" : "var(--andes-text-primary)" }}
        >
          Crédito FGBS
        </h2>
        <div className="size-10 shrink-0" />
      </header>

      {/* Task description + summary */}
      {!isReview && (
        <>
          <div className="flex items-center justify-between px-4 pb-1">
            <h1 className="text-2xl font-bold leading-7 text-[var(--andes-text-primary)]">
              Simule seu crédito
            </h1>
            {/* Variant toggle — tap to switch */}
            {step > 0 && (
              <button
                onClick={() =>
                  setSummaryVariant((v) => {
                    const i = VARIANTS.indexOf(v)
                    return VARIANTS[(i + 1) % VARIANTS.length]
                  })
                }
                className="rounded-full border border-[var(--andes-border-primary)] px-3 py-1 text-xs font-semibold text-[var(--andes-interactive-loud)]"
              >
                {VARIANT_LABELS[summaryVariant]}
              </button>
            )}
          </div>
          <SummaryBar
            step={step}
            amount={amount}
            months={months}
            payDay={payDay}
            variant={summaryVariant}
            onNavigate={navigateTo}
          />
        </>
      )}

      {/* Step content */}
      <div className={`relative flex-1 ${isReview ? "overflow-y-auto" : "overflow-hidden"}`}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            initial={{ y: direction === 1 ? 60 : -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: direction === 1 ? -60 : 60, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={isReview ? "" : "absolute inset-0 flex flex-col"}
          >
            {step === 0 && <StepAmount value={amount} onChange={setAmount} />}
            {step === 1 && <StepInstallments value={months} amount={amount} onChange={setMonths} />}
            {step === 2 && <StepDate value={payDay} onChange={setPayDay} />}
            {step === 3 && <StepReview amount={amount} months={months} payDay={payDay} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom area: view indicator + CTA */}
      {!isReview && (
        <div className="flex items-end justify-between px-4 pb-5">
          {step === 2 ? (
            <button
              onClick={goForward}
              className="flex items-center gap-2 rounded-full border border-[var(--andes-border-primary)] py-3 pl-4 pr-5 text-sm font-semibold text-[var(--andes-interactive-loud)]"
            >
              <ChevronDown className="size-4" />
              Revisar e contratar
            </button>
          ) : (
            <button
              onClick={goForward}
              className="rounded-full px-4 py-2 text-xs font-medium text-[var(--andes-text-secondary)] opacity-0 transition-opacity hover:opacity-100"
            >
              Continuar →
            </button>
          )}

          <ViewIndicator pages={TOTAL_STEPS} current={step} onNavigate={navigateTo} />
        </div>
      )}
    </div>
  )
}
