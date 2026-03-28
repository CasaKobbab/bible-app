'use client'
import type { Translation } from '@/lib/bible-api'

const TRANSLATIONS: { value: Translation; label: string }[] = [
  { value: 'kjv', label: 'KJV' },
  { value: 'web', label: 'WEB' },
]

const COMING_SOON = ['NIV', 'ESV']

interface Props {
  value: Translation
  onChange: (t: Translation) => void
}

export default function TranslationSwitcher({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 font-medium">Translation:</span>
      <div className="flex gap-1">
        {TRANSLATIONS.map((t) => (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
              value === t.value
                ? 'bg-amber-700 text-white'
                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
            }`}
          >
            {t.label}
          </button>
        ))}
        {COMING_SOON.map((label) => (
          <span
            key={label}
            title="Coming soon — requires API key"
            className="px-3 py-1 text-xs rounded-full font-medium bg-gray-100 text-gray-400 cursor-not-allowed"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
