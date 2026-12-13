import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ExperiencePage } from './ExperiencePage'

describe('ExperiencePage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('lights the Christmas World tree', () => {
    const { container } = render(<ExperiencePage experience="christmas-world" />)
    fireEvent.click(screen.getByRole('button', { name: 'Allumer le grand sapin' }))
    expect(container.querySelector('.world-experience__scene--lit')).toBeInTheDocument()
  })

  it('opens a Magic Gift and records the reward', () => {
    vi.useFakeTimers()
    render(<ExperiencePage experience="magic-gifts" />)
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir Golden Hope' }))
    act(() => vi.advanceTimersByTime(950))
    expect(screen.getByText('Warm Christmas Message')).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem('merry-christmas-opened-gifts') ?? '[]')).toContain('gold')
  })

  it('validates and sends a North Star wish', () => {
    vi.useFakeTimers()
    render(<ExperiencePage experience="north-star" />)
    fireEvent.change(screen.getByPlaceholderText('Write something magical...'), {
      target: { value: 'A bright Christmas wish' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'SEND MY WISH' }))
    act(() => vi.advanceTimersByTime(1100))
    expect(screen.getAllByText('A bright Christmas wish').length).toBeGreaterThan(0)
  })

  it('enters Santa’s Secret workshop', () => {
    vi.useFakeTimers()
    render(<ExperiencePage experience="santa-secret" />)
    fireEvent.click(screen.getByRole('button', { name: 'ENTER THE SECRET' }))
    act(() => vi.advanceTimersByTime(1100))
    expect(screen.getByText('LYNX GUIDE')).toBeInTheDocument()
  })
})
