"use client"

import { useMemo } from "react"
import { Calendar, ChevronDown } from "lucide-react"
import { calcLoanBR, formatBRL } from "@/lib/loan-calc-br"

interface StepReviewProps {
  amount: number
  months: number
  payDay: number
}

function RateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between px-4 py-2">
      <span className="text-xs leading-4 text-[#9292b0]">{label}</span>
      <span className="text-xs leading-4 text-[#9292b0]">{value}</span>
    </div>
  )
}

function TicketRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-start justify-between px-4 py-3">
      <span className={`text-sm leading-[18px] ${bold ? "font-semibold text-[#dedfed]" : "text-[#dedfed]"}`}>
        {label}
      </span>
      <span className={`text-sm leading-[18px] ${bold ? "font-semibold text-[#dedfed]" : "text-[#dedfed]"}`}>
        {value}
      </span>
    </div>
  )
}

export function StepReview({ amount, months, payDay }: StepReviewProps) {
  const computed = useMemo(() => calcLoanBR(amount, months), [amount, months])

  // Placeholder rates (would come from backend in production)
  const iofAmount = Math.round(amount * 0.0038 * 100) / 100

  return (
    <div className="flex min-h-full flex-col bg-[#191a2e]">
      {/* Title */}
      <div className="px-4 py-2">
        <h1 className="text-2xl font-bold leading-7 text-[#dedfed]">
          Revise e aceite o empréstimo
        </h1>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-5 pb-6">
        {/* Ticket / Loan breakdown */}
        <div className="flex flex-col">
          {/* Você recebe */}
          <div className="px-4 py-4">
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-semibold text-[#dedfed]">
                Você recebe {formatBRL(amount)}
              </span>
            </div>
          </div>

          <TicketRow label="Total de juros" value={formatBRL(computed.interest, true)} />
          <TicketRow label="IOF" value={formatBRL(iofAmount, true)} />
          <TicketRow label="Total" value={formatBRL(computed.total, true)} />
          <TicketRow
            label="Você pagará"
            value={`${months}x ${formatBRL(computed.monthly, true)}`}
            bold
          />

          {/* Link */}
          <div className="flex items-center gap-1 px-4 pt-1">
            <span className="text-xs font-semibold text-[#434ce4]">
              Confira detalhes das parcelas
            </span>
            <span className="text-xs text-[#434ce4]">→</span>
          </div>
        </div>

        {/* Due Date */}
        <div className="flex gap-2 px-4 py-3">
          <Calendar className="mt-0.5 size-5 shrink-0 text-[#dedfed]" />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold leading-[18px] text-[#dedfed]">
              Sua data de pagamento é todo dia [{payDay}]
            </span>
            <span className="text-xs leading-4 text-[#dedfed]">
              Caso seja um feriado ou fim de semana, a data mudará para o próximo dia útil.
            </span>
          </div>
        </div>

        {/* Insurance card */}
        <div className="px-4">
          <div className="flex items-center justify-between rounded-[20px] border border-[#d0d4e6] bg-white px-3 py-3">
            <div className="flex items-center gap-2">
              <div className="flex size-4 items-center justify-center rounded-full text-[#282834]">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L10 6H16L11 9.5L13 16L8 12L3 16L5 9.5L0 6H6L8 0Z" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-[#282834]">
                Empréstimo Protegido
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs font-semibold text-[#282834]">
                R$ 9,50 por 3 meses
              </span>
              <span className="text-[10px] text-[#646587]">
                Depois R$ 100,80/mês
              </span>
            </div>
          </div>
        </div>

        {/* Rates table */}
        <div className="flex flex-col">
          <RateRow label="Juros mensais" value="00,00%" />
          <RateRow label="Juros anuais" value="00,00%" />
          <RateRow label="CET mensal" value="00,00%" />
          <RateRow label="CET anuais" value="00,00%" />
          <RateRow label="IOF" value="00,00%" />
          <div className="flex items-start justify-between px-4 py-2">
            <span className="text-xs leading-4 text-[#9292b0]">Total emprestado</span>
            <span className="text-xs leading-4 text-[#9292b0]">R$ 6,59</span>
          </div>
        </div>

        {/* Legal text */}
        <div className="flex flex-col gap-4 px-4">
          <p className="text-xs leading-4 text-[#9292b0]">
            O Mercado Pago atua como correspondente bancário de Instituições Financeiras
            Parceiras, e a oferta pode ser alterada a qualquer momento a critério dessas
            Instituições.
          </p>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-white">
              Ao pressionar &quot;Aceitar Empréstimo&quot;, você:
            </p>
            <p className="text-xs leading-4 text-[#9292b0]">
              Aceita os{" "}
              <span className="font-semibold text-[#434ce4] underline">
                Termos e Condições Gerais
              </span>
              , declara assinada a{" "}
              <span className="font-semibold text-[#434ce4] underline">
                Cédula de Crédito Bancário
              </span>{" "}
              e solicita o empréstimo.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="px-4">
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-[#434ce4] py-3.5 text-sm font-semibold text-white">
            <ChevronDown className="size-4" />
            Revisar e contratar
          </button>
        </div>
      </div>
    </div>
  )
}
