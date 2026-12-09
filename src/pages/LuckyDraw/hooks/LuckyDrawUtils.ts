import { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { INITIAL_DISPLAY_SLOTS, PHONE_SLOT_COUNT, PRIZE_MODES } from '../data/prizeConfig'
import type { PrizeMode } from '../types/luckyDrawTypes'

function randomMyanmarMobile(): string[] {
  const digits: string[] = ['0', '9']
  for (let i = 2; i < PHONE_SLOT_COUNT; i++) {
    digits.push(String(Math.floor(Math.random() * 10)))
  }
  return digits
}

function formatMaskedNumber(slots: string[]): string {
  return slots.join('')
}

export function useLuckyDrawPage() {
  const [mode, setMode] = useState<PrizeMode>('grand')
  const [slots, setSlots] = useState<string[]>([...INITIAL_DISPLAY_SLOTS])
  const [history, setHistory] = useState<string[]>(['096748XXXX5'])
  const [isDrawing, setIsDrawing] = useState(false)

  const config = useMemo(() => PRIZE_MODES[mode], [mode])

  const selectWinner = useCallback(async () => {
    if (isDrawing) return
    setIsDrawing(true)

    const revealed = randomMyanmarMobile()

    for (let step = 0; step < 12; step++) {
      const progress = Math.min(step / 10, 1)
      const next = revealed.map((digit, index) => {
        if (index < 6 || index === PHONE_SLOT_COUNT - 1) {
          return digit
        }
        if (progress >= (index - 5) / 5) {
          return digit
        }
        return Math.random() > 0.55 ? String(Math.floor(Math.random() * 10)) : 'X'
      })
      setSlots(next)
      await new Promise((resolve) => setTimeout(resolve, 120))
    }

    setSlots(revealed)
    const formatted = formatMaskedNumber(revealed)
    setHistory((prev) => [formatted, ...prev.filter((item) => item !== formatted)].slice(0, 8))
    toast.success('Winner selected')
    setIsDrawing(false)
  }, [isDrawing])

  const removeHistoryEntry = useCallback((entry: string) => {
    setHistory((prev) => prev.filter((item) => item !== entry))
  }, [])

  const changeMode = useCallback((next: PrizeMode) => {
    setMode(next)
    setSlots([...INITIAL_DISPLAY_SLOTS])
  }, [])

  return {
    mode,
    config,
    slots,
    history,
    isDrawing,
    selectWinner,
    removeHistoryEntry,
    changeMode,
  }
}