import { cn } from '@/lib/utils'
import type { PrizeMode } from '../types/luckyDrawTypes'

interface PrizeModeToggleProps {
  mode: PrizeMode
  onChange: (mode: PrizeMode) => void
}

export function PrizeModeToggle({ mode, onChange }: PrizeModeToggleProps) {
  return (
    <div className="flex overflow-hidden rounded-full border border-white/80 bg-white shadow-lg">
      <button
        type="button"
        onClick={() => onChange('monthly')}
        className={cn(
          'px-5 py-2.5 text-sm font-semibold transition sm:px-8 sm:text-base',
          mode === 'monthly' ? 'bg-[#7a1820] text-white' : 'bg-white text-black',
        )}
      >
        Monthly Prize
      </button>
      <button
        type="button"
        onClick={() => onChange('grand')}
        className={cn(
          'px-5 py-2.5 text-sm font-semibold transition sm:px-8 sm:text-base',
          mode === 'grand' ? 'bg-[#0b4f4c] text-white' : 'bg-white text-black',
        )}
      >
        Grand Prize
      </button>
    </div>
  )
}