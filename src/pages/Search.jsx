import { useState , useEffect } from 'react'
import Pagination from '../components/pagination'
import SearchFormSection from '../components/SearchFormSection'
import JobsListings from '../components/JobsListings'
import { LoadingSpinner } from '../components/LoadingSpinner'



const RESULTS_PER_PAGE = 5

const useFilters = () => {
  const [filters,setFilters]=useState({
    technology: '',
    location:'',
    experienceLevel: '',
  })
  const[textToFilters,setTextToFilter] = useState('')
  const [currentPage,setCurrentPage] = useState(1)

  
  const [jobs,setJobs] = useState([])
  const [total,setTotal] = useState(0)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)
  useEffect(() => {
  setCurrentPage(1)
  },[textToFilters,filters.location,filters.technology, filters.experienceLevel])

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


  const totalPages = Math.ceil(total / RESULTS_PER_PAGE)


 
  const handlePageChange = (page) => {
    console.log('Cambiando la pagina:', page)
    setCurrentPage(page)
  }

  const handleSearch = (filters) =>{
    setFilters(filters)
    
  }

  const handleTextFilter = (newTextToFilters) => {
    setTextToFilter(newTextToFilters)
  }

  const handleClearFilters = ()=>{
    // resetaer filtros
    setFilters({
      technology: '',
      location:'',
      experienceLevel:''
    })
    //LImpiar texto de busqueda
    setTextToFilter('')
    //Resetear paginacion
    setCurrentPage(1)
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
      <SearchFormSection onSearch={handleSearch} onTextFilter={handleTextFilter}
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


