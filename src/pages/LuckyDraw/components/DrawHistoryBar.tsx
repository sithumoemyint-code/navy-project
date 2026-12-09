import { Trash2 } from 'lucide-react'

interface DrawHistoryBarProps {
  history: string[]
  onRemove: (entry: string) => void
}

export function DrawHistoryBar({ history, onRemove }: DrawHistoryBarProps) {
  if (history.length === 0) return null

  return (
    <div className="flex max-w-full flex-wrap items-center justify-center gap-3">
      {history.slice(0, 4).map((entry) => (
        <div
          key={entry}
          className="flex items-center gap-3 rounded-full bg-white px-5 py-2 text-base font-semibold text-black shadow-md"
        >
          <span className="font-mono tracking-wide">{entry}</span>
          <button
            type="button"
            aria-label={`Remove ${entry}`}
            onClick={() => onRemove(entry)}
            className="text-brand hover:text-brand-hover transition"
          >
            <Trash2 className="size-5" strokeWidth={2.25} />
          </button>
        </div>
      ))}
    </div>
  )
}