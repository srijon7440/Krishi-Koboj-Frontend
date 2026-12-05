import { useState } from 'react'
import { locationName } from '../data/locationLabels'
import FarmPageHeader from '../components/farmer/FarmPageHeader'
import { cropName, cropIcon } from '../data/marketData'
import { saveHarvest } from '../services/marketService'

export default function Harvest({ selectedCrop, selectedDistrict, selectedUpazila, location, landSize, landUnit, language, setLanguage, onBack, onMarketOpen }) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const [date,setDate] = useState('')
  const [quantity,setQuantity] = useState('')
  const [price,setPrice] = useState('')
  const [message,setMessage] = useState('')
  const [saved,setSaved] = useState(false)
  const [saving,setSaving] = useState(false)
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
  async function submit(e) {
    e.preventDefault()
    if (!date || date < today || !Number.isFinite(Number(quantity)) || Number(quantity)<=0 || !Number.isFinite(Number(price)) || Number(price)<=0 || !selectedCrop || !selectedUpazila) { setMessage('invalid'); return }
    if(saving||saved)return
    setSaving(true)
    try {
      await saveHarvest({ crop:selectedCrop, district:selectedDistrict, upazila:selectedUpazila, districtBn:location?.districtBn, upazilaBn:location?.upazilaBn, date, quantity:Number(quantity), price:Number(price) })
      setSaved(true); setMessage('saved')
    } catch { setMessage('error') } finally {setSaving(false)}
  }
  return <main className="dashboard-page new-farm-page">
    <FarmPageHeader title={`🧺 ${L('ফসল তোলা ও বিক্রি','Harvest & sell')}`} {...{language,setLanguage,onBack}} />
    <section className="dashboard-card farm-banner"><span>{cropIcon(selectedCrop)}</span><div><h2>{cropName(selectedCrop,language)}</h2><p>{language==='bn'?location?.upazilaBn||locationName(selectedUpazila,language):selectedUpazila}, {language==='bn'?location?.districtBn||locationName(selectedDistrict,language):selectedDistrict} · {landSize} {landUnit}</p></div></section>
    <section className="dashboard-card"><h2>{L('১. ফসল তোলার তথ্য','1. Harvest details')}</h2><p className="field-note">{L('ফসল দেখে নিজে তারিখ ঠিক করুন। এটি স্বয়ংক্রিয় ফলন বা নিরাপদ ফসল তোলার পূর্বাভাস নয়।','Choose the date based on actual crop maturity. This is not an automatic yield or safe-harvest prediction.')}</p>
      <form className="farmer-form" onSubmit={submit}>
        <label htmlFor="harvest-date">📅 {L('কবে ফসল তুলবেন?','Expected harvest date')}</label><input id="harvest-date" type="date" min={today} value={date} onChange={e=>{setDate(e.target.value);setSaved(false)}} required />
        <label htmlFor="harvest-qty">⚖️ {L('কত কেজি বিক্রি করবেন?','Quantity to sell (kg)')}</label><input id="harvest-qty" type="number" min="0.01" step="any" inputMode="decimal" placeholder={L('কেজি লিখুন','Enter kg')} value={quantity} onChange={e=>{setQuantity(e.target.value);setSaved(false)}} required />
        <label htmlFor="harvest-price">💰 {L('প্রতি কেজির দাম (টাকা)','Asking price per kg (৳)')}</label><input id="harvest-price" type="number" min="0.01" step="any" inputMode="decimal" placeholder={L('দাম লিখুন','Enter price')} value={price} onChange={e=>{setPrice(e.target.value);setSaved(false)}} required />
        <div className="harvest-total"><small>{L('সম্ভাব্য মোট বিক্রি (খরচ বাদ দেওয়ার আগে)','Estimated gross sale (before costs)')}</small><strong>৳{Number.isFinite(Number(quantity)*Number(price)) && Number(quantity)>0 && Number(price)>0 ? (Number(quantity)*Number(price)).toLocaleString('en-BD',{maximumFractionDigits:2}) : '0'}</strong></div>
        <p className="notice">{L('ওষুধ ব্যবহারের পর লেবেলের অপেক্ষার সময় শেষ হয়েছে কিনা যাচাই করুন।','Check that all product-label pre-harvest waiting periods have passed before harvesting.')}</p>
        <button className="large-action" disabled={saved||saving}>{saving?L('সংরক্ষণ হচ্ছে…','Saving…'):saved ? L('✓ সংরক্ষিত','✓ Saved') : L('🧺 বিক্রির তালিকা সংরক্ষণ','🧺 Save sale listing')}</button>
        {message && <p role="status" className={message==='saved'?'success-note':'notice'}>{message==='saved'?L('এই ডিভাইসে তালিকা সংরক্ষিত হয়েছে।','Listing saved on this device.'):message==='invalid'?L('সঠিক তারিখ, পরিমাণ ও দাম দিন।','Enter a valid date, quantity and price.'):L('সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।','Could not save. Try again.')}</p>}
      </form>
    </section>
    <section className="dashboard-card"><p className="field-note">{L('নমুনা ব্যবস্থা: তালিকা এই ডিভাইসের ক্রেতাদের বাজারে দেখা যাবে, অন্য ডিভাইসে যাবে না।','Prototype: listings appear in the buyer marketplace on this device only, not on other devices.')}</p><button type="button" className="large-action secondary-action" onClick={onMarketOpen}>{L('🛒 বাজার দেখুন','🛒 View marketplace')}</button></section>
  </main>
}
