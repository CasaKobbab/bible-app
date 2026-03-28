import DailyVerse from '@/components/DailyVerse'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold text-amber-900 mb-2">Welcome</h1>
        <p className="text-gray-600 mb-6">A place to read, search, and save scripture.</p>
        <DailyVerse />
      </section>
    </div>
  )
}
