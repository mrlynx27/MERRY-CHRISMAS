import { describe, expect, it } from 'vitest'
import { getAdventAvailability } from './advent'

describe('Advent availability', () => {
  it('returns no available days outside December', () => {
    expect(getAdventAvailability(new Date(2026, 10, 30))).toEqual({
      isAdvent: false,
      availableDays: 0,
    })
  })

  it('uses the real calendar day in December', () => {
    expect(getAdventAvailability(new Date(2026, 11, 13))).toEqual({
      isAdvent: true,
      availableDays: 13,
    })
  })

  it('caps availability at 24', () => {
    expect(getAdventAvailability(new Date(2026, 11, 31)).availableDays).toBe(24)
  })
})
