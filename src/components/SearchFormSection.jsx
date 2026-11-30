import { useEffect, useId, useRef } from "react"


const useSearchForm = ({idText, idTechnology, idLocation, idExperienceLevel, searchText, onSearchTextChange, onSearch, onTextFilter, onClearFilters}) => {
  const textTimerRef = useRef(null)
  const pendingTextRef = useRef(null)
  const lastTypedTextRef = useRef(searchText)

  useEffect(() => () => clearTimeout(textTimerRef.current), [])

  // Si la URL cambia el texto (atrás/adelante), cancela el debounce pendiente.
  useEffect(() => {
    if (searchText === lastTypedTextRef.current) return
    clearTimeout(textTimerRef.current)
    textTimerRef.current = null
    pendingTextRef.current = null
    lastTypedTextRef.current = searchText
  }, [searchText])

  const flushPendingText = () => {
    if (pendingTextRef.current === null) return
    clearTimeout(textTimerRef.current)
    textTimerRef.current = null
    onTextFilter(pendingTextRef.current)
    pendingTextRef.current = null
  }

  const handleFormEvent = (event) => {
    // Texto: se muestra al instante mientras el filtro se retrasa.
    if (event.type !== 'submit' && event.target.name === idText) {
      const text = event.target.value
      lastTypedTextRef.current = text
      onSearchTextChange(text)
      pendingTextRef.current = text
      // Inicio del debounce: cada tecla reinicia el contador de 500 ms.
      clearTimeout(textTimerRef.current)
      textTimerRef.current = setTimeout(flushPendingText, 500)
      return
    }

    // Aplica lo escrito antes de filtrar para no perderlo si no pasaron los 500 ms.
    flushPendingText()

    // Filtros: submit y change de los selects comparten esta lectura del formulario.
    if (event.type === 'submit') event.preventDefault()

    const form = event.currentTarget.form ?? event.currentTarget // select -> su form; submit -> el propio form
    const formData = new FormData(form)

    onSearch({
      technology : formData.get(idTechnology),
      location:formData.get(idLocation),
      experienceLevel:formData.get(idExperienceLevel)
    })
  }

  const handleClear = () => {
    // Cancela el texto pendiente para que no reaparezca después de limpiar.
    clearTimeout(textTimerRef.current)
    pendingTextRef.current = null
    onSearchTextChange("")
    onClearFilters()
  }

  return {
    handleFormEvent,
    handleClear
  }
}
export function SearchFormSection ({searchText,onSearchTextChange,onTextFilter,onSearch,onClearFilters,hasActiveFilters, filters}){
    const idText = useId()
    const idTechnology = useId()
    const idLocation = useId()
    const idExperienceLevel = useId()

    const {handleFormEvent,handleClear} = useSearchForm({idText,idTechnology,idLocation,
      idExperienceLevel, searchText,onSearchTextChange,onSearch,onTextFilter,onClearFilters })

    return <section className="jobs-search">
        <h1>Encuentra tu próximo trabajo</h1>
        <p>Explora miles de oportunidades en el sector tecnológico.</p>

        <form className="search-form" onSubmit={handleFormEvent}  role="search">
          <div className="search-bar">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
              className="icon icon-tabler icons-tabler-outline icon-tabler-search">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
              <path d="M21 21l-6 -6" />
            </svg>

            <input name={idText} id="buscador"  type="text" placeholder="Buscar trabajos, empresas o habilidades"
            onChange={handleFormEvent} value={searchText}/>
          </div>

          <div className="search-filters">
            <select name={idTechnology} id="filter-technology" value={filters.technology} onChange={handleFormEvent}>
              <option value="">Tecnología</option>
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="react">React</option>
              <option value="nodejs">Node.js</option>
            </select>

            <select name={idLocation} id="location" value={filters.location} onChange={handleFormEvent}>
              <option value="">Ubicación</option>
              <option value="remoto">Remoto</option>
              <option value="cdmx">Ciudad de México</option>
              <option value="guadalajara">Guadalajara</option>
              <option value="monterrey">Monterrey</option>
              <option value="barcelona">Barcelona</option>
            </select>

            <select name={idExperienceLevel} id="experience-level" value={filters.experienceLevel} onChange={handleFormEvent}>
              <option value="">Nivel de experiencia</option>
              <option value="junior">Junior</option>
              <option value="mid-level">Mid-level</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead</option>
            </select>
            {hasActiveFilters && (
              <button type="button" onClick={handleClear} className="clear-filters-btn">
                Limpiar filtros
              </button>
            )}
          </div>
        </form> 
        
      </section>
}

export default SearchFormSection;