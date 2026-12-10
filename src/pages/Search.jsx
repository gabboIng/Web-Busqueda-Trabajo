import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import Pagination from '../components/pagination'
import SearchFormSection from '../components/SearchFormSection'
import JobsListings from '../components/JobsListings'
import { LoadingSpinner } from '../components/LoadingSpinner'

const RESULTS_PER_PAGE = 5

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const filters = {
    technology: params.get('technology') ?? '',
    location: params.get('location') ?? '',
    experienceLevel: params.get('experienceLevel') ?? '',
  }
  const textToFilters = params.get('text') ?? ''
  const currentPage = Math.max(1, Number(params.get('page') || 1))
  const [searchText, setSearchText] = useState(textToFilters)

  useEffect(() => {
    const syncTextFromUrl = () => {
      setSearchText(new URLSearchParams(window.location.search).get('text') ?? '')
    }

    window.addEventListener('popstate', syncTextFromUrl)
    return () => window.removeEventListener('popstate', syncTextFromUrl)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function fetchJobs() {
      try {
        setLoading(true)
        setError(null)
        const queryParams = new URLSearchParams()
        if (textToFilters) queryParams.set('text', textToFilters)
        if (filters.technology) queryParams.set('technology', filters.technology)
        if (filters.location) queryParams.set('type', filters.location)
        if (filters.experienceLevel) queryParams.set('level', filters.experienceLevel)
        queryParams.set('limit', RESULTS_PER_PAGE)
        queryParams.set('offset', (currentPage - 1) * RESULTS_PER_PAGE)

        const response = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`, {
          signal: controller.signal,
        })
        const json = await response.json()
        setJobs(json.data)
        setTotal(json.total)
      } catch (error) {
        if (error.name === 'AbortError') return
        console.error('Error fetching jobs :', error)
        setError(error)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchJobs()
    return () => controller.abort()
  }, [textToFilters, filters.technology, filters.location, filters.experienceLevel, currentPage])

  const setFilterParams = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, String(value))
      else next.delete(key)
    })
    next.delete('page')
    setParams(next)
  }

  const handlePageChange = (page) => {
    const next = new URLSearchParams(params)
    if (page > 1) next.set('page', String(page))
    else next.delete('page')
    setParams(next)
  }

  const handleSearch = (nextFilters) => setFilterParams(nextFilters)
  const handleTextFilter = (newText) => setFilterParams({ text: newText })
  const handleSearchTextChange = (text) => setSearchText(text)
  const handleClearFilters = () => {
    setSearchText('')
    setParams({})
  }

  const hasActiveFilters = Boolean(
    textToFilters || filters.technology || filters.location || filters.experienceLevel
  )
  const totalPages = Math.ceil(total / RESULTS_PER_PAGE)

  const getTitle = () => {
    if (loading) return 'Cargando empleos...'
    if (error) return 'Error al cargar empleos'
    if (total === 0) return 'No se encontraron empleos'
    return `${total} empleos encontrados - Página ${currentPage} - DevJobs`
  }

  return (
    <main>
      <title>{getTitle()}</title>

      <meta name="description" content="Listado con empleos y filtros para encontrar el trabajo de tus sueños." />
      <SearchFormSection
        searchText={searchText}
        onSearchTextChange={handleSearchTextChange}
        onSearch={handleSearch}
        onTextFilter={handleTextFilter}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
        filters={filters}
      />

      <section>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <JobsListings jobs={jobs} />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </>
        )}
      </section>
    </main>
  )
}
