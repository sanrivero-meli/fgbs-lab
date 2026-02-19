const TEA = 0.79 // 79% Annual Effective Rate (Argentina)

export function calcMonthlyRate(tea = TEA): number {
  return Math.pow(1 + tea, 1 / 12) - 1
}

// Standard amortization: M = P·r / (1 − (1+r)^−n)
export function calcLoan(principal: number, months: number) {
  if (!months || months <= 0) return { monthly: 0, total: 0, interest: 0 }
  const r = calcMonthlyRate()
  const monthly = Math.round((principal * r) / (1 - Math.pow(1 + r, -months)))
  const total = monthly * months
  return {
    monthly,
    total,
    interest: total - principal,
  }
}

const INSTALLMENT_THRESHOLDS: [months: number, minAmount: number][] = [
  [3,       5_000],
  [6,      20_000],
  [12,     50_000],
  [18,    150_000],
  [24,    250_000],
]

export function getAvailableMonths(amount: number): number[] {
  return INSTALLMENT_THRESHOLDS
    .filter(([, min]) => amount >= min)
    .map(([months]) => months)
}

const fmt = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export function formatARS(n: number): string {
  return fmt.format(n)
}
