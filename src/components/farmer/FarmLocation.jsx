import {useState,useMemo} from 'react'
import {DISTRICT_WIDE} from '../../data/districts'
import {validBangladeshCoords} from '../../services/locationService'
export default function FarmLocation({directory,district,upazila,onDistrict,onUpazila,gps,onGps,language,errors}){
 const L=(bn,en)=>language==='bn'?bn:en
 const [gpsStatus,setGpsStatus]=useState('idle')
 const districts=useMemo(()=>[...new Map(directory.rows.map(r=>[r.district,r])).values()].sort((a,b)=>(language==='bn'?a.districtBn:a.district).localeCompare(language==='bn'?b.districtBn:b.district,language)),[directory.rows,language])
 const areas=useMemo(()=>directory.rows.filter(r=>r.district===district).sort((a,b)=>a.upazila===DISTRICT_WIDE?-1:b.upazila===DISTRICT_WIDE?1:(language==='bn'?a.upazilaBn:a.upazila).localeCompare(language==='bn'?b.upazilaBn:b.upazila,language)),[directory.rows,district,language])
 // Simulate location selection using the bundled reference coordinates.
 function cancelGps(){setGpsStatus('idle');onGps(null)}
 function locate(){
  const row=areas.find(r=>r.upazila===upazila)
  if(!validBangladeshCoords(row?.coords)){setGpsStatus('error');return}
  onGps({coords:[...row.coords],accuracy:null});setGpsStatus('ready')
 }
 return <section className="setup-card location-panel">
  <div className="step-title"><span>3</span><h3>{L('আপনার খামার কোথায়?','Where is your farm?')}</h3></div>
  <p className="field-note" role="status">{L('৬৪ জেলা ও ২৫টি নমুনা উপজেলা স্থানীয়ভাবে আছে। অন্য জেলার জন্য পুরো জেলা বাছুন।','All 64 districts and 25 bundled upazilas are available locally. Use district-wide selection elsewhere.')}</p>
  <label htmlFor="farm-district">{L('জেলা','District')}</label>
  <select id="farm-district" className="large-input" value={district} onChange={e=>{cancelGps();onDistrict(e.target.value)}}><option value="">{L('জেলা নির্বাচন করুন','Choose district')}</option>{districts.map(r=><option key={r.district} value={r.district}>{L(r.districtBn,r.district)}</option>)}</select>
  {errors.selectedDistrict&&<p className="error-message">{errors.selectedDistrict}</p>}
  <label htmlFor="farm-upazila" className="second-label">{L('উপজেলা (ঐচ্ছিক)','Upazila (optional)')}</label>
  <select id="farm-upazila" className="large-input" value={upazila} disabled={!district} onChange={e=>{cancelGps();onUpazila(e.target.value||DISTRICT_WIDE)}}>{!district&&<option value="">{L('উপজেলা নির্বাচন করুন','Choose upazila')}</option>}{areas.map(r=><option key={r.upazila} value={r.upazila}>{r.upazila===DISTRICT_WIDE?L('পুরো জেলা / উপজেলা জানা নেই','District-wide / upazila unknown'):L(r.upazilaBn,r.upazila)}</option>)}</select>
  {errors.selectedUpazila&&<p className="error-message">{errors.selectedUpazila}</p>}
  <div className="gps-panel"><strong>📍 {L('নমুনা জমির অবস্থান (ঐচ্ছিক)','Demo farm location (optional)')}</strong><p className="field-note">{L('নির্বাচিত এলাকার নমুনা স্থানাঙ্ক ব্যবহার করা হবে। আসল GPS বা ইন্টারনেট ব্যবহার করা হয় না।','Uses the selected area\'s reference coordinates. No real GPS or network access.')}</p>
  <button type="button" className="outline-action gps-button" onClick={locate} disabled={!district||!upazila}>{L('নমুনা অবস্থান ব্যবহার করুন','Use sample location')}</button>
  {gps&&<p className="success-note" role="status">{L('নমুনা অবস্থান বাছাই হয়েছে','Sample location selected')} <button type="button" className="outline-action" onClick={cancelGps}>{L('বাদ দিন','Remove')}</button></p>}
  {gpsStatus==='error'&&<p className="notice" role="alert">{L('নমুনা অবস্থান পাওয়া যায়নি।','Sample location unavailable.')}</p>}
  </div>
 </section>
}
