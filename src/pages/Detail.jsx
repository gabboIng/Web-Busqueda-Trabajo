import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import snarkdown from 'snarkdown'
import styles from './Detail.module.css'

const  JobSection = ({ title, content }) => {
  const html = snarkdown(content ?? '')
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
      <div className={styles.loading}>
        <p className={styles.loadingText}>Cargando oferta...</p>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className={styles.error}>
        <h1 className={styles.errorTitle}>Oferta no encontrada</h1>
        <p>Puede que esta oferta haya caducado o que la URL no sea correcta.</p>
        <button className={styles.errorButton} onClick={() => navigate('/search')}>
          Volver a la lista de empleos
        </button>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb}>
        <button className={styles.breadcrumbButton} onClick={() => navigate('/search')}>
          Empleos
        </button>
        <span className={styles.breadcrumbSeparator}>/</span>
        <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
      </nav>

      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>{job.titulo}</h1>
            <p className={styles.meta}>
              {job.empresa} · {job.ubicacion}
            </p>
          </div>
          <button type="button" className={styles.applyButton}>
            Aplicar ahora
          </button>
        </header>

        <JobSection
          title="Descripción del puesto"
          content={job.content?.description ?? job.descripcion}
        />
        <JobSection title="Responsabilidades" content={job.content?.responsibilities} />
        <JobSection title="Requisitos" content={job.content?.requirements} />
        <JobSection title="Acerca de la empresa" content={job.content?.about} />

        <footer className={styles.actions}>
          <button type="button" className={styles.applyButton}>
            Aplicar ahora
          </button>
        </footer>
      </div>
    </div>
  )
}

export default JobsDetail
