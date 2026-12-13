import { describe, expect, it } from 'vitest'
import { selectSurprise } from './giftSelection'

describe('gift selection', () => {
  it('prefers undiscovered surprises', () => {
    const selected = selectSurprise(['s01', 's02'], undefined, () => 0)
    expect(selected.id).toBe('s03')
  })

  it('does not repeat the previous gift when all are discovered', () => {
    const allIds = Array.from({ length: 30 }, (_, index) =>
      `s${String(index + 1).padStart(2, '0')}`,
    )
    const selected = selectSurprise(allIds, 's01', () => 0)
    expect(selected.id).not.toBe('s01')
  })
})
