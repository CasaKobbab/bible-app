'use client'
import { useEffect, useState } from 'react'
import { getChapter, BibleVerse } from '@/lib/bible-api'
import VerseCard from './VerseCard'
import TranslationSwitcher from './TranslationSwitcher'
import BookChapterNav from './BookChapterNav'
import type { Translation } from '@/lib/bible-api'

interface Props {
  book: string
  chapter: number
}

export default function BibleReader({ book, chapter }: Props) {
  const [verses, setVerses] = useState<BibleVerse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [translation, setTranslation] = useState<Translation>('kjv')

  useEffect(() => {
    setLoading(true)
    setError(false)
    getChapter(book, chapter, translation)
      .then(setVerses)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [book, chapter, translation])

  return (
    <div className="flex gap-6">
      <aside className="hidden md:block w-52 flex-shrink-0">
        <BookChapterNav currentBook={book} currentChapter={chapter} />
      </aside>
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl font-bold text-amber-900">{book} {chapter}</h1>
          <TranslationSwitcher value={translation} onChange={setTranslation} />
        </div>
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-amber-100 animate-pulse h-20" />
            ))}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700">
            Scripture unavailable offline.{' '}
            <button onClick={() => window.location.reload()} className="underline">Retry</button>
          </div>
        )}
        {!loading && !error && verses.length === 0 && (
          <div className="text-gray-500 text-center py-12">No verses found for {book} {chapter}.</div>
        )}
        <div className="space-y-3">
          {verses.map((v) => (
            <VerseCard key={`${v.chapter}-${v.verse}`} verse={v} translation={translation} />
          ))}
        </div>
      </div>
    </div>
  )
}
