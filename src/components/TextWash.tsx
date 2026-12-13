import styles from './TextWash.module.css'

type TextWashProps = {
  className?: string
}

/** White square that fades into halftone dots — sits under copy on paper + doodles. */
export function TextWash({ className = '' }: TextWashProps) {
  return (
    <div
      className={`${styles.wash} ${className}`.trim()}
      aria-hidden="true"
    />
  )
}
