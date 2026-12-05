import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalizeLocations,getLocations,validCoords} from '../src/services/locationService.js'
import {getFarmWeather} from '../src/services/weatherService.js'
import {assessSpray,assessWeather} from '../src/utils/sprayAssessment.js'
const now=Date.parse('2026-12-05T12:30+06:00')
const forecast={current:{time:'2026-12-05T12:15',code:0,wind:5,gust:10,precipitation:0},hours:[13,14,15].map(h=>({time:`2026-12-05T${h}:00`,code:0,rain:5,precipitation:0,gust:10}))}
const rows=Array.from({length:495},(_,i)=>({level:3,parent:{name:{en:`District ${i%64}`,local:`জেলা ${i%64}`}},name:{en:`Upazila ${i}`,local:`উপজেলা ${i}`},geo:{lat:'23.7',lon:'90.4'}}))
test('Optional future directory parser groups 495 records into 64 districts; malformed data rejected',()=>{
 const records=normalizeLocations(rows);assert.equal(records.length,495);assert.equal(new Set(records.map(r=>r.district)).size,64);assert.deepEqual(records[0].coords,[23.7,90.4]);assert.equal(records[0].upazilaBn,'উপজেলা 0');assert.throws(()=>normalizeLocations(rows.slice(0,5)));assert.throws(()=>normalizeLocations([...rows,rows[0]]));assert.equal(validCoords([91,0]),false)
})
test('Local directory contains 64 districts and 25 bundled upazilas with no HTTP',async t=>{
 const blocked=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
 const local=await getLocations()
 assert.equal(local.length,89)
 assert.equal(new Set(local.map(r=>r.district)).size,64)
 assert.equal(blocked.mock.callCount(),0)
})
test('Local forecast provides usable near-term demo conditions',async t=>{
 const blocked=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
 const result=await getFarmWeather('Dhaka','Savar',{coordinates:[25.12,89.21]})
 assert.equal(result.current.gust,13)
 assert.equal(result.hours[0].rain,5)
 assert.equal(assessWeather(result),'no-weather-flag')
 assert.equal(assessSpray({weather:result,condition:'healthy'}).level,'green')
 assert.equal(assessSpray({weather:result,condition:'symptoms'}).level,'amber')
 assert.equal(assessSpray({weather:result,condition:'healthy',harvestSoon:true}).level,'red')
 assert.equal(assessWeather(await getFarmWeather('Sylhet','District-wide')),'wet')
 assert.equal(assessWeather(await getFarmWeather('Chattogram','District-wide')),'wind')
 assert.equal(blocked.mock.callCount(),0)
})
test('Green requires no reported symptoms and complete recent forecast; not an approval',()=>{
 assert.equal(assessSpray({weather:forecast,condition:'healthy',now}).level,'green');assert.equal(assessSpray({weather:forecast,condition:'symptoms',now}).level,'amber');assert.equal(assessSpray({weather:forecast,condition:'',now}).level,'amber');assert.equal(assessSpray({weather:null,condition:'healthy',now}).level,'amber');assert.equal(assessSpray({weather:forecast,condition:'healthy',now:now+4*3600000}).level,'amber')
})
test('Weather holds for rain/fog/strong wind, missing hourly data blocks green, harvest overrides',()=>{
 assert.equal(assessSpray({weather:forecast,condition:'healthy',harvestSoon:true,now}).reason,'harvest');assert.equal(assessWeather({...forecast,current:{...forecast.current,code:45}},now),'wet');assert.equal(assessWeather({...forecast,current:{...forecast.current,gust:40}},now),'wind');assert.equal(assessWeather({...forecast,hours:forecast.hours.slice(1)},now),'unavailable');assert.equal(assessWeather({...forecast,hours:forecast.hours.map(h=>({...h,rain:80}))},now),'wet');assert.equal(assessWeather({...forecast,current:{...forecast.current,gust:null}},now),'unavailable')
})
