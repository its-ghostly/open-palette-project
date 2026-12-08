import type { ReactNode } from 'react'
import { ScribbleBorder } from './ScribbleBorder'
import styles from './ScribbleFrame.module.css'

type ScribbleFrameProps = {
  children: ReactNode
  yellowWash?: boolean
  className?: string
}

export function ScribbleFrame({
  children,
  yellowWash = false,
  className = '',
}: ScribbleFrameProps) {
  return (
    <section
      className={`${styles.frame} ${yellowWash ? styles.yellowWash : ''} ${className}`}
    >
      <ScribbleBorder />
      <div className={styles.inner}>{children}</div>
    </section>
  )
}
