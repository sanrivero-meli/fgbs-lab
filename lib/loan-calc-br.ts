const MONTHLY_RATE = 0.10 // 10% ao mês (from design)

export function calcLoanBR(principal: number, months: number) {
  if (!months || months <= 0) return { monthly: 0, total: 0, interest: 0 }
  const r = MONTHLY_RATE
  const monthly = (principal * r) / (1 - Math.pow(1 + r, -months))
  const total = monthly * months
  return {
    monthly: Math.round(monthly * 100) / 100,
    total: Math.round(total * 100) / 100,
    interest: Math.round((total - principal) * 100) / 100,
  }
}

const fmtBRL = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

const fmtBRLCents = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatBRL(n: number, cents = false): string {
  return cents ? fmtBRLCents.format(n) : fmtBRL.format(n)
}

/** Returns { integer, cents } separately for superscript rendering */
export function formatBRLParts(n: number): { integer: string; cents: string } {
  const abs = Math.abs(n)
  const intPart = Math.floor(abs)
  const centsPart = Math.round((abs - intPart) * 100)
  const fmtInt = new Intl.NumberFormat("pt-BR").format(intPart)
  return {
    integer: `R$ ${fmtInt}`,
    cents: centsPart.toString().padStart(2, "0"),
  }
}

export function formatDateBR(date: Date): string {
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).replace(".", "").replace(" de ", "/")
}
