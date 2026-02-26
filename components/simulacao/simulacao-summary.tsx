"use client"

import { useMemo, useState } from "react"
import { LayoutGroup } from "motion/react"
import { StatusBar } from "./status-bar"
import { SimulacaoHeader } from "./header"
import { ExpandableRow } from "./expandable-row"
import { AmountEditor } from "./editors/amount-editor"
import { InstallmentsEditor } from "./editors/installments-editor"
import { DateEditor } from "./editors/date-editor"
import { FooterSummary } from "./footer-summary"
import { calcLoanBR, formatBRL } from "@/lib/loan-calc-br"

const MONTHLY_RATE = 0.10
const INSTALLMENT_OPTIONS = [12, 24, 36, 48, 60, 120]

type ActiveRow = "amount" | "months" | "date" | null

export function SimulacaoSummary() {
  // Committed state
  const [amount, setAmount] = useState(100_000)
  const [months, setMonths] = useState(120)
  const [payDay, setPayDay] = useState(16)

  // Active row
  const [activeRow, setActiveRow] = useState<ActiveRow>(null)

  // Draft state (only committed on save)
  const [draftAmount, setDraftAmount] = useState(amount)
  const [draftMonths, setDraftMonths] = useState(months)
  const [draftDay, setDraftDay] = useState(payDay)

  const computed = useMemo(() => calcLoanBR(amount, months), [amount, months])

  const activate = (row: ActiveRow) => {
    if (row === "amount") setDraftAmount(amount)
    if (row === "months") setDraftMonths(months)
    if (row === "date") setDraftDay(payDay)
    setActiveRow(row)
  }

  const save = (row: ActiveRow) => {
    if (row === "amount") setAmount(draftAmount)
    if (row === "months") setMonths(draftMonths)
    if (row === "date") setPayDay(draftDay)
    setActiveRow(null)
  }

  const cancel = () => setActiveRow(null)

  return (
    <div className="relative flex h-full min-h-full flex-col">
      <StatusBar />
      <SimulacaoHeader />

      {/* Title */}
      <div className="px-4 py-2">
        <h1 className="text-2xl font-bold leading-7 text-[var(--andes-text-primary)]">
          Simule seu empréstimo
        </h1>
      </div>

      {/* Data rows */}
      <main className="flex-1 px-0 pb-64 pt-10">
        <LayoutGroup>
          <ExpandableRow
            id="amount"
            label="Valor desejado"
            displayValue={formatBRL(amount)}
            icon="edit"
            isActive={activeRow === "amount"}
            isAnyActive={activeRow !== null}
            onActivate={() => activate("amount")}
            onSave={() => save("amount")}
            onCancel={cancel}
          >
            <AmountEditor
              value={draftAmount}
              onChange={setDraftAmount}
              min={1_000}
              max={500_000}
              step={1_000}
            />
          </ExpandableRow>

          <ExpandableRow
            id="months"
            label="Quantidade de parcelas"
            displayValue={String(months)}
            icon="edit"
            isActive={activeRow === "months"}
            isAnyActive={activeRow !== null}
            onActivate={() => activate("months")}
            onSave={() => save("months")}
            onCancel={cancel}
          >
            <InstallmentsEditor
              value={draftMonths}
              amount={amount}
              onChange={setDraftMonths}
              options={INSTALLMENT_OPTIONS}
            />
          </ExpandableRow>

          <ExpandableRow
            id="date"
            label="Primeira parcela"
            displayValue={`Dia ${payDay}`}
            icon="calendar"
            isActive={activeRow === "date"}
            isAnyActive={activeRow !== null}
            onActivate={() => activate("date")}
            onSave={() => save("date")}
            onCancel={cancel}
            showSpacer={false}
          >
            <DateEditor value={draftDay} onChange={setDraftDay} />
          </ExpandableRow>
        </LayoutGroup>
      </main>

      {/* Footer */}
      <FooterSummary
        months={months}
        monthly={computed.monthly}
        total={computed.total}
        interestRate={MONTHLY_RATE}
      />
    </div>
  )
}
