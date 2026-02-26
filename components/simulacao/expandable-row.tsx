"use client"

import { type ReactNode } from "react"
import { motion } from "motion/react"
import { Pencil, Calendar } from "lucide-react"
import { SPRING_EXPAND, DIM_DURATION } from "./animation-config"
import { SaveBar } from "./save-bar"

interface ExpandableRowProps {
  id: string
  label: string
  displayValue: string
  icon: "edit" | "calendar"
  isActive: boolean
  isAnyActive: boolean
  onActivate: () => void
  onSave: () => void
  onCancel: () => void
  showSpacer?: boolean
  children: ReactNode
}

export function ExpandableRow({
  label,
  displayValue,
  icon,
  isActive,
  isAnyActive,
  onActivate,
  onSave,
  onCancel,
  showSpacer = true,
  children,
}: ExpandableRowProps) {
  const IconComponent = icon === "edit" ? Pencil : Calendar

  return (
    <motion.div layout="position">
      <motion.div
        initial={false}
        animate={{ height: isActive ? "auto" : 51 }}
        transition={{ type: "spring", ...SPRING_EXPAND }}
        className="overflow-hidden"
        style={{
          opacity: !isActive && isAnyActive ? 0.4 : 1,
          filter: !isActive && isAnyActive ? "saturate(0.5)" : "saturate(1)",
          transition: `opacity ${DIM_DURATION}s, filter ${DIM_DURATION}s`,
          pointerEvents: !isActive && isAnyActive ? "none" : "auto",
        }}
      >
        {!isActive ? (
          /* Collapsed: label + value + icon */
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.12 }}
            className="flex h-[51px] cursor-pointer items-end justify-between px-4"
            onClick={onActivate}
          >
            <div className="min-w-0 flex-1 pb-1.5">
              <p className="text-xs leading-4 text-[var(--andes-text-secondary)]">
                {label}
              </p>
              <p className="mt-2 text-lg font-semibold leading-[22px] text-[var(--andes-text-primary)]">
                {displayValue}
              </p>
            </div>
            <button
              className="ml-3 mb-1.5 flex size-6 shrink-0 items-center justify-center text-[var(--andes-interactive-icon)]"
              aria-label={icon === "edit" ? "Editar" : "Selecionar data"}
            >
              <IconComponent className="size-5" />
            </button>
          </motion.div>
        ) : (
          /* Expanded: label + editor + save bar */
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 pt-3">
              <p className="text-xs leading-4 text-[var(--andes-text-secondary)]">
                {label}
              </p>
            </div>
            {children}
            <SaveBar onSave={onSave} onCancel={onCancel} />
          </motion.div>
        )}
      </motion.div>
      {showSpacer && <div className="h-7" />}
    </motion.div>
  )
}
