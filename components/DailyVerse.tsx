'use client'
import { useEffect, useState } from 'react'
import { getVerse, BibleVerse } from '@/lib/bible-api'
import { getDailyVerseRef, getCachedDailyVerse, setCachedDailyVerse } from '@/lib/daily-verse'
import VerseCard from './VerseCard'

export default function DailyVerse() {
  const [verse, setVerse] = useState<BibleVerse | null>(null)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cached = getCachedDailyVerse()
    if (cached) {
      setVerse({ book_name: cached.book_name, chapter: cached.chapter, verse: cached.verse, text: cached.text })
      setLoading(false)
      return
    }
    const { reference, translation } = getDailyVerseRef()
    getVerse(reference, translation)
      .then((v) => {
        setVerse(v)
        setCachedDailyVerse({ reference, text: v.text, book_name: v.book_name, chapter: v.chapter, verse: v.verse })
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 animate-pulse">
      <div className="h-4 bg-amber-100 rounded w-1/3 mb-3" />
      <div className="h-6 bg-amber-100 rounded w-full mb-2" />
      <div className="h-6 bg-amber-100 rounded w-4/5" />
    </div>
  )

  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700">
      Scripture unavailable offline. <button onClick={() => window.location.reload()} className="underline">Retry</button>
    </div>
  )

  if (!verse) return null

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-amber-800">Verse of the Day</h2>
      <VerseCard verse={verse} translation="kjv" />
    </div>
  )
}
