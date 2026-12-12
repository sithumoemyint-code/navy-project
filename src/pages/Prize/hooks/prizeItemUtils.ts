import { useState } from "react";
import type { VipRecord } from "../types/vipTable";
import { getVipData, getVipRecords } from "../data/vipData";
import { useNavigate } from "react-router-dom";

export function prizeItemUtils() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("vip"); 
  const [records, setRecords] = useState<VipRecord[]>(getVipRecords())
  const [page, setPage] = useState(1)
  const [pageSize, _] = useState(20) 
  
  const activePriorityId =
    records.find((record) => record.priorityWinning)?.id ?? null

  function handlePriorityWinningChange(id: string, checked: boolean) { 
    setRecords((prev) =>
      prev.map((record) => {
        if (record.id === id) return { ...record, priorityWinning: checked } 
        return checked ? { ...record, priorityWinning: false } : record
      })
    )
  }

  const columns = getVipData({
    activePriorityId,
    onPriorityWinningChange: handlePriorityWinningChange,
  })

  return {
    records, 
    columns,
    page,
    pageSize,
    setPage, 
    tab,
    setTab,
    navigate
  }
}
