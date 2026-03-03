"use client"

import { cn } from "@/lib/utils"

interface ViewIndicatorProps {
  pages: number
  current: number
  onNavigate?: (page: number) => void
}

export function ViewIndicator({ pages, current, onNavigate }: ViewIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-full border border-white/30 bg-white/40 px-2 py-1.5 backdrop-blur-sm">
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          onClick={() => onNavigate?.(i)}
          className={cn(
            "rounded-full transition-all duration-300",
            i === current
              ? "h-6 w-2 bg-[var(--andes-text-primary)]"
              : "size-2 bg-[var(--andes-text-primary)]/30"
          )}
          aria-label={`Step ${i + 1}`}
        />
      ))}
    </div>
  )
}
