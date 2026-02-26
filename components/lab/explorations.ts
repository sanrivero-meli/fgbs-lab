export interface Exploration {
  slug: string
  title: string
  description: string
  tags: string[]
  status: "live" | "wip"
}

export const EXPLORATIONS: Exploration[] = [
  {
    slug: "prestamo",
    title: "Simulador de Préstamo",
    description:
      "Progressive disclosure loan configurator with live amortization. Amount, installments, and payment day — step by step.",
    tags: ["Fintech", "UX", "shadcn"],
    status: "live",
  },
  {
    slug: "simulacao",
    title: "Simulação de Empréstimo (BR)",
    description:
      "Multi-stage expandable loan configurator with organic morphing animations, vertical slide-swap values, and spring physics. Andes design system, light theme.",
    tags: ["Fintech", "Andes", "Motion"],
    status: "live",
  },
]
