import BibleReader from '@/components/BibleReader'

interface Props {
  params: { book: string; chapter: string }
}

export default function ReadPage({ params }: Props) {
  const book = decodeURIComponent(params.book)
  const chapter = parseInt(params.chapter, 10)
  return <BibleReader book={book} chapter={chapter} />
}
