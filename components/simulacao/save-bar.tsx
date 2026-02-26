"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"

interface SaveBarProps {
  onSave: () => void
  onCancel: () => void
}

export function SaveBar({ onSave, onCancel }: SaveBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, delay: 0.1 }}
      className="mt-4 flex items-center justify-between px-4 pb-3"
    >
      <button
        onClick={onCancel}
        className="text-sm text-[var(--andes-text-secondary)]"
      >
        Cancelar
      </button>
      <Button
        onClick={onSave}
        className="h-10 rounded-xl bg-[var(--andes-interactive-loud)] px-6 text-sm font-semibold text-white hover:bg-[var(--andes-interactive-loud)]/90"
      >
        Salvar
      </Button>
    </motion.div>
  )
}
