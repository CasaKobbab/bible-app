import { render, screen, fireEvent } from '@testing-library/react'
import VerseCard from '@/components/VerseCard'
import * as bookmarks from '@/lib/bookmarks'

jest.mock('@/lib/bookmarks', () => ({
  isBookmarked: jest.fn().mockReturnValue(false),
  add: jest.fn(),
  remove: jest.fn(),
  getId: jest.fn().mockReturnValue('John-3-16-kjv'),
  getAll: jest.fn().mockReturnValue([]),
}))

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: Object.assign(jest.fn(), { success: jest.fn(), error: jest.fn() }),
}))

const verse = { book_name: 'John', chapter: 3, verse: 16, text: 'For God so loved the world' }

test('renders verse reference', () => {
  render(<VerseCard verse={verse} translation="kjv" />)
  expect(screen.getByText(/John 3:16/)).toBeInTheDocument()
})

test('renders verse text', () => {
  render(<VerseCard verse={verse} translation="kjv" />)
  expect(screen.getByText(/For God so loved/)).toBeInTheDocument()
})

test('shows unbookmarked star initially', () => {
  ;(bookmarks.isBookmarked as jest.Mock).mockReturnValue(false)
  render(<VerseCard verse={verse} translation="kjv" />)
  const btn = screen.getByTestId('bookmark-toggle')
  expect(btn).toHaveAttribute('data-bookmarked', 'false')
})

test('toggling bookmark calls add when not bookmarked', () => {
  ;(bookmarks.isBookmarked as jest.Mock).mockReturnValue(false)
  render(<VerseCard verse={verse} translation="kjv" />)
  fireEvent.click(screen.getByTestId('bookmark-toggle'))
  expect(bookmarks.add).toHaveBeenCalled()
})

test('toggling bookmark calls remove when bookmarked', () => {
  ;(bookmarks.isBookmarked as jest.Mock).mockReturnValue(true)
  render(<VerseCard verse={verse} translation="kjv" />)
  fireEvent.click(screen.getByTestId('bookmark-toggle'))
  expect(bookmarks.remove).toHaveBeenCalled()
})
