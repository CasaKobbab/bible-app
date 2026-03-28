export interface Bookmark {
  id: string
  book_name: string
  chapter: number
  verse: number
  text: string
  translation: string
  savedAt: number
}

const STORAGE_KEY = 'bible-bookmarks'

function makeId(b: string, ch: number, v: number, tr: string): string {
  return `${b}-${ch}-${v}-${tr}`
}

export function getAll(): Bookmark[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Bookmark[]) : []
  } catch {
    return []
  }
}

export function add(verse: Omit<Bookmark, 'id' | 'savedAt'>): void {
  const all = getAll()
  const id = makeId(verse.book_name, verse.chapter, verse.verse, verse.translation)
  if (all.some((b) => b.id === id)) return
  const entry: Bookmark = { ...verse, id, savedAt: Date.now() }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...all, entry]))
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      throw new Error('Bookmark limit reached')
    }
    throw e
  }
}

export function remove(id: string): void {
  const all = getAll().filter((b) => b.id !== id)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function clear(): void {
  window.localStorage.removeItem(STORAGE_KEY)
}

export function isBookmarked(book: string, chapter: number, verse: number, translation: string): boolean {
  const id = makeId(book, chapter, verse, translation)
  return getAll().some((b) => b.id === id)
}

export function getId(book: string, chapter: number, verse: number, translation: string): string {
  return makeId(book, chapter, verse, translation)
}
