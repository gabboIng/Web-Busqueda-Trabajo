import { SearchIcon } from "./icons"
import styles from "./SearchFormSection.module.css"

function SearchFormSection({
  searchText,
  onSearchTextChange,
  filters,
  onFilterChange,
  onClear,
  hasActiveFilters,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  const handleClear = () => {
    onSearchTextChange("")
    onClear()
  }

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Encuentra tu próximo empleo</h1>
      <p className={styles.subtitle}>Explora empleos de empresas que están contratando.</p>

      <form className={styles.form} onSubmit={handleSubmit} role="search">
        <label htmlFor="buscador" className={styles.srOnly}>Buscar empleos</label>
        <div className={styles.searchBar}>
          <SearchIcon size={24} strokeWidth={1.5} className={styles.searchIcon} />

          <input
            className={styles.input}
            id="buscador"
            type="text"
            placeholder="Buscar empleos por título, empresa o tecnología"
            onChange={(event) => onSearchTextChange(event.target.value)}
            value={searchText}
          />
        </div>

        <div className={styles.filters}>
          <label htmlFor="filter-technology" className={styles.srOnly}>Tecnología</label>
          <select
            className={styles.select}
            id="filter-technology"
            name="technology"
            value={filters.technology}
            onChange={onFilterChange}
          >
            <option value="">Tecnología</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="react">React</option>
            <option value="nodejs">Node.js</option>
          </select>

          <label htmlFor="location" className={styles.srOnly}>Ubicación</label>
          <select
            className={styles.select}
            id="location"
            name="location"
            value={filters.location}
            onChange={onFilterChange}
          >
            <option value="">Ubicación</option>
            <option value="remoto">Remoto</option>
            <option value="cdmx">Ciudad de México</option>
            <option value="guadalajara">Guadalajara</option>
            <option value="monterrey">Monterrey</option>
            <option value="barcelona">Barcelona</option>
          </select>

          <label htmlFor="experience-level" className={styles.srOnly}>Nivel de experiencia</label>
          <select
            className={styles.select}
            id="experience-level"
            name="experienceLevel"
            value={filters.experienceLevel}
            onChange={onFilterChange}
          >
            <option value="">Nivel de experiencia</option>
            <option value="junior">Junior</option>
            <option value="mid-level">Mid-level</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead</option>
          </select>

          {hasActiveFilters && (
            <button type="button" onClick={handleClear} className={styles.clearButton}>
              Limpiar filtros
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default SearchFormSection
