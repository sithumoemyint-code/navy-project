import type { PrizeRecord, PrizeStockData } from '../types/prizeRecord'

function buildRow(
  no: number,
  prize: string,
  initialQuantity: number,
  reservedAwarded: number,
  redeemed: number,
): PrizeRecord {
  const remaining = Math.max(initialQuantity - redeemed, 0)

  return {
    id: String(no),
    no,
    prize,
    initialQuantity,
    reservedAwarded,
    redeemed,
    remaining,
    stock: remaining > 0 ? 'in' : 'out',
  }
}

const vipDay1: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 100, 70, 60),
  buildRow(2, 'Prize 2', 100, 80, 60),
  buildRow(3, 'Prize 3', 100, 120, 100),
  buildRow(4, 'Prize 4', 100, 80, 60),
  buildRow(5, 'Prize 5', 100, 70, 60),
  buildRow(6, 'Prize 6', 100, 100, 100),
  buildRow(7, 'Prize 7', 100, 70, 60),
  buildRow(8, 'Prize 8', 100, 80, 60),
  buildRow(9, 'Prize 9', 100, 80, 60),
]

const vipDay2: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 100, 50, 40),
  buildRow(2, 'Prize 2', 100, 60, 55),
  buildRow(3, 'Prize 3', 100, 90, 90),
  buildRow(4, 'Prize 4', 100, 30, 20),
  buildRow(5, 'Prize 5', 100, 45, 30),
]

const vipDay3: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 100, 20, 10),
  buildRow(2, 'Prize 2', 100, 35, 25),
  buildRow(3, 'Prize 3', 100, 60, 60),
]

const normalDay1: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 200, 120, 100),
  buildRow(2, 'Prize 2', 200, 150, 150),
  buildRow(3, 'Prize 3', 200, 90, 80),
]

const normalDay2: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 200, 80, 60),
  buildRow(2, 'Prize 2', 200, 110, 110),
]

const normalDay3: PrizeRecord[] = [
  buildRow(1, 'Prize 1', 200, 40, 30),
  buildRow(2, 'Prize 2', 200, 70, 70),
  buildRow(3, 'Prize 3', 200, 55, 40),
]

export const prizeStockDummyData: PrizeStockData = {
  vip: {
    day1: vipDay1,
    day2: vipDay2,
    day3: vipDay3,
  },
  normal: {
    day1: normalDay1,
    day2: normalDay2,
    day3: normalDay3,
  },
}
