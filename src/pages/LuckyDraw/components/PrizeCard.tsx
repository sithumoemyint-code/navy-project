import { cn } from '@/lib/utils'
import type { PrizeModeConfig } from '../types/luckyDrawTypes'
import { NumberTiles } from './NumberTiles'

interface PrizeCardProps {
  config: PrizeModeConfig
  slots: string[]
  isDrawing: boolean
  onSelectWinner: () => void
}

export function PrizeCard({ config, slots, isDrawing, onSelectWinner }: PrizeCardProps) {
  return (
    <section
      className={cn(
        'w-full max-w-3xl rounded-sm border-2 border-white px-6 py-6 shadow-2xl sm:px-10 sm:py-8',
        config.cardClass,
      )}
    >
      <div className="mb-8 flex flex-col items-stretch gap-4 border-b border-white/30 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-center sm:text-left">
          <p className={cn('text-lg font-semibold italic sm:text-xl', config.accentClass)}>
            {config.prizeLabel}
          </p>
          <p className="text-2xl font-bold italic text-white sm:text-3xl">{config.prizeHighlight}</p>
        </div>
        <div className="hidden h-16 w-px bg-white/80 sm:block" />
        <p className="text-center font-poppins text-2xl font-bold text-white sm:text-right sm:text-3xl md:text-4xl">
          {config.prizeValue}
        </p>
      </div>

      <NumberTiles slots={slots} isDrawing={isDrawing} />

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          disabled={isDrawing}
          onClick={onSelectWinner}
          className={cn(
            'min-w-[200px] rounded-full bg-white px-10 py-3 text-lg font-bold shadow-md transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70',
            config.buttonTextClass,
          )}
        >
          Select Winner
        </button>
      </div>
    </section>
  )
}