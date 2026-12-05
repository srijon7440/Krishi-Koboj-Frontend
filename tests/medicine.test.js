import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getAdvisory,checkSafety,weatherCaution} from '../src/utils/advisoryEngine.js'
import {calculateDose,areaHectares} from '../src/utils/dosageCalculator.js'
import {findProducts} from '../src/services/pesticideService.js'
const ready={confirmed:true,labelChecked:true,fieldChecked:true,limitsChecked:true,stage:'vegetative',daysToHarvest:'10',phi:'7',weatherStatus:'check-field'}
test('Healthy, unknown or wrong crop-condition combinations never return products',()=>{
 for(const [crop,condition,problem] of [['Potato','healthy','late-blight'],['Potato','pest','late-blight'],['Brinjal','symptoms','late-blight'],['Tomato','symptoms','unknown']]) assert.equal(getAdvisory(crop,condition,problem).products.length,0)
})
test('Reference candidates are filtered by crop and exact problem',()=>{
 const p=getAdvisory('Brinjal','pest','fruit-borer').products
 assert.equal(p.length,3);assert.ok(p.every(x=>x.crop==='Brinjal'&&x.problem==='fruit-borer'&&x.source.startsWith('https://dae.gov.bd/')))
 assert.ok(findProducts('Potato','late-blight').length>=3)
 assert.ok(findProducts('Tomato','early-blight').length>=3)
})
test('Safety locks uncertain diagnosis, missing PHI, early harvest and weather',()=>{
 assert.equal(checkSafety(ready),'ready');assert.equal(checkSafety({...ready,confirmed:false}),'checks');assert.equal(checkSafety({...ready,phi:''}),'harvest-unknown');assert.equal(checkSafety({...ready,daysToHarvest:'2'}),'harvest-lock');assert.equal(checkSafety({...ready,weatherStatus:'unknown'}),'weather-lock');assert.equal(checkSafety({...ready,weatherStatus:'caution'}),'weather-lock')
})
test('Weather locks stale, missing, rain and fog forecasts',()=>{
 const time='2026-12-05T12:00',now=Date.parse(time+'+06:00'),weather={current:{time,code:0,wind:4,gust:8,precipitation:0},days:[{rain:5}],hours:[13,14,15].map(h=>({time:`2026-12-05T${h}:00`,code:0,rain:5,precipitation:0,gust:8}))}
 assert.equal(weatherCaution(weather,now),'check-field');assert.equal(weatherCaution(weather,now+4*3600000),'unknown');assert.equal(weatherCaution(null,now),'unknown');assert.equal(weatherCaution({...weather,current:{...weather.current,code:45}},now),'caution');assert.equal(weatherCaution({...weather,days:[{rain:70}]},now),'caution')
})
test('Arithmetic only: handles last partial tank and blocks unsafe or invalid input',()=>{
 const input={product:{rate:2,unit:'g',basis:'perLitre'},waterLitres:20,tankLitres:16,areaSize:10,areaUnit:'Shotok',safety:'ready'}
 const d=calculateDose(input);assert.equal(d.total,40);assert.equal(d.fullTank,32);assert.equal(d.fills,2);assert.equal(d.lastAmount,8);assert.equal(calculateDose({...input,safety:'weather-lock'}),null);assert.equal(calculateDose({...input,waterLitres:''}),null)
 assert.equal(calculateDose({...input,product:{rate:100,unit:'g',basis:'perArea'}}).total,100*areaHectares(10,'Shotok'))
})
