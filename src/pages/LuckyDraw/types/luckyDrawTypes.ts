export type PrizeMode = 'grand' | 'monthly'

export type DigitSlot = string

export interface PrizeModeConfig {
  mode: PrizeMode
  prizeLabel: string
  prizeHighlight: string
  prizeValue: string
  cardClass: string
  accentClass: string
  buttonTextClass: string
}