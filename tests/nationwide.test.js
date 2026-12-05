import {test} from 'node:test'
import assert from 'node:assert/strict'
import {districts,DISTRICT_WIDE,canonicalDistrict} from '../src/data/districts.js'
import {fallbackLocations,mergeDirectory,validBangladeshCoords} from '../src/services/locationService.js'
import {getFarmWeather} from '../src/services/weatherService.js'

test('All 64 district choices are bundled and have a bilingual label and usable reference coordinates',()=>{
 assert.equal(districts.length,64)
 assert.equal(new Set(districts.map(d=>d.name)).size,64)
 const rows=fallbackLocations.filter(r=>r.upazila===DISTRICT_WIDE)
 assert.equal(rows.length,64)
 for(const r of rows){assert.ok(r.districtBn);assert.ok(validBangladeshCoords(r.coords));assert.equal(r.coordinateSource,'district')}
})
test('All 64 districts have local sample weather without network access',async t=>{
 const fetchMock=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
 for(const d of districts){
   const weather=await getFarmWeather(d.name,DISTRICT_WIDE)
   assert.equal(weather.isDemo,true)
   assert.equal(weather.days.length,3)
   assert.equal(weather.hours.length,24)
 }
 assert.equal(fetchMock.mock.callCount(),0)
})
test('District forecast fallback is clearly classified; supplied upazila coordinates take precedence',()=>{
 const base={district:'Comilla',upazila:'Example area',districtBn:'কুমিল্লা',upazilaBn:'উদাহরণ'}
 assert.equal(canonicalDistrict('Comilla'),'Cumilla')
 const rows=mergeDirectory([{...base,coords:null},{...base,upazila:'Other area',coords:[23.5,91.2]},{...base,upazila:'Invalid area',coords:[0,0]}])
 assert.equal(rows.find(r=>r.upazila==='Example area').coordinateSource,'district')
 assert.deepEqual(rows.find(r=>r.upazila==='Other area').coords,[23.5,91.2])
 assert.equal(rows.find(r=>r.upazila==='Other area').coordinateSource,'reference')
 assert.equal(rows.find(r=>r.upazila==='Invalid area').coordinateSource,'district')
 assert.equal(rows.filter(r=>r.upazila===DISTRICT_WIDE).length,64)
})
