import { ClipLoader } from "react-spinners";
import styles from './LoadingSpinner.module.css'

export function LoadingSpinner(){
    return (
        <div className={styles.container}>
         <ClipLoader color="#2563eb" size ={111} />
         <p>Cargando</p>
        </div>
    )
}