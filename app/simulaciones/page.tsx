import Link from "next/link"
import { SavedList } from "@/components/simulaciones/saved-list"

export const metadata = {
  title: "Mis simulaciones · FGBS lab",
}

export default function SimulacionesPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 pb-16 pt-12">
      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="animate-blob-drift absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#4f6ef7]/10 blur-[80px]" />
        <div className="animate-blob-drift-rev absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#7c3aed]/8 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-lg">
        {/* Back */}
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-white/30 transition-colors hover:text-white/70"
        >
          ← FGBS lab
        </Link>

        {/* Header */}
        <header className="mb-8">
          <p className="mb-2 text-xs font-medium tracking-widest text-white/30 uppercase">
            FGBS lab
          </p>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">
            Mis simulaciones
          </h1>
          <p className="text-sm text-white/40">
            Revisá, editá o tomá tus préstamos guardados.
          </p>
        </header>

        <SavedList />
      </div>
    </div>
  )
}
