import {useCallback} from 'react'
import {fallbackLocations} from '../services/locationService'

// Bundled district and upazila directory; no fetching or cached remote records.
export default function useLocations(){
  const retry=useCallback(()=>{},[])
  return {rows:fallbackLocations,status:'ready',savedAt:0,retry}
}
