"use client"

import { Wifi, Signal, Battery } from "lucide-react"

export function StatusBar() {
  return (
    <div className="flex items-end justify-between px-6 pb-2.5 pt-3">
      <span className="text-sm font-medium leading-5 tracking-wide text-[var(--andes-text-primary)]">
        9:30
      </span>
      {/* Camera notch */}
      <div className="absolute left-1/2 top-3 -translate-x-1/2">
        <div className="size-6 rounded-full bg-[var(--andes-text-primary)]" />
      </div>
      <div className="flex items-center gap-1">
        <Wifi className="size-[17px] text-[var(--andes-text-primary)]" />
        <Signal className="size-[17px] text-[var(--andes-text-primary)]" />
        <Battery className="size-[15px] text-[var(--andes-text-primary)]" />
      </div>
    </div>
  )
}
