import { Typography, type DataTableColumn } from '@/reusable'
import type { PrizeRecord } from '../types/prizeRecord'

const stockBadgeClass =
  'inline-flex items-center gap-1.5 text-xs font-semibold'

function StockBadge({ stock }: { stock: PrizeRecord['stock'] }) {
  const isInStock = stock === 'in'

  return (
    <span
      className={`${stockBadgeClass} ${
        isInStock ? 'text-emerald-600' : 'text-red-500'
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          isInStock ? 'bg-emerald-500' : 'bg-red-500'
        }`}
        aria-hidden
      />
      {isInStock ? 'In stock' : 'Out of Stock'}
    </span>
  )
}

const headerClassName = 'bg-[#0F2A43] text-white'

type GetPrizeStockColumnsArgs = {
  onEdit?: (record: PrizeRecord) => void
}

export function getPrizeStockColumns({}: GetPrizeStockColumnsArgs): DataTableColumn<PrizeRecord>[] {
  return [
    {
      id: 'no',
      header: 'No',
      headerClassName,
      cell: (record) => (
        <Typography className="text-slate-700">{record.no}</Typography>
      ),
    },
    {
      id: 'prize',
      header: 'Prize',
      headerClassName,
      cell: (record) => (
        <Typography weight={500} className="text-slate-800">
          {record.prize}
        </Typography>
      ),
    },
    {
      id: 'initialQuantity',
      header: 'Initial Quantity',
      headerClassName,
      cell: (record) => (
        <Typography className="text-slate-700">
          {record.initialQuantity}
        </Typography>
      ),
    },
    {
      id: 'reservedAwarded',
      header: 'Reserved/ Awarded',
      headerClassName,
      cell: (record) => (
        <Typography className="text-slate-700">
          {record.reservedAwarded}
        </Typography>
      ),
    },
    {
      id: 'redeemed',
      header: 'Redeemed',
      headerClassName,
      cell: (record) => (
        <Typography className="text-slate-700">{record.redeemed}</Typography>
      ),
    },
    {
      id: 'stock',
      header: 'Stock',
      headerClassName,
      cell: (record) => <StockBadge stock={record.stock} />,
    },
    {
      id: 'remaining',
      header: 'Remaining',
      headerClassName,
      cell: (record) => (
        <Typography weight={500} className="text-slate-800">
          {record.remaining}
        </Typography>
      ),
    },
  ]
}
