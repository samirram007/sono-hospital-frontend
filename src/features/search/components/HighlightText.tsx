import { splitHighlight } from '@/features/search/utils/search'

type HighlightTextProps = {
  text: string
  query: string
}

export function HighlightText({ text, query }: HighlightTextProps) {
  return (
    <>
      {splitHighlight(text, query).map((part, index) =>
        part.match ? <mark key={index}>{part.value}</mark> : part.value,
      )}
    </>
  )
}
