import { normalizeQuery } from '@/lib/bible-api'

test('normalizes "John 3:16" to "john+3:16"', () => {
  expect(normalizeQuery('John 3:16')).toBe('john+3:16')
})

test('normalizes "john 3 16" to "john+3:16"', () => {
  expect(normalizeQuery('john 3 16')).toBe('john+3:16')
})

test('normalizes "Psalm 23" to "psalm+23"', () => {
  expect(normalizeQuery('Psalm 23')).toBe('psalm+23')
})

test('normalizes keyword "love" to "love"', () => {
  expect(normalizeQuery('love')).toBe('love')
})

test('normalizes "1 Corinthians 13:4" to "1+corinthians+13:4"', () => {
  expect(normalizeQuery('1 Corinthians 13:4')).toBe('1+corinthians+13:4')
})

test('trims whitespace', () => {
  expect(normalizeQuery('  John 3:16  ')).toBe('john+3:16')
})
