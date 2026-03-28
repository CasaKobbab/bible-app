import type { Translation } from './bible-api'

interface DailyVerseRef {
  reference: string
  translation: Translation
}

// A fixed list of well-known verses for daily selection
const VERSE_POOL: string[] = [
  'john+3:16', 'psalm+23:1', 'romans+8:28', 'philippians+4:13',
  'jeremiah+29:11', 'proverbs+3:5', 'isaiah+40:31', 'matthew+5:9',
  'john+14:6', 'romans+5:8', '1+corinthians+13:4', 'psalm+46:1',
  'matthew+11:28', 'galatians+5:22', 'ephesians+2:8', 'hebrews+11:1',
  'james+1:2', '1+john+4:7', 'revelation+21:4', 'genesis+1:1',
  'psalm+119:105', 'proverbs+22:6', 'romans+12:2', 'colossians+3:23',
  'joshua+1:9', '2+timothy+1:7', 'matthew+6:33', 'luke+1:37',
  'john+15:13', 'psalm+27:1',
]

function hashDate(dateStr: string): number {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0
  }
  return hash
}

export function getDailyVerseRef(date: Date = new Date()): DailyVerseRef {
  const dateStr = date.toISOString().slice(0, 10) // YYYY-MM-DD
  const index = hashDate(dateStr) % VERSE_POOL.length
  return { reference: VERSE_POOL[index], translation: 'kjv' }
}

const SESSION_KEY = 'daily-verse-cache'

interface CachedVerse {
  date: string
  reference: string
  text: string
  book_name: string
  chapter: number
  verse: number
}

export function getCachedDailyVerse(): CachedVerse | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw) as CachedVerse
    const today = new Date().toISOString().slice(0, 10)
    return cached.date === today ? cached : null
  } catch {
    return null
  }
}

export function setCachedDailyVerse(verse: Omit<CachedVerse, 'date'>): void {
  if (typeof window === 'undefined') return
  try {
    const today = new Date().toISOString().slice(0, 10)
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...verse, date: today }))
  } catch {
    // sessionStorage may be unavailable
  }
}
