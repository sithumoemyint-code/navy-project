import { prizeStockDummyData } from './dummyData'
import type { PrizeRecord, PrizeStockData } from '../types/prizeRecord'

let data: PrizeStockData = structuredClone(prizeStockDummyData)
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function getPrizeStockSnapshot() {
  return data
}

export function subscribePrizeStock(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function updatePrizeRecord(
  mode: keyof PrizeStockData,
  day: keyof PrizeStockData['vip'],
  id: string,
  patch: Partial<PrizeRecord>,
) {
  data = {
    ...data,
    [mode]: {
      ...data[mode],
      [day]: data[mode][day].map((record) =>
        record.id === id ? { ...record, ...patch } : record,
      ),
    },
  }
  emit()
}
