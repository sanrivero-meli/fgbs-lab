import { ExplorationCard } from "@/components/lab/exploration-card"
import { EXPLORATIONS } from "@/components/lab/explorations"

export default function LabPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 pb-16 pt-12">
      {/* Ambient blobs */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-blob-drift absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#4f6ef7]/10 blur-[80px]" />
        <div className="animate-blob-drift-rev absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#7c3aed]/8 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-lg">
        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-xs font-medium tracking-widest text-white/30 uppercase">
            FGBS lab
          </p>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">
            Explorations
          </h1>
          <p className="text-sm text-white/40">
            A collection of interactive experiments and UI prototypes.
          </p>
        </header>

        {/* Grid */}
        <div className="space-y-3">
          {EXPLORATIONS.map((exploration) => (
            <ExplorationCard key={exploration.slug} {...exploration} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/5 pt-6 text-center">
          <p className="text-xs text-white/20">© 2026 UX Merchant</p>
        </footer>
      </div>
    </div>
  )
}
