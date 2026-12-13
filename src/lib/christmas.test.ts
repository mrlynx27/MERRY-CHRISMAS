import { describe, expect, it } from 'vitest'
import { getCountdown, getNextChristmas } from './christmas'

describe('Christmas countdown', () => {
  it('uses the current year before Christmas', () => {
    expect(getNextChristmas(new Date(2026, 9, 1)).getFullYear()).toBe(2026)
  })

  it('uses the following year after Christmas', () => {
    expect(getNextChristmas(new Date(2026, 11, 26)).getFullYear()).toBe(2027)
  })

  it('shows the Christmas-day state', () => {
    expect(getCountdown(new Date(2026, 11, 25, 12)).isChristmasDay).toBe(true)
  })

  it('returns the expected countdown values', () => {
    expect(
      getCountdown(new Date(2026, 11, 24, 20, 30, 15)),
    ).toEqual({
      days: 0,
      hours: 3,
      minutes: 29,
      seconds: 45,
      isChristmasDay: false,
    })
  })
})
