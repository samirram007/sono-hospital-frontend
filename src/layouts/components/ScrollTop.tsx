import { ArrowUp } from 'lucide-react'

export function ScrollTop() {
  return (
    <a
      href="#top"
      id="scroll-top"
      className="scroll-top flex items-center justify-center"
      aria-label="Scroll to top"
    >
      <i>
        <ArrowUp
          className="h-[1em] w-[1em]"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </i>
    </a>
  )
}
