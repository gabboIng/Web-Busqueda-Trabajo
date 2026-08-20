
import {JobCard }from './JobCard'
function JobsListings ({jobs}){
    return (   
            <>
           <h2 className="title-search">Resultados de búsqueda </h2>
            <div className="jobs-listings">
                {
                    jobs.length === 0 && (
                        <p style={{textAlign:'center', padding:'1rem', textWrap:'balance'}}>No se han encontrado resultado para este criterio de busqueda</p>
                    )
                }
                {jobs.map(job => (
                <JobCard key={job.id} job ={job}/>
                ))}
            </div>
        </>
    )
}

export default JobsListings