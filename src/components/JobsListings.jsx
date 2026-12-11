import { JobCard } from './JobCard'

function JobsListings({ jobs, className }) {
  return (
    <div className={className}>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}

export default JobsListings
