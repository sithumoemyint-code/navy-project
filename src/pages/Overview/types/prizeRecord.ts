export type PrizeMode = 'vip' | 'normal'

export type PrizeDay = 'day1' | 'day2' | 'day3'

export type StockStatus = 'in' | 'out'

export type PrizeRecord = {
  id: string
  no: number
  prize: string
  initialQuantity: number
  reservedAwarded: number
  redeemed: number
  remaining: number
  stock: StockStatus
}

export type PrizeStockData = Record<PrizeMode, Record<PrizeDay, PrizeRecord[]>>
