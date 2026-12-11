import { Button, Typography } from '@/reusable'
import { PRIMARY_COLOR } from '../constants'
import type { PrizeMode } from '../types/prizeRecord'

type ModeTabsProps = {
  mode: PrizeMode
  onModeChange: (mode: PrizeMode) => void
}

export function ModeTabs({ mode, onModeChange }: ModeTabsProps) {
  const tabs = [
    { value: 'vip' as PrizeMode, label: 'VIP MODE' },
    { value: 'normal' as PrizeMode, label: 'NORMAL MODE' },
  ]

  return (
    <div
      className="inline-flex items-center gap-6 border-b border-slate-200"
      role="tablist"
      aria-label="Prize mode"
    >
      {tabs.map((tab) => {
        const active = mode === tab.value

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onModeChange(tab.value)}
            className={`relative -mb-px flex items-center gap-2 px-1 pb-3 pt-1 text-sm font-semibold tracking-wide transition-colors ${
              active ? '' : 'text-slate-400 hover:text-slate-600'
            }`}
            style={active ? { color: PRIMARY_COLOR } : undefined}
          >
            <Typography
              size={14}
              weight={700}
              className="tracking-wide"
              style={active ? { color: PRIMARY_COLOR } : undefined}
            >
              {tab.label}
            </Typography>

            {active && (
              <span
                className="absolute inset-x-0 -bottom-px h-[2.5px] rounded-full"
                style={{ backgroundColor: PRIMARY_COLOR }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
