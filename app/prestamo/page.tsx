import { LoanSimulator } from "@/components/loan-simulator"

export const metadata = {
  title: "Simulador de Préstamo · FGBS lab",
  description: "Progressive disclosure loan configurator with live amortization.",
}

export default function PrestamoPage() {
  return <LoanSimulator />
}
