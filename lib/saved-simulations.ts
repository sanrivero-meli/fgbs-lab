const STORAGE_KEY = "fgbs:simulations"

export interface SavedSimulation {
  id: string
  savedAt: number
  amount: number
  months: number
  payDay: number
  monthly: number
  total: number
  interest: number
}

export function getSaved(): SavedSimulation[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedSimulation[]) : []
  } catch {
    return []
  }
}

export function saveSimulation(
  data: Omit<SavedSimulation, "id" | "savedAt">,
): SavedSimulation {
  const entry: SavedSimulation = {
    id: crypto.randomUUID(),
    savedAt: Date.now(),
    ...data,
  }
  const current = getSaved()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...current]))
  return entry
}

export function deleteSimulation(id: string): void {
  const updated = getSaved().filter((s) => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
}
