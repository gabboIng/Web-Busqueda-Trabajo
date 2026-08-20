import { useState , useEffect } from 'react'

import Pagination from '../components/pagination'
import SearchFormSection from '../components/SearchFormSection'
import JobsListings from '../components/JobsListings'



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

  useEffect(()=>{
    async function fetchJobs() {
      try{
        const params = new URLSearchParams()
        if(textToFilters) params.append('text',textToFilters)
        if (filters.technology)params.append('technology', filters.technology)
        if (filters.location)params.append('type', filters.location)
        if (filters.experienceLevel) params.append('level',filters.experienceLevel)
        const queryParams = params.toString()
        setLoading(true)
        const response = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`)
        const json = await response.json()
        setJobs(json.data)
        setTotal(json.total)
      } catch (error){
        console.error('Error fetching jobs :',error)
      }finally{
        setLoading(false)
      }
    }
    fetchJobs()
  }, [filters, textToFilters, currentPage])


  const totalPages = Math.ceil(jobs.length / RESULTS_PER_PAGE)


 
  const handlePageChange = (page) => {
    console.log('Cambiando la pagina:', page)
    setCurrentPage(page)
  }

  const handleSearch = (filters) =>{
    setFilters(filters)
    setCurrentPage(1)
  }

  const handleTextFilter = (newTextToFilters) => {
    setTextToFilter(newTextToFilters)
    setCurrentPage(1)
  }

  return{
    loading,
    jobs,
    total,
    totalPages,
    currentPage,
    handlePageChange,
    handleSearch,
    handleTextFilter
  }
}

export function SearchPage() {
  
  const {
    currentPage,
    jobs,
    total,
    loading,
    totalPages,
    handlePageChange,
    handleSearch,
    handleTextFilter
  } = useFilters()

  useEffect(() => {
    document.title=`Resultados : ${total},Pagina ${currentPage} -DevJobs`
  },[total,currentPage])

  return ( 
    <main>
      <SearchFormSection onSearch={handleSearch} onTextFilter={handleTextFilter}/>  

      <section>
        <JobsListings jobs ={jobs}/>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}/>
      </section>
      
    </main>
  )
}


