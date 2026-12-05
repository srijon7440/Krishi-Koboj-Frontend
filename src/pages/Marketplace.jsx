import { useState,useEffect } from 'react'
import { locationName } from '../data/locationLabels'
import FarmPageHeader from '../components/farmer/FarmPageHeader'
import { demoListings, cropName, cropIcon } from '../data/marketData'
import {districts} from '../data/districts'
import { listHarvests, deleteHarvest } from '../services/marketService'

export default function Marketplace({language,setLanguage,onBack,onHarvestOpen}) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const [local,setLocal] = useState({items:[],error:false,loading:true})
  const [deleting,setDeleting]=useState(false)
  const [reload,setReload]=useState(0)
  useEffect(()=>{let active=true;listHarvests().then(items=>{if(active)setLocal({items,error:false,loading:false})}).catch(()=>{if(active)setLocal({items:[],error:true,loading:false})});return()=>{active=false}},[reload])
  const [crop,setCrop] = useState('all')
  const [district,setDistrict] = useState('all')
  const [tab,setTab] = useState('mine')
  const [confirmId,setConfirmId] = useState(null)
  const [deleteError,setDeleteError] = useState(false)
  const items = (tab==='mine'?local.items:demoListings).filter(item => (crop==='all'||item.crop===crop)&&(district==='all'||item.district===district))
  async function remove(id) { if(deleting)return;setDeleting(true);try { await deleteHarvest(id);setLocal(prev=>({...prev,items:prev.items.filter(item=>item.id!==id)}));setConfirmId(null);setDeleteError(false) }catch{setDeleteError(true)}finally{setDeleting(false)} }
  return <main className="dashboard-page new-farm-page">
    <FarmPageHeader title={`🛒 ${L('ফসলের বাজার','Crop marketplace')}`} {...{language,setLanguage,onBack}}/>
    <section className="dashboard-card farm-banner"><span>🌾</span><div><h2>{L('আপনার ফসল, আপনার দাম','Your crop, your price')}</h2><p>{L('নিজের বিক্রির তালিকা দেখুন।','Manage your harvest listings.')}</p></div></section>
    <section className="dashboard-card"><p className="notice">{L('পরীক্ষামূলক বাজার। আসল ক্রেতা, বাজারদর বা লেনদেন এখনো যুক্ত নয়।','Prototype marketplace. No live buyers, market prices or transactions yet.')}</p><button className="large-action" onClick={onHarvestOpen}>{L('+ ফসল বিক্রির জন্য যোগ করুন','+ Add harvest listing')}</button></section>
    <section className="dashboard-card">
      <div className="market-tabs"><button aria-pressed={tab==='mine'} className={tab==='mine'?'active':''} onClick={()=>{setTab('mine');setConfirmId(null)}}>{L('আমার তালিকা','My listings')}</button><button aria-pressed={tab==='demo'} className={tab==='demo'?'active':''} onClick={()=>{setTab('demo');setConfirmId(null)}}>{L('নমুনা বাজার','Demo market')}</button></div>
      <div className="farmer-form market-filters"><label htmlFor="filter-crop">{L('ফসল','Crop')}</label><select id="filter-crop" value={crop} onChange={e=>setCrop(e.target.value)}><option value="all">{L('সব ফসল','All crops')}</option>{['Potato','Tomato','Brinjal'].map(c=><option key={c} value={c}>{cropName(c,language)}</option>)}</select><label htmlFor="filter-district">{L('জেলা','District')}</label><select id="filter-district" value={district} onChange={e=>setDistrict(e.target.value)}><option value="all">{L('সব জেলা','All districts')}</option>{[...new Set([...districts.map(d=>d.name),...local.items.map(item=>item.district)])].filter(Boolean).sort().map(d=><option key={d} value={d}>{language==='bn'?local.items.find(i=>i.district===d)?.districtBn||locationName(d,language):d}</option>)}</select></div>
      {local.loading&&tab==='mine'&&<p role="status">{L('তালিকা আসছে…','Loading listings…')}</p>}{local.error && tab==='mine' && <><p role="alert" className="notice">{L('সংরক্ষিত তালিকা পড়া যায়নি।','Unable to read saved listings.')}</p><button className="outline-action" onClick={()=>{setLocal(p=>({...p,loading:true,error:false}));setReload(n=>n+1)}}>{L('আবার চেষ্টা করুন','Retry')}</button></>}
      {deleteError && <p role="alert" className="notice">{L('তালিকা মুছতে সমস্যা হয়েছে।','Unable to remove listing.')}</p>}
      {!items.length && !(tab==='mine'&&(local.loading||local.error)) && <p className="field-note" role="status">{L('কোনো তালিকা নেই।','No matching listings.')}</p>}
      {items.map(item=><article className="market-listing" key={item.id}><div className="listing-top"><span aria-hidden="true">{cropIcon(item.crop)}</span><div><h3>{cropName(item.crop,language)}</h3><p>{language==='bn'?item.upazilaBn||locationName(item.upazila,language):item.upazila}, {language==='bn'?item.districtBn||locationName(item.district,language):item.district}</p></div><strong>৳{item.price}/{L('কেজি','kg')}</strong></div><p>⚖️ {item.quantity} {L('কেজি','kg')} · 📅 {item.date||L('নমুনা','Example')}</p><p className="field-note">{item.demo?L('কাল্পনিক দাম ও পরিমাণ','Illustrative price and quantity'):L('শুধু এই ডিভাইসে সংরক্ষিত','Saved on this device only')}</p>{!item.demo && (confirmId===item.id?<div className="confirm-row"><button className="outline-action" disabled={deleting} onClick={()=>remove(item.id)}>{L('হ্যাঁ, মুছুন','Yes, remove')}</button><button className="outline-action" onClick={()=>setConfirmId(null)}>{L('বাতিল','Cancel')}</button></div>:<button className="outline-action" onClick={()=>setConfirmId(item.id)}>{L('তালিকা মুছুন','Remove listing')}</button>)}</article>)}
    </section>
  </main>
}
