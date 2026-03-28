'use client'
import { useEffect, useState } from 'react'
import { getAll, remove, Bookmark } from '@/lib/bookmarks'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function BookmarksList() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  useEffect(() => {
    setBookmarks(getAll())
  }, [])

  function handleRemove(id: string) {
    remove(id)
    setBookmarks(getAll())
    toast('Bookmark removed', { icon: '☆' })
  }

  if (bookmarks.length === 0) return (
    <div className="text-center py-16 text-gray-500">
      <p className="text-2xl mb-3">☆</p>
      <p className="text-lg font-medium mb-1">No bookmarks yet</p>
      <p className="text-sm">Tap the star on any verse to save it here.</p>
    </div>
  )

  return (
    <div className="space-y-3">
      {bookmarks.sort((a, b) => b.savedAt - a.savedAt).map((bm) => (
        <div key={bm.id} className="bg-white rounded-2xl p-5 shadow-sm border border-amber-100">
          <div className="flex items-start justify-between gap-3 mb-2">
            <Link
              href={`/read/${encodeURIComponent(bm.book_name)}/${bm.chapter}`}
              className="text-sm font-medium text-amber-700 hover:text-amber-900 hover:underline"
            >
              {bm.book_name} {bm.chapter}:{bm.verse}
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 uppercase">{bm.translation}</span>
              <button
                onClick={() => handleRemove(bm.id)}
                className="text-gray-400 hover:text-red-500 transition-colors text-sm"
                aria-label="Remove bookmark"
              >
                ✕
              </button>
            </div>
          </div>
          <p className="text-gray-800 leading-relaxed italic text-sm">&ldquo;{bm.text.trim()}&rdquo;</p>
        </div>
      ))}
    </div>
  )
}
