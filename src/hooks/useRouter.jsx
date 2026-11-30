import { useCallback, useEffect, useState } from "react"

const getLocation = () => ({
  pathname: window.location.pathname,
  search: window.location.search
})

export function useRouter(){
  const [location, setLocation] = useState(getLocation)
   useEffect(() => {
    const handleLocationChange = () => {
      setLocation(getLocation())
    }
    window.addEventListener('popstate',handleLocationChange)
    return () => {
      window.removeEventListener('popstate',handleLocationChange)
    }
  }, [])

  const navigateTo = useCallback((path) => {
    window.history.pushState({},'',path)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }, [])

  return{
    currentPath: location.pathname,
    currentSearch: location.search,
    navigateTo
  }

}