'use client'
import BookmarksList from '@/components/BookmarksList'

export default function BookmarksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-amber-900">Bookmarks</h1>
      <BookmarksList />
    </div>
  )
}
