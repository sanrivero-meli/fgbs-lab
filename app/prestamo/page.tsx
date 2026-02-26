import { LoanSimulator } from "@/components/loan-simulator"

export const metadata = {
  title: "Simulador de Préstamo · FGBS lab",
  description: "Progressive disclosure loan configurator with live amortization.",
}

interface Props {
  searchParams: Promise<{ amount?: string; months?: string; payDay?: string }>
}

export default async function PrestamoPage({ searchParams }: Props) {
  const params = await searchParams
  const initialAmount = params.amount ? Number(params.amount) : undefined
  const initialMonths = params.months ? Number(params.months) : undefined
  const initialPayDay = params.payDay ? Number(params.payDay) : undefined

  return (
    <LoanSimulator
      initialAmount={initialAmount}
      initialMonths={initialMonths}
      initialPayDay={initialPayDay}
    />
  )
}
