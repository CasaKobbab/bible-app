'use client'
import { useState, useEffect } from 'react'
import { BibleVerse } from '@/lib/bible-api'
import { add, remove, isBookmarked, getId } from '@/lib/bookmarks'
import toast from 'react-hot-toast'
import Link from 'next/link'

interface Props {
  verse: BibleVerse
  translation: string
}

export default function VerseCard({ verse, translation }: Props) {
  const [bookmarked, setBookmarked] = useState(false)

  useEffect(() => {
    setBookmarked(isBookmarked(verse.book_name, verse.chapter, verse.verse, translation))
  }, [verse, translation])

  function toggleBookmark() {
    const id = getId(verse.book_name, verse.chapter, verse.verse, translation)
    try {
      if (bookmarked) {
        remove(id)
        setBookmarked(false)
        toast('Bookmark removed', { icon: '☆' })
      } else {
        add({
          book_name: verse.book_name,
          chapter: verse.chapter,
          verse: verse.verse,
          text: verse.text,
          translation,
        })
        setBookmarked(true)
        toast.success('Saved to bookmarks')
      }
    } catch (e) {
      if (e instanceof Error) toast.error(e.message)
    }
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-100 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/read/${encodeURIComponent(verse.book_name)}/${verse.chapter}`}
          className="text-sm font-medium text-amber-700 hover:text-amber-900 hover:underline"
        >
          {verse.book_name} {verse.chapter}:{verse.verse}
        </Link>
        <button
          onClick={toggleBookmark}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          className="text-xl leading-none flex-shrink-0 transition-transform hover:scale-110"
          data-testid="bookmark-toggle"
          data-bookmarked={bookmarked}
        >
          {bookmarked ? '★' : '☆'}
        </button>
      </div>
      <p className="text-gray-800 leading-relaxed italic">&ldquo;{verse.text.trim()}&rdquo;</p>
    </div>
  )
}
