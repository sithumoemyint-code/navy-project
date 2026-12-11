import { Typography, Button } from "@/reusable";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";
import type { VipRecord } from "../types/vipTable";
import { Switch } from "@/components/ui/switch";
import type { DataTableColumn } from "@/reusable";
import { PriorityWinningSwitch } from "../components/price-items/PriorityWinningSwitch";

type VipColumnsOptions = {
  activePriorityId: string | null
  onPriorityWinningChange: (id: string, checked: boolean) => void
}

export function getVipData({
  activePriorityId,
  onPriorityWinningChange,
}: VipColumnsOptions): DataTableColumn<VipRecord>[] {
  const headerClassName = 'text-center bg-[#122440] text-white'
  const rowClassName = 'text-center'
  return [
    {
      id: 'id',
      header: 'No',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Typography className="capitalize">{record.id}</Typography>
      ),
    },
    {
      id: 'prize',
      header: 'Prize',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Typography className="capitalize">{record.prize}</Typography>
      ),
    },
   
    {
      id: 'quantity',
      header: 'Quantity',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Typography className="capitalize">{record.quantity}</Typography>
      ),
    },
    {
      id: 'luckyNumber',
      header: 'Lucky Number',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Typography className="capitalize">{record.luckyNumber}</Typography>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Switch
          defaultChecked={record.status === 'active'}
          aria-label="Status"
          className="data-checked:bg-[#139536]"
        />
      ),
    },
    {
      id: 'mode',
      header: 'Mode',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <Typography className="capitalize">{record.mode}</Typography>
      ),
    },
    {
      id: 'priorityWinning',
      header: 'Priority Winning',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
        <PriorityWinningSwitch
          record={record}
          activePriorityId={activePriorityId}
          onChange={onPriorityWinningChange}
        />
      ),
    },
    {
        id: 'script',
        header: 'Script',
        headerClassName, 
        className: rowClassName,
        cell: (record) => (
        <Typography className="capitalize">{record.script}</Typography>
        ),
    },
     {
      id: 'actions',
      header: 'Actions',
      headerClassName, 
      className: rowClassName,
      cell: (record) => (
         <div className="flex items-center justify-center gap-1">
            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => {}}
                aria-label="View detail"
            >
                <FiEye className="size-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => {}}
                aria-label="Edit"
            >
                <FiEdit2 className="size-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => {}}
                aria-label="Delete"
            >
                <FiTrash2 className="size-4" />
            </Button>
            </div>
        
      ),
    },
  ]
}

export function getVipRecords(): VipRecord[] {
  return [
    {
      id: '1',
      prize: 'iPhone 16 Pro Max',
      quantity: 1,
      luckyNumber: 1024,
      status: 'active',
      mode: 'vip',
      priorityWinning: false,
      script: 'Grand Prize Draw',
      action: '',
    },
    {
      id: '2',
      prize: 'Samsung Galaxy S25 Ultra',
      quantity: 2,
      luckyNumber: 2048,
      status: 'active',
      mode: 'vip',
      priorityWinning: false,
      script: 'Loyalty Reward',
      action: '',
    },
    {
      id: '3',
      prize: 'MacBook Pro 14"',
      quantity: 1,
      luckyNumber: 3072,
      status: 'pending',
      mode: 'vip',
      priorityWinning: false,
      script: 'Monthly Jackpot',
      action: '',
    },
    {
      id: '4',
      prize: 'Sony WH-1000XM5 Headphones',
      quantity: 5,
      luckyNumber: 4096,
      status: 'active',
      mode: 'vip',
      priorityWinning: false,
      script: 'Referral Bonus',
      action: '',
    },
    {
      id: '5',
      prize: 'Dyson V15 Vacuum',
      quantity: 3,
      luckyNumber: 5120,
      status: 'inactive',
      mode: 'vip',
      priorityWinning: false,
      script: 'Flash Sale',
      action: '',
    },
    {
      id: '6',
      prize: 'Nintendo Switch OLED',
      quantity: 4,
      luckyNumber: 6144,
      status: 'active',
      mode: 'vip',
      priorityWinning: false,
      script: 'Weekend Special',
      action: '',
    },
    {
      id: '7',
      prize: 'Apple Watch Ultra 2',
      quantity: 2,
      luckyNumber: 7168,
      status: 'pending',
      mode: 'vip',
      priorityWinning: false,
      script: 'Milestone Reward',
      action: '',
    },
    {
      id: '8',
      prize: 'Canon EOS R6 Camera',
      quantity: 1,
      luckyNumber: 8192,
      status: 'inactive',
      mode: 'vip',
      priorityWinning: false,
      script: 'Year End Grand Draw',
      action: '',
    },
  ]
}