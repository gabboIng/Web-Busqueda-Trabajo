import { Link } from 'react-router'
import styles from './JobCard.module.css'
export function JobCard({ job }) {
  const technologies = job.data?.technology
    ? Array.isArray(job.data.technology)
      ? job.data.technology
      : [job.data.technology]
    : []

  return (
    <Link
      to={`/jobs/${job.id}`}
      className={styles.cardLink}
      aria-label={`Ver detalles de ${job.titulo} en ${job.empresa}`}
    >
      <article className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>{job.titulo}</h3>
          {job.isNew && <span className={styles.badge}>Nuevo</span>}
        </div>
        <div className={styles.meta}>
          <p>
            <span>🏢</span>
            {job.empresa}
          </p>
          <p>
            <span>📍</span>
            {job.ubicacion}
          </p>
        </div>
        {technologies.length > 0 && (
          <div className={styles.tags}>
            {technologies.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className={styles.footer}>
          <span className={styles.salary}>{job.salary || 'Salario a convenir'}</span>
          <span className={styles.viewMore}>Ver más →</span>
        </div>
      </article>
    </Link>
  )
}