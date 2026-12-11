import { Button, DataTable, Typography } from '@/reusable'
import { HiOutlineDownload } from 'react-icons/hi'
import { DayTabs } from '../components/DayTabs'
import { ModeTabs } from '../components/ModeTabs'
import { usePrizeStockUtils } from '../hooks/PrizeStockUtils'

export function Overview() {
  const {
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
  } = usePrizeStockUtils()

  return (
    <div className="space-y-5">

    
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ModeTabs mode={mode} onModeChange={handleModeChange} />
        <DayTabs day={day} onDayChange={handleDayChange} />
      </div>

     
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Typography
          weight={700}
          size={22}
          className="text-slate-900"
        >
          Prize Stock Control
        </Typography>

        <Button
          type="button"
          variant="outline"
          className="h-9 w-auto gap-1.5 border-blue-400 bg-white px-4 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-800"
          onClick={onDownloadExcel}
        >
          <HiOutlineDownload className="size-4 text-blue-500" aria-hidden />
          <span className='text-blue-500'>Download Excel</span>
        </Button>
      </div>

     
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <DataTable
          records={records}
          columns={columns}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
          emptyMessage="There have no data."
        />
      </div>
    </div>
  )
}
