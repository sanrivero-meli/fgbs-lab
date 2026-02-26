"use client"

import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export function SimulacaoHeader() {
  return (
    <header className="flex items-center gap-2 px-4 py-3">
      <Link
        href="/"
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--andes-header-button-fill)]"
        aria-label="Voltar"
      >
        <ChevronLeft className="size-5 text-[var(--andes-interactive-icon)]" />
      </Link>
      <h2 className="min-w-0 flex-1 truncate text-center text-base font-bold leading-5 text-[var(--andes-text-primary)]">
        Crédito FGBS
      </h2>
      {/* Spacer to keep title centered */}
      <div className="size-10 shrink-0" />
    </header>
  )
}
