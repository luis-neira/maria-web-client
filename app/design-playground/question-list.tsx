import { useState } from 'react'
import { Bookmark } from '../examination/components/bookmark'
import overview from '../examination/routes/overview/overview.module.css'
import styles from './typography.module.css'

export function QuestionList({
  items,
  inherit = false,
  label = 'Illustrative questions'
}: {
  items: string[]
  inherit?: boolean
  label?: string
}) {
  const [marked, setMarked] = useState<string[]>([])
  function handleMark(event: React.MouseEvent<HTMLButtonElement>) {
    const question = event.currentTarget.value
    setMarked(current =>
      current.includes(question)
        ? current.filter(item => item !== question)
        : [...current, question]
    )
  }

  return (
    <ul className={overview.questionList} aria-label={label}>
      {items.map(question => (
        <li
          className={`${overview.question} ${inherit ? styles.inheritQuestion : ''}`}
          key={question}
        >
          {question}
          <button
            type="button"
            className={overview.markButton}
            aria-label={`Mark for reflection: ${question}`}
            aria-pressed={marked.includes(question)}
            value={question}
            onClick={handleMark}
          >
            <Bookmark
              marked={marked.includes(question)}
              className={overview.bookmark}
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
