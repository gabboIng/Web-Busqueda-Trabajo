import { useState , useEffect } from 'react'
import Pagination from '../components/pagination'
import SearchFormSection from '../components/SearchFormSection'
import JobsListings from '../components/JobsListings'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useRouter } from '../hooks/useRouter'



const RESULTS_PER_PAGE = 5

const readFiltersFromUrl = (search = window.location.search) => {
  const params = new URLSearchParams(search)
  const page = Number(params.get('page'))

  return {
    filters: {
      technology: params.get('technology') ?? '',
      location: params.get('location') ?? '',
      experienceLevel: params.get('experienceLevel') ?? ''
    },
    textToFilters: params.get('text') ?? '',
    currentPage: Number.isInteger(page) && page > 0 ? page : 1
  }
}

const areFiltersEqual = (a, b) =>
  a.technology === b.technology &&
  a.location === b.location &&
  a.experienceLevel === b.experienceLevel

const useFilters = () => {
  const { currentPath, navigateTo } = useRouter()
  const [initialUrlState] = useState(() => readFiltersFromUrl())
  const [filters,setFilters]=useState(initialUrlState.filters)
  const[textToFilters,setTextToFilter] = useState(initialUrlState.textToFilters)
  const [searchText,setSearchText] = useState(initialUrlState.textToFilters)
  const [currentPage,setCurrentPage] = useState(initialUrlState.currentPage)

  
  const [jobs,setJobs] = useState([])
  const [total,setTotal] = useState(0)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  useEffect(() => {
    const syncFromUrl = () => {
      const nextState = readFiltersFromUrl()

      setFilters(prev => areFiltersEqual(prev, nextState.filters) ? prev : nextState.filters)
      setTextToFilter(prev => prev === nextState.textToFilters ? prev : nextState.textToFilters)
      setSearchText(prev => prev === nextState.textToFilters ? prev : nextState.textToFilters)
      setCurrentPage(prev => prev === nextState.currentPage ? prev : nextState.currentPage)
    }

    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [])

  useEffect(()=>{
    async function fetchJobs() {
      try{
        setLoading(true)
        setError(null)
        const params = new URLSearchParams()
        if(textToFilters) params.append('text',textToFilters)
        if (filters.technology)params.append('technology', filters.technology)
        if (filters.location)params.append('type', filters.location)
        if (filters.experienceLevel) params.append('level',filters.experienceLevel)
        const offset = (currentPage -1) * RESULTS_PER_PAGE
        params.append('limit', RESULTS_PER_PAGE)
        params.append('offset', offset)
        const queryParams = params.toString()
        
        const response = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`)
        const json = await response.json()
        setJobs(json.data)
        setTotal(json.total)
      } catch (error){
        console.error('Error fetching jobs :',error)
        setError(error)
      }finally{
        setLoading(false)
      }
    }
    fetchJobs()
  }, [filters, textToFilters, currentPage])

  const updateUrl = (nextFilters, nextText, nextPage) => {
    const params = new URLSearchParams()
    if (nextText) params.set('text', nextText)
    if (nextFilters.technology) params.set('technology', nextFilters.technology)
    if (nextFilters.location) params.set('location', nextFilters.location)
    if (nextFilters.experienceLevel) params.set('experienceLevel', nextFilters.experienceLevel)
    if (nextPage > 1) params.set('page', String(nextPage))
    const paramsString = params.toString()
    navigateTo(paramsString ? `${currentPath}?${paramsString}` : currentPath)
  }

  const totalPages = Math.ceil(total / RESULTS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
    updateUrl(filters, textToFilters, page)
  }

  const handleSearch = (nextFilters) =>{
    setFilters(nextFilters)
    setCurrentPage(1)
    updateUrl(nextFilters, textToFilters, 1)
  }

  const handleTextFilter = (newTextToFilters) => {
    setTextToFilter(newTextToFilters)
    setCurrentPage(1)
    updateUrl(filters, newTextToFilters, 1)
  }

  const handleSearchTextChange = (text) => {
    setSearchText(text)
  }

  const handleClearFilters = ()=>{
    const emptyFilters = {
      technology: '',
      location:'',
      experienceLevel:''
    }
    setFilters(emptyFilters)
    setTextToFilter('')
    setSearchText('')
    setCurrentPage(1)
    navigateTo(currentPath)
  }

  const hasActiveFilters =
  textToFilters !== '' ||
  filters.technology !== '' ||
  filters.location !== '' ||
  filters.experienceLevel !== ''

  return{
    loading,
    error,
    jobs,
    total,
    totalPages,
    currentPage,
    filters,
    searchText,
    handleSearchTextChange,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    handleClearFilters,
    hasActiveFilters
  }
}

export function SearchPage() {
  
  const {
    currentPage,
    jobs,
    total,
    loading,
    error,
    filters,
    searchText,
    handleSearchTextChange,
    totalPages,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    handleClearFilters,
    hasActiveFilters
  } = useFilters()

  
   const getTitle = () => {
     if (loading) return 'Cargando empleos...'
     if (error) return 'Error al cargar empleos'
     if (total === 0) return 'No se encontraron empleos'
     return `${total} empleos encontrados - Página ${currentPage} - DevJobs`
   }
  return ( 
    <main>
      <title>{getTitle()}</title>
      
      <meta name="description" content="Listado con empleos y filtros para encontrar el trabajo de tus sueños."></meta>
      <SearchFormSection searchText={searchText} onSearchTextChange={handleSearchTextChange}
      onSearch={handleSearch} onTextFilter={handleTextFilter}
      onClearFilters={handleClearFilters} hasActiveFilters={hasActiveFilters} filters={filters}
      />  
    
      <section>
        {loading ? (
          <LoadingSpinner/>
        ) : (
          <>
        <JobsListings jobs ={jobs}/>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}/>
        </>
        )}
      </section>
      
    </main>
  )
}


