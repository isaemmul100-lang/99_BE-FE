import styles from './RoutePreview.module.css'

function RoutePreview({ description, eyebrow, title }) {
  return (
    <section className={styles.page}>
      <p className={`${styles.eyebrow} label1`}>{eyebrow}</p>
      <h1 className="title1">{title}</h1>
      <p className={`${styles.description} body1-reading`}>{description}</p>
    </section>
  )
}

export default RoutePreview
