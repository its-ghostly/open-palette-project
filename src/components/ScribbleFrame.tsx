import type { ReactNode } from 'react'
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
      <div className={styles.inner}>{children}</div>
    </section>
  )
}
