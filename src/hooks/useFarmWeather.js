import {useEffect,useState,useCallback} from 'react'
import {getFarmWeather} from '../services/weatherService'
const REFRESH_MS=15*60000

export default function useFarmWeather(district,upazila,coordinates,enabled=true){
 const [attempt,setAttempt]=useState(0)
 const [result,setResult]=useState({key:'',status:'loading',data:null})
 const lat=coordinates?.[0],lon=coordinates?.[1]
 const key=`${district}/${upazila}/${lat}/${lon}`
 const refresh=useCallback(()=>setAttempt(n=>n+1),[])
 useEffect(()=>{
  if(!enabled)return
  const timer=setInterval(refresh,REFRESH_MS)
  return()=>clearInterval(timer)
 },[enabled,refresh])
 useEffect(()=>{
  if(!enabled)return
  let active=true
  setResult({key,status:'loading',data:null})
  getFarmWeather(district,upazila,{coordinates:lat!=null&&lon!=null?[lat,lon]:undefined})
   .then(data=>{if(active)setResult({key,status:'ready',data,fetchedAt:Date.now()})})
   .catch(()=>{if(active)setResult({key,status:'error',data:null})})
  return()=>{active=false}
 },[district,upazila,key,lat,lon,enabled,attempt])
 const state=enabled&&result.key===key?result:{status:'loading',data:null}
 return {...state,refresh}
}
