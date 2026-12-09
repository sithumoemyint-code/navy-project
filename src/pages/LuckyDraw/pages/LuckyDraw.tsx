import { useLuckyDrawPage } from '../hooks/LuckyDrawUtils'
import { DrawHistoryBar } from '../components/DrawHistoryBar'
import { LuckyDrawHeader } from '../components/LuckyDrawHeader'
import { PrizeCard } from '../components/PrizeCard'
import { PrizeModeToggle } from '../components/PrizeModeToggle'

const backgroundUrl = `${import.meta.env.BASE_URL}images/background.webp`

export function LuckyDraw() {
  const { config, slots, history, isDrawing, selectWinner, removeHistoryEntry, changeMode, mode } =
    useLuckyDrawPage()

  return (
    <div className="relative min-h-svh w-full overflow-x-hidden font-poppins">
      <img
        src={backgroundUrl}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1280px] flex-col">
        <LuckyDrawHeader />

        <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 md:px-8">
          <PrizeCard
            config={config}
            slots={slots}
            isDrawing={isDrawing}
            onSelectWinner={selectWinner}
          />
        </main>

        <footer className="flex flex-col items-center gap-4 px-4 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-10 md:pb-10">
          <DrawHistoryBar history={history} onRemove={removeHistoryEntry} />
          <div className="sm:ml-auto">
            <PrizeModeToggle mode={mode} onChange={changeMode} />
          </div>
        </footer>
      </div>
    </div>
  )
}