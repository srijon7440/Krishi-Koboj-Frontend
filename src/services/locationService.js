import {locationData} from '../data/locations.js'
import {upazilaNames} from '../data/locationLabels.js'
import {weatherLocations} from '../data/weatherLocations.js'
import {districts,districtByName,DISTRICT_WIDE,canonicalDistrict} from '../data/districts.js'

export const LOCATION_SOURCE = 'https://github.com/open-admin-data/bangladesh-administrative-divisions'
export const districtRows = districts.map(d=>({district:d.name,upazila:DISTRICT_WIDE,districtBn:d.bn,upazilaBn:'জেলা ভিত্তিক',coords:d.coords,coordinateSource:'district'}))
const legacyRows = Object.entries(locationData).flatMap(([district,areas])=>areas.map(upazila=>({district,upazila,districtBn:districtByName[district].bn,upazilaBn:upazilaNames[upazila]||upazila,coords:weatherLocations[district][upazila],coordinateSource:'reference'})))
export const fallbackLocations = [...districtRows,...legacyRows]
export function validCoords(coords) {
  return Array.isArray(coords)&&coords.length===2&&coords.every(Number.isFinite)&&Math.abs(coords[0])<=90&&Math.abs(coords[1])<=180
}
// Reject remote coordinates outside Bangladesh's broad bounding box; not a boundary test.
export function validBangladeshCoords(coords){return validCoords(coords)&&coords[0]>=20.5&&coords[0]<=27&&coords[1]>=87.5&&coords[1]<=93}
export function normalizeLocations(rows) {
  if (!Array.isArray(rows)) throw new Error('Invalid location directory')
  const result=rows.filter(r=>r.level===3&&r.parent?.name?.en&&r.name?.en).map(r=>({district:canonicalDistrict(r.parent.name.en),upazila:r.name.en,districtBn:r.parent.name.local||r.parent.name.en,upazilaBn:r.name.local||r.name.en,coords:r.geo?.lat != null&&r.geo?.lon != null&&r.geo.lat!==''&&r.geo.lon!==''?[Number(r.geo.lat),Number(r.geo.lon)]:null})).map(r=>({...r,coords:validBangladeshCoords(r.coords)?r.coords:null,coordinateSource:'reference'}))
  if(new Set(result.map(r=>r.district)).size!==64||result.length<490) throw new Error('Incomplete national directory')
  if(new Set(result.map(r=>`${r.district}/${r.upazila}`)).size!==result.length) throw new Error('Duplicate location entries')
  return result
}
export function mergeDirectory(rows){
  const map=new Map(fallbackLocations.map(r=>[`${r.district}/${r.upazila}`,r]))
  for(const row of rows){
    const district=canonicalDistrict(row.district), d=districtByName[district]
    if(!d||row.upazila===DISTRICT_WIDE)continue
    const key=`${district}/${row.upazila}`,old=map.get(key)
    const coords=validBangladeshCoords(row.coords)?row.coords:old?.coords||d.coords
    const coordinateSource=validBangladeshCoords(row.coords)||old?.coords?'reference':'district'
    map.set(key,{...row,district,districtBn:d.bn,coords,coordinateSource})
  }
  return [...map.values()]
}
// Return only bundled records, regardless of browser connectivity.
export async function getLocations() {
  return fallbackLocations.map(row => ({...row, coords:[...row.coords]}))
}
