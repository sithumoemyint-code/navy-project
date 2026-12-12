import { DataTable } from "@/reusable/data-table/DataTable"
import { prizeItemUtils } from "../../hooks/prizeItemUtils"

const Normal = () => {
  const { records, columns, page, pageSize, setPage } = prizeItemUtils()
  return <DataTable
      records={records}
      columns={columns}
      page={page}
      pageSize={pageSize}
      onPageChange={setPage} 
      emptyMessage="No records yet. Submit the form to add one."
      showRowsPerPage={false}
    />
}

export default Normal
