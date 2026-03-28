'use client'
import { useState } from 'react'
import SearchBar from '@/components/SearchBar'
import SearchResults from '@/components/SearchResults'
import { BibleVerse, searchVerses } from '@/lib/bible-api'

export default function SearchPage() {
  const [results, setResults] = useState<BibleVerse[]>([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState(false)

  async function handleSearch(q: string) {
    if (!q.trim()) return
    setQuery(q)
    setLoading(true)
    setSearched(true)
    try {
      const verses = await searchVerses(q)
      setResults(verses)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-amber-900">Search Scripture</h1>
      <SearchBar onSearch={handleSearch} />
      <SearchResults results={results} loading={loading} query={query} searched={searched} />
    </div>
  )
}
