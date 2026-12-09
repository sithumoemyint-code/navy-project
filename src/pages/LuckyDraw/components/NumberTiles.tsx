import { cn } from '@/lib/utils'

interface NumberTilesProps {
  slots: string[]
  isDrawing?: boolean
}

export function NumberTiles({ slots, isDrawing }: NumberTilesProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {slots.map((char, index) => (
        <div
          key={`${index}-${char}`}
          className={cn(
            'flex h-11 w-9 items-center justify-center rounded-md bg-white text-xl font-bold text-black shadow-sm sm:h-14 sm:w-11 sm:text-2xl',
            isDrawing && 'animate-pulse',
          )}
        >
          {char}
        </div>
      ))}
    </div>
  )
}