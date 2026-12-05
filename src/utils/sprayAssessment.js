// Conservative prototype screening, NOT a disease forecast or pesticide approval.
// Weather flags are illustrative screening thresholds, not product-label limits.
export const WEATHER_SCREEN = Object.freeze({gustKmH:25, rainProbability:50, freshnessMinutes:90})
const wetCodes = new Set([45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99])
const validCode = code => [0,1,2,3].includes(code)||wetCodes.has(code)
const timeOf = time => typeof time==='string'?Date.parse(`${time}+06:00`):NaN
const nonnegative = v => Number.isFinite(v)&&v>=0
export function assessWeather(weather,now=Date.now()) {
 const c=weather?.current, time=timeOf(c?.time)
 if(!c||!Number.isFinite(time)||Math.abs(now-time)>WEATHER_SCREEN.freshnessMinutes*60000||!validCode(c.code)||![c.wind,c.gust,c.precipitation].every(nonnegative))return 'unavailable'
 if(wetCodes.has(c.code)||c.precipitation>0)return 'wet'
 if(c.wind>=WEATHER_SCREEN.gustKmH||c.gust>=WEATHER_SCREEN.gustKmH)return 'wind'
 // Require three consecutive near-term forecast hours. Missing values never imply safe conditions.
 const start=Math.floor(now/3600000)*3600000
 const hours=[1,2,3].map(h=>weather.hours?.find(row=>timeOf(row.time)===start+h*3600000))
 if(hours.some(h=>!h||!validCode(h.code)||!nonnegative(h.rain)||h.rain>100||!nonnegative(h.precipitation)||!nonnegative(h.gust)))return 'unavailable'
 if(hours.some(h=>h.rain>=WEATHER_SCREEN.rainProbability||h.precipitation>0||wetCodes.has(h.code)))return 'wet'
 if(hours.some(h=>h.gust>=WEATHER_SCREEN.gustKmH))return 'wind'
 return 'no-weather-flag'
}
export function assessSpray({weather,condition,harvestSoon,now=Date.now()}) {
 if(harvestSoon)return {level:'red',reason:'harvest'}
 const flag=assessWeather(weather,now)
 if(flag==='wet'||flag==='wind')return {level:'red',reason:flag}
 if(flag==='unavailable')return {level:'amber',reason:'unavailable'}
 if(condition==='healthy')return {level:'green',reason:'monitor'}
 if(condition==='symptoms')return {level:'amber',reason:'symptoms'}
 return {level:'amber',reason:'inspect'}
}
