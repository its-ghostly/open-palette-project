import styles from './ScribbleBorder.module.css'

/** Pastel doodles multiplied onto the paper so they feel drawn on. */
export function ScribbleBorder() {
  return <div className={styles.doodle} aria-hidden="true" />
}
