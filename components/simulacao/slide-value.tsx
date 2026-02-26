"use client"

import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"

interface SlideValueProps {
  value: string
  className?: string
  height?: number
}

export function SlideValue({ value, className, height = 24 }: SlideValueProps) {
  const offset = Math.round(height * 0.5)

  return (
    <span className="inline-flex overflow-hidden" style={{ height, verticalAlign: "bottom" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: offset, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -offset, opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={cn("inline-block", className)}
          style={{ lineHeight: `${height}px` }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
