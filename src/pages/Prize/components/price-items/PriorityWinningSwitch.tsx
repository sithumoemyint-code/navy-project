import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { VipRecord } from "../../types/vipTable"

type PriorityWinningSwitchProps = {
  record: VipRecord
  activePriorityId: string | null
  onChange: (id: string, checked: boolean) => void
}

export function PriorityWinningSwitch({
  record,
  activePriorityId,
  onChange,
}: PriorityWinningSwitchProps) {
  const [open, setOpen] = useState(false)
  const anotherRowIsActive =
    activePriorityId !== null && activePriorityId !== record.id

  function handleCheckedChange(checked: boolean) {
    if (checked && anotherRowIsActive) {
      setOpen(true)
      return
    }
    onChange(record.id, checked)
  }

  return (
    <>
      <Switch
        checked={record.priorityWinning}
        onCheckedChange={handleCheckedChange}
        aria-label="Priority winning"
        className="data-checked:bg-[#139536]"
      />
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Change priority winning?</AlertDialogTitle>
            <AlertDialogDescription>
              Only one prize item can be marked as priority winning. Turning
              this on will turn off the other row.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onChange(record.id, true)
                setOpen(false)
              }}
            >
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
