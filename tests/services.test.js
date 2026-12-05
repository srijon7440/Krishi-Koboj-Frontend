import { test } from 'node:test'
import assert from 'node:assert/strict'
import { locationData } from '../src/data/locations.js'
import { weatherLocations } from '../src/data/weatherLocations.js'
import { getFarmWeather, weatherDescription } from '../src/services/weatherService.js'
import {createFarm,getFarm} from '../src/services/farmService.js'
import { readListings, createListing, removeListing } from '../src/services/marketService.js'

test('Every selectable upazila has approximate forecast coordinates', () => {
  for (const [district, upazilas] of Object.entries(locationData)) {
    for (const upazila of upazilas) assert.equal(weatherLocations[district][upazila].length, 2)
  }
})

test('Sample weather has the expected local data shape and no fetch calls', async t => {
  const blocked=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
  const data=await getFarmWeather('Dhaka','Savar')
  assert.equal(data.isDemo,true)
  assert.equal(data.current.humidity,70)
  assert.equal(data.days[2].rain,70)
  assert.equal(weatherDescription(45)[2],'Fog')
  await assert.rejects(()=>getFarmWeather('unknown','unknown'),/location unavailable/)
  assert.equal(blocked.mock.callCount(),0)
})

test('Dry, rain and wind demo scenarios are reproducible', async () => {
  assert.equal((await getFarmWeather('Dhaka','Savar')).current.code,0)
  assert.equal((await getFarmWeather('Sylhet','District-wide')).current.code,61)
  assert.equal((await getFarmWeather('Chattogram','District-wide')).current.gust,35)
})

test('Local listings are saved and removed', () => {
  const map = new Map()
  globalThis.localStorage = { getItem:key=>map.get(key)||null, setItem:(key,value)=>map.set(key,value) }
  try {
    assert.equal(readListings().length,0)
    const record=createListing({crop:'Potato',quantity:50,price:20})
    assert.equal(readListings()[0].quantity,50)
    removeListing(record.id)
    assert.equal(readListings().length,0)
  } finally { delete globalThis.localStorage }
})

test('Reserved farm adapter creates and retrieves local data with no HTTP',async t=>{
  const blocked=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
  const record=await createFarm({crop:'Potato',district:'Dhaka'})
  assert.ok(record.id)
  assert.deepEqual(await getFarm(record.id),record)
  await assert.rejects(()=>getFarm('missing'),/not found/)
  assert.equal(blocked.mock.callCount(),0)
})
