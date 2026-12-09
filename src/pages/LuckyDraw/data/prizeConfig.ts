import type { PrizeModeConfig } from '../types/luckyDrawTypes'

export const PHONE_SLOT_COUNT = 11

export const INITIAL_DISPLAY_SLOTS: string[] = ['0', '9', '6', '7', '9', '7', 'X', 'X', 'X', 'X', '5']

export const PRIZE_MODES: Record<'grand' | 'monthly', PrizeModeConfig> = {
  grand: {
    mode: 'grand',
    prizeLabel: 'Grand Prize',
    prizeHighlight: 'Winner',
    prizeValue: '100,000,000 Ks',
    cardClass: 'bg-[#0b4f4c]',
    accentClass: 'text-[#f5c542]',
    buttonTextClass: 'text-[#0b4f4c]',
  },
  monthly: {
    mode: 'monthly',
    prizeLabel: 'Monthly Prize',
    prizeHighlight: 'Winner',
    prizeValue: 'iPhone 18 Pro Max',
    cardClass: 'bg-[#7a1820]',
    accentClass: 'text-[#f5c542]',
    buttonTextClass: 'text-[#7a1820]',
  },
}