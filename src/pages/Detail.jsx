import { useParams } from "react-router";

export function JobsDetail (){
    const {id} = useParams()

    return(
        <>
        <h1>Job Detail</h1>
        <h2>La ide es  {id}</h2>
        </>
    )
}