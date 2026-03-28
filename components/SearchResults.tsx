'use client'
import { BibleVerse } from '@/lib/bible-api'
import VerseCard from './VerseCard'

interface Props {
  results: BibleVerse[]
  loading: boolean
  query: string
  searched: boolean
}

export default function SearchResults({ results, loading, query, searched }: Props) {
  if (loading) return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-5 border border-amber-100 animate-pulse h-20" />
      ))}
    </div>
  )

  if (!searched) return null

  if (results.length === 0) return (
    <div className="text-center py-12 text-gray-500">
      <p className="text-lg font-medium mb-2">No results for &ldquo;{query}&rdquo;</p>
      <p className="text-sm">Try a reference like &ldquo;John 3:16&rdquo; or a book chapter like &ldquo;Psalm 23&rdquo;</p>
    </div>
  )

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500">{results.length} verse{results.length !== 1 ? 's' : ''} found</p>
      {results.map((v) => (
        <VerseCard key={`${v.book_name}-${v.chapter}-${v.verse}`} verse={v} translation="kjv" />
      ))}
    </div>
  )
}
