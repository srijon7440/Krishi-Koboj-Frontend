import { test } from 'node:test'
import assert from 'node:assert/strict'
import { listBuyerOffers } from '../src/services/buyerService.js'
import { buyerDemoListings } from '../src/data/buyerData.js'
import { filterBuyerOffers } from '../src/utils/buyerFilters.js'
import { saveHarvest, deleteHarvest } from '../src/services/marketService.js'

function localStore(t) {
  const data = new Map()
  globalThis.localStorage = { getItem:key=>data.get(key)||null, setItem:(key,value)=>data.set(key,value) }
  t.after(()=>delete globalThis.localStorage)
}

test('Buyer marketplace starts with six distinct fictional farmers and no HTTP',async t=>{
  localStore(t)
  const blocked=t.mock.method(globalThis,'fetch',async()=>{throw new Error('Network forbidden')})
  const {items,localUnavailable}=await listBuyerOffers()
  assert.equal(items.length,6)
  assert.equal(new Set(items.map(i=>i.farmer.id)).size,6)
  assert.ok(items.every(i=>i.demo && i.source==='demo'))
  assert.equal(localUnavailable,false)
  assert.equal(blocked.mock.callCount(),0)
})
test('Farmer harvests appear in buyer view and disappear on removal',async t=>{
  localStore(t)
  const listing=await saveHarvest({crop:'Potato',district:'Dhaka',upazila:'Savar',quantity:75,price:30,date:'2027-01-01'})
  const {items}=await listBuyerOffers()
  assert.equal(items.length,7)
  assert.equal(items[0].id,listing.id)
  assert.equal(items[0].source,'local')
  assert.equal(items[0].farmer.id,'local-farmer')
  await deleteHarvest(listing.id)
  assert.equal((await listBuyerOffers()).items.length,6)
})
test('Buyer filtering supports bilingual search, crop, district, sorting and empty states',()=>{
  assert.equal(filterBuyerOffers(buyerDemoListings,{search:'আব্দুল'}).length,1)
  assert.equal(filterBuyerOffers(buyerDemoListings,{search:'tomato'}).length,2)
  assert.equal(filterBuyerOffers(buyerDemoListings,{search:'রাজশাহী'}).length,2)
  assert.equal(filterBuyerOffers(buyerDemoListings,{crop:'Tomato',district:'Rajshahi'}).length,1)
  assert.equal(filterBuyerOffers(buyerDemoListings,{district:'Sylhet'}).length,0)
  assert.equal(filterBuyerOffers(buyerDemoListings,{sort:'price-low'})[0].price,24)
  assert.equal(filterBuyerOffers(buyerDemoListings,{sort:'quantity-high'})[0].quantity,400)
  assert.equal(buyerDemoListings[0].price,25)
})
test('Unavailable local storage still shows fictional offers with a warning flag',async t=>{
  localStore(t)
  localStorage.getItem=()=>'{bad json'
  const result=await listBuyerOffers()
  assert.equal(result.localUnavailable,true)
  assert.equal(result.items.length,6)
})
