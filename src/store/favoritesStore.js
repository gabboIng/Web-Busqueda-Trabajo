import { create } from "zustand";

export const useFavoritesStore  = create ((set,get) => ({
    //Estado 
    favorites: [],

    // Acciones
    addFavorite: (jobId) => {
        set((state) =>({
            favorites: state.favorites.include(jobId)
                ?state.favorites
                :[...state.favorites, jobId]
        }))
    },

    removeFavorite : (jobId) =>{
        set ((state) => ({
            favorites: state.favorites.filter((id) => id !== jobId)
        }))
    },

    isFavorite: (jobId) => {
        return get().favorites.include(jobId)
    },

    toggleFavorite: (jobId) => {
        const {addFavorite,removeFavorite,isFavorite } =get ()
        const isFav = isFavorite(jobId)
        isFav ? removeFavorite(jobId) : addFavorite(jobId)
    }
}))