import styles from './Pagination.module.css'

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const isFirstPage = currentPage <= 1
  const isLastPage = currentPage >= totalPages

  return (
    <nav className={styles.pagination} aria-label="Paginación de empleos">
      <button
        type="button"
        className={styles.pageButton}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={isFirstPage}
      >
        Anterior
      </button>

      <span className={styles.pageStatus} aria-current="page">
        Página {currentPage} de {totalPages}
      </span>

      <button
        type="button"
        className={styles.pageButton}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLastPage}
      >
        Siguiente
      </button>
    </nav>
  )
}

export default Pagination
