import styles from './PageHero.module.css'

type PageHeroProps = {
  title: string
}

export function PageHero({ title }: PageHeroProps) {
  return (
    <section className={styles.hero} aria-label={`${title} page header`}>
      <div className={`${styles.titles} fade-up`}>
        <p className={styles.brand}>Palette Project</p>
        <h1 className={styles.pageTitle}>{title}</h1>
      </div>
    </section>
  )
}
