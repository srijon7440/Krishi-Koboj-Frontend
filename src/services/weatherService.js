import { validCoords } from './locationService.js'
import { districtByName, canonicalDistrict } from '../data/districts.js'
import { weatherLocations } from '../data/weatherLocations.js'

// Competition demo: all values are fictional, generated locally, never retrieved.
const bdTime = ms => new Date(ms + 6 * 3600000).toISOString().slice(0,16)
const profiles = {
  clear: { code:0, temperature:26, humidity:70, wind:8, gust:13, precipitation:0, rain:5 },
  wet: { code:61, temperature:24, humidity:88, wind:9, gust:15, precipitation:1, rain:80 },
  windy: { code:2, temperature:27, humidity:65, wind:27, gust:35, precipitation:0, rain:10 },
}

export async function getFarmWeather(district, upazila, { coordinates } = {}) {
  const name = canonicalDistrict(district)
  const coords = coordinates ?? weatherLocations[name]?.[upazila] ?? districtByName[name]?.coords
  if (!validCoords(coords)) throw new Error('Demo weather location unavailable')
  // Fixed scenarios make all traffic-light states reproducible for the showcase.
  const profile = profiles[name === 'Sylhet' ? 'wet' : name === 'Chattogram' ? 'windy' : 'clear']
  const now = Date.now()
  const start = Math.floor(now / 3600000) * 3600000
  const { rain, ...current } = profile
  return {
    isDemo: true,
    current: { time: bdTime(now), ...current },
    hours: Array.from({length: 24}, (_,i) => ({
      time: bdTime(start + (i+1)*3600000), rain,
      precipitation: profile.precipitation, code: profile.code, gust: profile.gust,
    })),
    days: [
      { date: bdTime(now).slice(0,10), code: profile.code, high: profile.temperature+3, low: profile.temperature-9, rain },
      { date: bdTime(now+86400000).slice(0,10), code:2, high:28, low:18, rain:20 },
      { date: bdTime(now+172800000).slice(0,10), code:61, high:25, low:17, rain:70 },
    ],
  }
}

export function weatherDescription(code) {
  if (code === 0) return ['☀️','রোদ','Clear']
  if (code === 1 || code === 2) return ['🌤️','আংশিক মেঘ','Partly cloudy']
  if (code === 3) return ['☁️','মেঘলা','Cloudy']
  if ([45,48].includes(code)) return ['🌫️','কুয়াশা','Fog']
  if ([51,53,55,56,57].includes(code)) return ['🌦️','গুঁড়ি বৃষ্টি','Drizzle']
  if ([61,63,65,66,67,80,81,82].includes(code)) return ['🌧️','বৃষ্টি','Rain']
  if ([71,73,75,77,85,86].includes(code)) return ['❄️','তুষার','Snow']
  if ([95,96,99].includes(code)) return ['⛈️','বজ্রঝড়','Thunderstorm']
  return ['🌦️','তথ্য নেই','Unavailable']
}
