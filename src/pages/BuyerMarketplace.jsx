import { useEffect, useState } from 'react'
import FarmPageHeader from '../components/farmer/FarmPageHeader'
import BuyerListingCard from '../components/buyer/BuyerListingCard'
import { cropName } from '../data/marketData'
import { districts } from '../data/districts'
import { locationName } from '../data/locationLabels'
import { listBuyerOffers } from '../services/buyerService'
import { filterBuyerOffers } from '../utils/buyerFilters'

export default function BuyerMarketplace({ language, setLanguage, onBack }) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const [data,setData] = useState({items:[],loading:true,localUnavailable:false,error:false})
  const [search,setSearch] = useState('')
  const [crop,setCrop] = useState('all')
  const [district,setDistrict] = useState('all')
  const [sort,setSort] = useState('default')
  useEffect(() => {
    let active = true
    listBuyerOffers().then(result => { if(active) setData({...result,loading:false,error:false}) })
      .catch(() => { if(active) setData({items:[],loading:false,localUnavailable:false,error:true}) })
    return () => { active = false }
  }, [])
  const offers = filterBuyerOffers(data.items,{search,crop,district,sort})
  const cropOptions = [...new Set(data.items.map(item => item.crop))].sort()
  const districtOptions = [...new Set([...districts.map(d => d.name),...data.items.map(item => item.district)])].sort()
  const reset = () => { setSearch(''); setCrop('all'); setDistrict('all'); setSort('default') }
  const number = value => new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD').format(value)
  return <main className="dashboard-page new-farm-page buyer-page">
    <FarmPageHeader title={L('ক্রেতাদের বাজার','Buyer marketplace')} {...{language,setLanguage,onBack}} />
    <section className="buyer-hero">
      <span className="buyer-kicker">{L('কৃষক থেকে সরাসরি','DIRECT FROM FARMERS')}</span>
      <h2>{L('কৃষকের কাছ থেকে ফসল খুঁজুন','Find crops from local farmers')}</h2>
      <p>{L('কৃষকের তালিকা, দাম, পরিমাণ ও অবস্থান এক জায়গায় দেখুন।','Explore individual farmer listings, compare prices and find the quantity you need.')}</p>
      <div className="buyer-stats"><div><strong>{number(new Set(data.items.map(item => item.farmer.id)).size)}</strong><span>{L('কৃষক প্রোফাইল','Farmer profiles')}</span></div><div><strong>{number(data.items.length)}</strong><span>{L('বিক্রির তালিকা','Crop listings')}</span></div></div>
    </section>
    <p className="buyer-demo-note">{L('ডেমো বাজার: নাম, দাম ও পরিমাণ কাল্পনিক। স্থানীয় তালিকা শুধু এই ডিভাইসে দেখা যায়। কোনো আসল কেনাকাটা বা যোগাযোগ নেই।','Demo marketplace: sample names, prices and quantities are fictional. Local listings stay on this device. No real purchases or contact.')}</p>
    <section className="buyer-filter-panel" aria-label={L('তালিকা খুঁজুন','Find listings')}>
      <h2>{L('ফসল খুঁজুন','Find produce')}</h2>
      <div className="buyer-filter-grid">
        <label className="buyer-search">{L('খুঁজুন','Search')}<input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={L('ফসল, কৃষক বা এলাকা','Crop, farmer or location')}/></label>
        <label>{L('ফসল','Crop')}<select value={crop} onChange={e => setCrop(e.target.value)}><option value="all">{L('সব ফসল','All crops')}</option>{cropOptions.map(c => <option key={c} value={c}>{cropName(c,language)}</option>)}</select></label>
        <label>{L('জেলা','District')}<select value={district} onChange={e => setDistrict(e.target.value)}><option value="all">{L('সব জেলা','All districts')}</option>{districtOptions.map(d => <option key={d} value={d}>{locationName(d,language)}</option>)}</select></label>
        <label className="buyer-search">{L('সাজান','Sort by')}<select value={sort} onChange={e => setSort(e.target.value)}><option value="default">{L('ডিফল্ট','Default')}</option><option value="price-low">{L('কম দাম আগে','Lowest price first')}</option><option value="quantity-high">{L('বেশি পরিমাণ আগে','Highest quantity first')}</option></select></label>
      </div>
      <button type="button" className="buyer-reset" onClick={reset}>{L('ফিল্টার মুছুন','Clear filters')}</button>
    </section>
    <section className="buyer-results" aria-label={L('কৃষকের তালিকা','Farmer listings')}>
      <div className="buyer-results-heading"><h2>{L('কৃষকের বিক্রির তালিকা','Farmer listings')}</h2><span role="status">{number(offers.length)} {L('টি তালিকা','listings')}</span></div>
      {data.loading && <p role="status">{L('তালিকা আসছে…','Loading listings…')}</p>}
      {data.error && <p role="alert" className="buyer-demo-note">{L('তালিকা পড়া যায়নি।','Unable to load listings.')}</p>}
      {data.localUnavailable && <p role="alert" className="buyer-demo-note">{L('স্থানীয় তালিকা পড়া যায়নি। নমুনা তালিকা দেখানো হচ্ছে।','Local listings could not be read. Showing demo offers.')}</p>}
      {!data.loading && !data.error && offers.length === 0 && <div className="buyer-empty"><h3>{L('কোনো তালিকা পাওয়া যায়নি','No matching listings')}</h3><p>{L('অন্য ফসল বা জেলা নির্বাচন করুন।','Try another crop or district.')}</p><button className="buyer-reset" onClick={reset}>{L('সব তালিকা দেখুন','Show all listings')}</button></div>}
      <div className="buyer-listing-grid">{offers.map(item => <BuyerListingCard key={item.id} item={item} language={language}/>)}</div>
    </section>
  </main>
}
