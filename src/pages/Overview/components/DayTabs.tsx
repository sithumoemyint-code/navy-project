import { Button } from '@/reusable'
import { DAY_TABS, PRIMARY_COLOR } from '../constants'
import type { PrizeDay } from '../types/prizeRecord'

type DayTabsProps = {
  day: PrizeDay
  onDayChange: (day: PrizeDay) => void
}

export function DayTabs({ day, onDayChange }: DayTabsProps) {
  return (
    <div className="inline-flex items-center gap-2 border border-slate-200 p-2 rounded-2xl" role="group" aria-label="Day">
      {DAY_TABS.map((tab) => {
        const active = day === tab.value

        return (
          <Button
            key={tab.value}
            type="button"
            onClick={() => onDayChange(tab.value as PrizeDay)}
            aria-pressed={active}
            className={`h-9 w-auto rounded-lg px-4 text-sm font-semibold transition-colors ${
              active
                ? 'text-white hover:opacity-90'
                : 'border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700'
            }`}
            style={active ? { backgroundColor: PRIMARY_COLOR } : undefined}
          >
            {tab.label}
          </Button>
        )
      })}
    </div>
  )
}
