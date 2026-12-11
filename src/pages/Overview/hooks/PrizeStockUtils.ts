import { useMemo, useState } from 'react'
import { getPrizeStockColumns } from '../components/PrizeStockTable'
import { getPrizeStockSnapshot } from '../data/prizeStore'
import type { PrizeDay, PrizeMode, PrizeRecord } from '../types/prizeRecord'

function usePrizeStockSnapshot() {
  const [data, setData] = useState(getPrizeStockSnapshot)

  return data
}

export function usePrizeStockUtils() {
  const data = usePrizeStockSnapshot()

  const [mode, setMode] = useState<PrizeMode>('vip')
  const [day, setDay] = useState<PrizeDay>('day1')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const records: PrizeRecord[] = useMemo(
    () => data[mode][day],
    [data, mode, day],
  )

  const columns = useMemo(
    () => getPrizeStockColumns({}),
    [],
  )

  const handleModeChange = (nextMode: PrizeMode) => {
    setMode(nextMode)
    setPage(1)
  }

  const handleDayChange = (nextDay: PrizeDay) => {
    setDay(nextDay)
    setPage(1)
  }

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize)
    setPage(1)
  }

  const onDownloadExcel = () => {
    const header = [
      'No',
      'Prize',
      'Initial Quantity',
      'Reserved/ Awarded',
      'Redeemed',
      'Stock',
      'Remaining',
    ]

    const rows = records.map((record) => [
      record.no,
      record.prize,
      record.initialQuantity,
      record.reservedAwarded,
      record.redeemed,
      record.stock === 'in' ? 'In stock' : 'Out of Stock',
      record.remaining,
    ])

    const escapeCell = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`

    const csv = [header, ...rows]
      .map((row) => row.map(escapeCell).join(','))
      .join('\r\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `prize-stock-${mode}-${day}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return {
    mode,
    day,
    records,
    columns,
    page,
    pageSize,
    setPage,
    handlePageSizeChange,
    handleModeChange,
    handleDayChange,
    onDownloadExcel,
  }
}
