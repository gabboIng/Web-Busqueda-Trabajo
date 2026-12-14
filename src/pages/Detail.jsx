import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import snarkdown from 'snarkdown'
import styles from './Detail.module.css'
import { CompanyIcon, LocationIcon, SalaryIcon } from '../components/icons'
import { useAuth } from '../context/authContext'

const toArray = (value) => {
  if (!value) return []
  return Array.isArray(value) ? value : [value]
}


const JobSection = ({ title, content }) => {
  if (!content) return null
  const html = snarkdown(content)
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div
        className={styles.sectionContent}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  )
}

const JobsDetail = () => {
  const { id: jobId } = useParams()
  const navigate = useNavigate()
  const { isLoggedIn } = useAuth()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!jobId) return
    const controller = new AbortController()

    fetch(`https://jscamp-api.vercel.app/api/jobs/${jobId}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Oferta no encontrada')
        }
        return response.json()
      })
      .then((data) => {
        setJob(data)
        setError(null)
        setLoading(false)
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setError(error.message)
        setJob(null)
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [jobId])

  if (loading) {
    return (
      <div className={styles.container} aria-busy="true">
        <span className={styles.srOnly} role="status">
          Cargando oferta...
        </span>
        <div className={styles.skeletonBreadcrumb} aria-hidden="true" />
        <div className={styles.panel} aria-hidden="true">
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonMeta} />
          <div className={styles.skeletonLine} />
          <div className={styles.skeletonLine} />
          <div className={styles.skeletonLineShort} />
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className={styles.error}>
        <h1 className={styles.errorTitle}>Oferta no encontrada</h1>
        <p className={styles.errorText}>
          Puede que esta oferta haya caducado o que la URL no sea correcta.
        </p>
        <button
          type="button"
          className={styles.errorButton}
          onClick={() => navigate('/search')}
        >
          Volver a la lista de empleos
        </button>
      </div>
    )
  }

  const technologies = toArray(job.data?.technology)

  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb} aria-label="Migas de pan">
        <button
          type="button"
          className={styles.breadcrumbButton}
          onClick={() => navigate('/search')}
        >
          Empleos
        </button>
        <span className={styles.breadcrumbSeparator} aria-hidden="true">
          /
        </span>
        <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
      </nav>

      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>{job.titulo}</h1>
              {job.isNew && <span className={styles.badge}>Nuevo</span>}
            </div>

            <ul className={styles.metaList}>
              {job.empresa && (
                <li>
                  <CompanyIcon />
                  <span>{job.empresa}</span>
                </li>
              )}
              {job.ubicacion && (
                <li>
                  <LocationIcon />
                  <span>{job.ubicacion}</span>
                </li>
              )}
              {job.salary && (
                <li className={styles.salary}>
                  <SalaryIcon />
                  <span>{job.salary}</span>
                </li>
              )}
            </ul>

            {technologies.length > 0 && (
              <ul className={styles.tags} aria-label="Tecnologías">
                {technologies.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </div>

          {isLoggedIn ? (
            <button
              type="button"
              className={styles.applyButton}
              aria-label={`Aplicar a ${job.titulo}`}
            >
              Aplicar ahora
            </button>
          ) : (
            <p className={styles.authNotice}>Inicia sesión para aplicar a esta oferta.</p>
          )}
        </header>

        <JobSection
          title="Descripción del puesto"
          content={job.content?.description || job.descripcion}
        />
        <JobSection title="Responsabilidades" content={job.content?.responsibilities} />
        <JobSection title="Requisitos" content={job.content?.requirements} />
        <JobSection title="Acerca de la empresa" content={job.content?.about} />

        <footer className={styles.actions}>
          {isLoggedIn ? (
            <button
              type="button"
              className={styles.applyButton}
              aria-label={`Aplicar a ${job.titulo}`}
            >
              Aplicar ahora
            </button>
          ) : (
            <p className={styles.authNotice}>Inicia sesión para aplicar a esta oferta.</p>
          )}
        </footer>
      </div>
    </div>
  )
}

export default JobsDetail
