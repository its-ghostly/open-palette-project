import type { ReactNode } from 'react'
import { ScribbleBorder } from './ScribbleBorder'
import { TextWash } from './TextWash'
import styles from './ScribbleFrame.module.css'

type ScribbleFrameProps = {
  children: ReactNode
  className?: string
}

export function ScribbleFrame({ children, className = '' }: ScribbleFrameProps) {
  return (
    <section className={`${styles.frame} ${className}`}>
      <ScribbleBorder />
      <div className={styles.inner}>
        <TextWash />
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  )
}
