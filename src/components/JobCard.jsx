import { Link } from 'react-router'
import { CompanyIcon, LocationIcon } from './icons'
import styles from './JobCard.module.css'

export function JobCard({ job }) {
  const technologies = job.data?.technology
    ? Array.isArray(job.data.technology)
      ? job.data.technology
      : [job.data.technology]
    : []
  const visibleTechnologies = technologies.slice(0, 3)
  const extraTechnologies = technologies.length - visibleTechnologies.length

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

        <ul className={styles.meta} aria-label="Datos del empleo">
          <li className={styles.metaItem}>
            <CompanyIcon size={16} className={styles.metaIcon} />
            <span>{job.empresa}</span>
          </li>
          <li className={styles.metaItem}>
            <LocationIcon size={16} className={styles.metaIcon} />
            <span>{job.ubicacion}</span>
          </li>
        </ul>

        {visibleTechnologies.length > 0 && (
          <ul className={styles.tags} aria-label="Tecnologías">
            {visibleTechnologies.map((tag) => (
              <li key={tag} className={styles.tag}>{tag}</li>
            ))}
            {extraTechnologies > 0 && (
              <li className={styles.tag} aria-label={`${extraTechnologies} tecnologías más`}>
                +{extraTechnologies}
              </li>
            )}
          </ul>
        )}

        <div className={styles.footer}>
          <span className={styles.salary}>{job.salary || 'Salario a convenir'}</span>
          <span className={styles.viewMore}>Ver empleo</span>
        </div>
      </article>
    </Link>
  )
}
