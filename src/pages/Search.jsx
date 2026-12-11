import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import SearchFormSection from "../components/SearchFormSection"
import JobsListings from "../components/JobsListings"
import Pagination from "../components/pagination"
import styles from "./Search.module.css"

const RESULTS_PER_PAGE = 5

const FILTER_META = {
  technology: {
    label: "Tecnología",
    values: {
      javascript: "JavaScript",
      python: "Python",
      java: "Java",
      react: "React",
      nodejs: "Node.js",
    },
  },
  location: {
    label: "Ubicación",
    values: {
      remoto: "Remoto",
      cdmx: "Ciudad de México",
      guadalajara: "Guadalajara",
      monterrey: "Monterrey",
      barcelona: "Barcelona",
    },
  },
  experienceLevel: {
    label: "Experiencia",
    values: {
      junior: "Junior",
      "mid-level": "Mid-level",
      senior: "Senior",
      lead: "Lead",
    },
  },
}

const getActiveFilters = (filters) =>
  Object.entries(filters)
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => ({
      key,
      label: FILTER_META[key].label,
      value: FILTER_META[key].values[value] ?? value,
    }))

function ListingsSkeleton() {
  return (
    <div className={styles.skeletonList} aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <div key={item} className={styles.skeletonCard}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonLine} />
          <div className={styles.skeletonLineShort} />
        </div>
      ))}
    </div>
  )
}

function Search() {
  const [params, setParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  const filters = {
    technology: params.get("technology") ?? "",
    location: params.get("location") ?? "",
    experienceLevel: params.get("experienceLevel") ?? "",
  }
  const textToFilters = params.get("text") ?? ""
  const currentPage = Math.max(1, Number(params.get("page") || 1))
  const totalPages = Math.ceil(total / RESULTS_PER_PAGE)
  const [searchText, setSearchText] = useState(textToFilters)
  const [lastTextToFilters, setLastTextToFilters] = useState(textToFilters)

  if (textToFilters !== lastTextToFilters) {
    setLastTextToFilters(textToFilters)
    setSearchText(textToFilters)
  }

  const activeFilters = [
    ...(textToFilters
      ? [{ key: "text", label: "Búsqueda", value: textToFilters }]
      : []),
    ...getActiveFilters(filters),
  ]
  const hasActiveFilters = activeFilters.length > 0

  useEffect(() => {
    if (searchText === textToFilters) return

    const timer = setTimeout(() => {
      setParams((currentParams) => {
        const next = new URLSearchParams(currentParams)
        if (searchText) next.set("text", searchText)
        else next.delete("text")
        next.delete("page")
        return next
      })
    }, 400)

    return () => clearTimeout(timer)
  }, [searchText, textToFilters, setParams])

  useEffect(() => {
    const controller = new AbortController()

    async function fetchJobs() {
      try {
        setLoading(true)
        setError(null)

        const queryParams = new URLSearchParams()
        if (textToFilters) queryParams.set("text", textToFilters)
        if (filters.technology) queryParams.set("technology", filters.technology)
        if (filters.location) queryParams.set("type", filters.location)
        if (filters.experienceLevel) queryParams.set("level", filters.experienceLevel)
        queryParams.set("limit", RESULTS_PER_PAGE)
        queryParams.set("offset", (currentPage - 1) * RESULTS_PER_PAGE)

        const response = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error("No se pudieron cargar los empleos")

        const json = await response.json()
        setJobs(json.data ?? [])
        setTotal(json.total ?? 0)
      } catch (loadError) {
        if (loadError.name === "AbortError") return
        console.error("Error al cargar los empleos", loadError)
        setError(loadError)
        setJobs([])
        setTotal(0)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchJobs()
    return () => controller.abort()
  }, [
    textToFilters,
    filters.technology,
    filters.location,
    filters.experienceLevel,
    currentPage,
    retryKey,
  ])

  const handleFilterChange = (event) => {
    const { name, value } = event.target

    setParams((currentParams) => {
      const next = new URLSearchParams(currentParams)
      if (searchText) next.set("text", searchText)
      else next.delete("text")
      if (value) next.set(name, value)
      else next.delete(name)
      next.delete("page")
      return next
    })
  }

  const handleRemoveFilter = (key) => {
    if (key === "text") setSearchText("")

    setParams((currentParams) => {
      const next = new URLSearchParams(currentParams)
      next.delete(key)
      next.delete("page")
      return next
    })
  }

  const handlePageChange = (page) => {
    setParams((currentParams) => {
      const next = new URLSearchParams(currentParams)
      if (page > 1) next.set("page", String(page))
      else next.delete("page")
      return next
    })
  }

  const handleClearFilters = () => {
    setSearchText("")
    setParams({})
  }

  const jobsFoundLabel = total === 1 ? "1 empleo encontrado" : `${total} empleos encontrados`
  const pageTitle = loading
    ? "Cargando empleos..."
    : error
      ? "Error al cargar empleos"
      : total === 0
        ? "No se encontraron empleos"
        : `${jobsFoundLabel} - Página ${currentPage}`

  return (
    <main>
      <title>{pageTitle}</title>
      <meta
        name="description"
        content="Listado con empleos y filtros para encontrar el trabajo de tus sueños."
      />

      <SearchFormSection
        searchText={searchText}
        onSearchTextChange={setSearchText}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClear={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <section className={styles.results} aria-busy={loading}>
        <p className={styles.srOnly} role="status">
          {loading
            ? "Cargando empleos..."
            : error
              ? "Error al cargar los empleos"
              : jobsFoundLabel}
        </p>

        {loading ? (
          <ListingsSkeleton />
        ) : error ? (
          <div className={styles.state}>
            <h2 className={styles.stateTitle}>No pudimos cargar los empleos</h2>
            <p className={styles.stateText}>Revisa tu conexión e inténtalo de nuevo.</p>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => setRetryKey((currentKey) => currentKey + 1)}
            >
              Reintentar
            </button>
          </div>
        ) : (
          <>
            <div className={styles.header}>
              <h2 className={styles.title}>Resultados</h2>
              <p className={styles.meta}>
                {total} {total === 1 ? "empleo" : "empleos"}
                {totalPages > 0
                  ? `. Página ${currentPage} de ${totalPages}`
                  : ""}
              </p>
            </div>

            {hasActiveFilters && (
              <div className={styles.filtersRow}>
                {activeFilters.map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    className={styles.filterChip}
                    onClick={() => handleRemoveFilter(filter.key)}
                    aria-label={`Quitar filtro ${filter.label}: ${filter.value}`}
                  >
                    <span className={styles.filterChipLabel}>{filter.label}</span>
                    <span>{filter.value}</span>
                    <span className={styles.chipClose} aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  className={styles.clearFilters}
                  onClick={handleClearFilters}
                >
                  Limpiar filtros
                </button>
              </div>
            )}

            {jobs.length === 0 ? (
              <div className={styles.state}>
                <h2 className={styles.stateTitle}>No hay empleos que coincidan con estos filtros</h2>
                <p className={styles.stateText}>
                  {hasActiveFilters
                    ? "Prueba quitar algún filtro o buscar otra tecnología."
                    : "Prueba con otro título, empresa o tecnología."}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={handleClearFilters}
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            ) : (
              <>
                <JobsListings jobs={jobs} className={styles.listings} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default Search
