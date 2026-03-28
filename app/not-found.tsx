import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-amber-900 mb-4">Page Not Found</h1>
      <p className="text-gray-500 mb-8">The scripture reference you&apos;re looking for doesn&apos;t exist here.</p>
      <Link href="/" className="px-6 py-3 bg-amber-700 text-white rounded-xl hover:bg-amber-800 transition-colors font-medium">
        Go Home
      </Link>
    </div>
  )
}
