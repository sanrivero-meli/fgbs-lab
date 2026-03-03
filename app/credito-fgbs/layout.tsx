import { Inter } from "next/font/google"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export default function CreditoFGBSLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-900 p-8">
      {/* Phone bezel */}
      <div className="relative h-[892px] w-[412px] shrink-0 overflow-hidden rounded-[40px] border-[8px] border-neutral-800 shadow-2xl">
        {/* Andes light-mode content */}
        <div
          className={`${inter.variable} h-full overflow-y-auto font-[family-name:var(--font-inter)]`}
          style={{
            ["--andes-text-primary" as string]: "#282834",
            ["--andes-text-secondary" as string]: "#646587",
            ["--andes-text-inverse" as string]: "#ffffff",
            ["--andes-border-primary" as string]: "#d0d4e6",
            ["--andes-bg-primary" as string]: "#ffffff",
            ["--andes-surface-primary" as string]: "#ffffff",
            ["--andes-interactive-loud" as string]: "#434ce4",
            ["--andes-interactive-icon" as string]: "#434ce4",
            ["--andes-header-button-fill" as string]: "#e9f1ff",
            ["--andes-dark-bg" as string]: "#191a2e",
            ["--andes-dark-text-primary" as string]: "#dedfed",
            ["--andes-dark-text-secondary" as string]: "#9292b0",
            backgroundColor: "#ffffff",
            color: "#282834",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
