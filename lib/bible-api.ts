export interface BibleVerse {
  book_name: string
  chapter: number
  verse: number
  text: string
}

export interface BibleApiResponse {
  verses: BibleVerse[]
  reference: string
  text: string
  translation_id: string
  translation_name: string
}

export type Translation = 'kjv' | 'web'

const BASE_URL = 'https://bible-api.com'

async function apiFetch(path: string, params?: Record<string, string>): Promise<Response> {
  const search = params ? '?' + new URLSearchParams(params).toString() : ''
  const url = `${BASE_URL}/${path}${search}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Bible API error: ${res.status}`)
  return res
}

export async function getChapter(book: string, chapter: number, translation: Translation = 'kjv'): Promise<BibleVerse[]> {
  const ref = `${book}+${chapter}`
  const res = await apiFetch(ref, { translation })
  const data: BibleApiResponse = await res.json()
  return data.verses
}

export async function getVerse(reference: string, translation: Translation = 'kjv'): Promise<BibleVerse> {
  const res = await apiFetch(reference, { translation })
  const data: BibleApiResponse = await res.json()
  return data.verses[0]
}

export async function searchVerses(query: string, translation: Translation = 'kjv'): Promise<BibleVerse[]> {
  const normalized = normalizeQuery(query)
  try {
    const res = await apiFetch(normalized, { translation })
    const data: BibleApiResponse = await res.json()
    return data.verses
  } catch {
    return []
  }
}

export function normalizeQuery(query: string): string {
  // Normalize "John 3:16" -> "john+3:16", "john 3 16" -> "john+3:16"
  const trimmed = query.trim().toLowerCase()
  // Pattern: "book chapter:verse" or "book chapter verse"
  const match = trimmed.match(/^([a-z\s]+)\s+(\d+)[:\s](\d+)$/)
  if (match) {
    const [, book, chapter, verse] = match
    return `${book.trim().replace(/\s+/g, '+')}+${chapter}:${verse}`
  }
  // Pattern: "book chapter" - whole chapter
  const chapterMatch = trimmed.match(/^([a-z\s]+)\s+(\d+)$/)
  if (chapterMatch) {
    const [, book, chapter] = chapterMatch
    return `${book.trim().replace(/\s+/g, '+')}+${chapter}`
  }
  // Keyword - pass through with spaces replaced
  return trimmed.replace(/\s+/g, '+')
}
