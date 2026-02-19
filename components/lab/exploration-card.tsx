import Link from "next/link"
import { cn } from "@/lib/utils"
import type { Exploration } from "./explorations"

export function ExplorationCard({ slug, title, description, tags, status }: Exploration) {
  return (
    <Link
      href={`/${slug}`}
      className={cn(
        "group block rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md",
        "transition-all duration-300",
        "hover:border-white/20 hover:bg-white/8 hover:-translate-y-0.5",
        "active:translate-y-0 active:bg-white/5",
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <h2 className="text-base font-semibold text-white/90 transition-colors group-hover:text-white">
          {title}
        </h2>
        {status === "wip" && (
          <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/30 uppercase">
            WIP
          </span>
        )}
      </div>

      <p className="mb-4 text-sm leading-relaxed text-white/40">{description}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="text-sm font-medium text-[#4f6ef7] opacity-70 transition-opacity group-hover:opacity-100">
          Explorar →
        </span>
      </div>
    </Link>
  )
}
