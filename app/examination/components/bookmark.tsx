export function Bookmark({
  marked = false,
  className
}: {
  marked?: boolean
  className?: string
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 28" className={className}>
      <path
        d="M5 3H19V24L12 19 5 24Z"
        fill={marked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
