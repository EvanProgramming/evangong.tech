import { afterEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Projects from './Projects.jsx'

vi.mock('../SideRays/SideRays.jsx', () => ({ default: () => null }))
vi.mock('../ScrambledText/ScrambledText.jsx', () => ({ default: ({ children }) => children }))

afterEach(() => vi.restoreAllMocks())

it('keeps the OverflowBar website and repository independently reachable', () => {
  const open = vi.spyOn(window, 'open').mockReturnValue(null)
  render(<Projects />)
  const row = screen.getByRole('link', { name: 'Open OverflowBar project on GitHub' })
  const repository = within(row).getByRole('link', { name: 'View on GitHub' })
  const website = within(row).getByRole('link', { name: 'Visit OverflowBar' })

  expect(repository).toHaveAttribute('href', 'https://github.com/EvanProgramming/OverflowBar')
  expect(website).toHaveAttribute('href', 'https://overflowbar.top/')
  expect(fireEvent.keyDown(website, { key: 'Enter' })).toBe(true)
  fireEvent.click(website)
  expect(open).not.toHaveBeenCalled()

  fireEvent.keyDown(row, { key: 'Enter' })
  expect(open).toHaveBeenCalledExactlyOnceWith(repository.href, '_blank', 'noopener,noreferrer')
})
