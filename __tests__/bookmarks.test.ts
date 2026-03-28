import { add, remove, getAll, clear, isBookmarked, getId } from '@/lib/bookmarks'

const mockStorage: Record<string, string> = {}

beforeEach(() => {
  Object.keys(mockStorage).forEach((k) => delete mockStorage[k])
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (k: string) => mockStorage[k] ?? null,
      setItem: (k: string, v: string) => { mockStorage[k] = v },
      removeItem: (k: string) => { delete mockStorage[k] },
      clear: () => Object.keys(mockStorage).forEach((k) => delete mockStorage[k]),
    },
    writable: true,
    configurable: true,
  })
})

const verse = { book_name: 'John', chapter: 3, verse: 16, text: 'For God so loved...', translation: 'kjv' }

test('getAll returns empty array when no bookmarks', () => {
  expect(getAll()).toEqual([])
})

test('add stores a bookmark', () => {
  add(verse)
  const all = getAll()
  expect(all).toHaveLength(1)
  expect(all[0].book_name).toBe('John')
  expect(all[0].verse).toBe(16)
})

test('add does not duplicate', () => {
  add(verse)
  add(verse)
  expect(getAll()).toHaveLength(1)
})

test('remove deletes the bookmark', () => {
  add(verse)
  const id = getId(verse.book_name, verse.chapter, verse.verse, verse.translation)
  remove(id)
  expect(getAll()).toHaveLength(0)
})

test('clear removes all bookmarks', () => {
  add(verse)
  add({ ...verse, verse: 17 })
  clear()
  expect(getAll()).toHaveLength(0)
})

test('isBookmarked returns true after add', () => {
  add(verse)
  expect(isBookmarked(verse.book_name, verse.chapter, verse.verse, verse.translation)).toBe(true)
})

test('isBookmarked returns false after remove', () => {
  add(verse)
  const id = getId(verse.book_name, verse.chapter, verse.verse, verse.translation)
  remove(id)
  expect(isBookmarked(verse.book_name, verse.chapter, verse.verse, verse.translation)).toBe(false)
})
