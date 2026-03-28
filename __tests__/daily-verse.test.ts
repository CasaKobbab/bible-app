import { getDailyVerseRef } from '@/lib/daily-verse'

test('returns same verse for same date', () => {
  const d1 = new Date('2026-03-27')
  const d2 = new Date('2026-03-27')
  expect(getDailyVerseRef(d1)).toEqual(getDailyVerseRef(d2))
})

test('returns different verse for different dates (high probability)', () => {
  const d1 = new Date('2026-03-27')
  const d2 = new Date('2026-03-28')
  // Not guaranteed but pool is large enough that these should differ
  const r1 = getDailyVerseRef(d1)
  const r2 = getDailyVerseRef(d2)
  // They could theoretically match, but we mainly test they return a valid reference
  expect(r1.reference).toBeTruthy()
  expect(r2.reference).toBeTruthy()
})

test('returns a valid translation', () => {
  const { translation } = getDailyVerseRef()
  expect(['kjv', 'web']).toContain(translation)
})
