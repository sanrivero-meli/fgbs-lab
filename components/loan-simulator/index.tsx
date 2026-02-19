"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { calcLoan, getAvailableMonths } from "@/lib/loan-calc"
import { StepAmount } from "./step-amount"
import { StepInstallments } from "./step-installments"
import { StepDate } from "./step-date"
import { StepSummary } from "./step-summary"
import { SummaryBar } from "./summary-bar"

export function LoanSimulator() {
  const [amount, setAmount] = useState(50000)
  const [months, setMonths] = useState<number | null>(null)
  const [payDay, setPayDay] = useState<number | null>(null)
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set([1]))

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hasInteractedRef = useRef(false)

  const revealStep = useCallback((step: number) => {
    setVisibleSteps((prev) => {
      if (prev.has(step)) return prev
      return new Set([...prev, step])
    })
  }, [])

  // Auto-advance to step 2 if user never touches slider after 3s
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteractedRef.current) {
        revealStep(2)
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [revealStep])

  const handleAmountChange = useCallback(
    (value: number) => {
      hasInteractedRef.current = true
      setAmount(value)
      const available = getAvailableMonths(value)
      if (months !== null && !available.includes(months)) {
        setMonths(null)
        setVisibleSteps((prev) => {
          const next = new Set(prev)
          next.delete(3)
          next.delete(4)
          return next
        })
      }
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current)
      advanceTimerRef.current = setTimeout(() => revealStep(2), 1000)
    },
    [revealStep, months],
  )

  const handleMonthsChange = (value: number) => {
    setMonths(value)
    revealStep(3)
  }

  const handlePayDayChange = (value: number) => {
    setPayDay(value)
    revealStep(4)
  }

  const availableMonths = getAvailableMonths(amount)

  const computed =
    months !== null ? calcLoan(amount, months) : null

  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 pb-16 pt-4">
      {/* Back link */}
      <Link
        href="/"
        className="absolute left-4 top-4 z-10 text-sm text-white/30 transition-colors hover:text-white/70"
      >
        ← FGBS lab
      </Link>

      {/* Ambient blobs */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-blob-drift absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#4f6ef7]/15 blur-[80px]" />
        <div className="animate-blob-drift-rev absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#7c3aed]/12 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-sm space-y-2">
        <StepAmount amount={amount} onAmountChange={handleAmountChange} />

        {visibleSteps.has(2) && (
          <StepInstallments
            months={months}
            amount={amount}
            availableMonths={availableMonths}
            onMonthsChange={handleMonthsChange}
          />
        )}

        {visibleSteps.has(3) && (
          <StepDate payDay={payDay} onPayDayChange={handlePayDayChange} />
        )}

        {visibleSteps.has(2) && !visibleSteps.has(4) && (
          <SummaryBar
            amount={amount}
            months={months}
            payDay={payDay}
            visibleSteps={visibleSteps}
          />
        )}

        {visibleSteps.has(4) && computed !== null && (
          <StepSummary
            amount={amount}
            months={months!}
            payDay={payDay!}
            computed={computed}
          />
        )}
      </div>
    </div>
  )
}
