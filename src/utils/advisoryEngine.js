import {assessWeather} from './sprayAssessment.js'
import { findProducts } from '../services/pesticideService.js'
import { getProblems } from '../data/cropDiseases.js'
export function getAdvisory(crop, condition, problem) {
  if (condition === 'healthy') return { status:'monitor', products:[] }
  if (!getProblems(crop,condition).some(d => d.id === problem)) return { status:'unknown', products:[] }
  return { status:'suspected', products:findProducts(crop,problem) }
}
// Weather is a caution, not an approval to spray. The model forecast does not know actual field conditions.
export function weatherCaution(weather, now = Date.now()) {
  const flag=assessWeather(weather,now)
  if(flag==='unavailable')return 'unknown'
  if(flag!=='no-weather-flag'||!Number.isFinite(weather.days?.[0]?.rain))return flag==='no-weather-flag'?'unknown':'caution'
  return weather.days[0].rain>=50?'caution':'check-field' 
}
export function checkSafety({confirmed,labelChecked,fieldChecked,limitsChecked,stage,daysToHarvest,phi,weatherStatus}) {
  if (!confirmed || !labelChecked || !fieldChecked || !limitsChecked || !stage) return 'checks'
  if (daysToHarvest === '' || phi === '' || daysToHarvest == null || phi == null) return 'harvest-unknown'
  const days=Number(daysToHarvest), interval=Number(phi)
  if (!Number.isInteger(days)||!Number.isInteger(interval)||days<0||interval<0) return 'harvest-unknown'
  if (days<interval) return 'harvest-lock'
  if (weatherStatus!=='check-field') return 'weather-lock'
  return 'ready'
}
