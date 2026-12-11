import { prizeItemUtils } from "@/pages/Prize/hooks/prizeItemUtils"
import { DataTable } from "@/reusable"

const Vip = () => {
  const { records, columns, page, pageSize, setPage } = prizeItemUtils()
  return (
    <>
      <DataTable
        records={records}
        columns={columns}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage} 
        emptyMessage="No records yet. Submit the form to add one."
        showRowsPerPage={false}
      />
    </>
  )
}

export default Vip
