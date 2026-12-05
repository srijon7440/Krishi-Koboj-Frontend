import {useEffect,useState} from 'react'
import {assessSpray} from '../../utils/sprayAssessment'
export default function SprayAdvisor({weather,language,onMedicineOpen}) {
 const L=(bn,en)=>language==='bn'?bn:en
 const [condition,setCondition]=useState(''),[harvestSoon,setHarvestSoon]=useState(false)
 const [now,setNow]=useState(()=>Date.now())
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),30000);return()=>clearInterval(timer)},[])
 const result=assessSpray({weather:weather.status==='ready'?weather.data:null,condition,harvestSoon,now})
 const messages={
  harvest:[L('ফসল তোলার আগে অপেক্ষা করুন','Hold: harvest approaching'),L('ওষুধের লেবেলের অপেক্ষার সময় (PHI) ও শেষ প্রয়োগ যাচাই না করে স্প্রে করবেন না।','Check the product’s pre-harvest interval (PHI) and last application before any spray.')],
  wet:[L('আপাতত স্প্রে বন্ধ রাখুন','Hold spraying for now'),L('পূর্বাভাসে বৃষ্টি, কুয়াশা বা ভেজা আবহাওয়ার সংকেত আছে। জমির অবস্থা যাচাই করুন।','Sample weather flags rain, fog or wet conditions. Check actual field conditions.')],
  wind:[L('বাতাসের ঝুঁকি আছে','Hold: wind caution'),L('পূর্বাভাসে জোর বাতাসের সংকেত। মাঠের বাতাস ও পণ্যের লেবেল যাচাই করুন।','Sample weather flags strong wind. Check field wind and the product label.')],
  unavailable:[L('আবহাওয়া যাচাই করা যায়নি','Weather check unavailable'),L('তথ্য না পাওয়া পর্যন্ত ওষুধের সিদ্ধান্ত নেবেন না। আবহাওয়ার তথ্য আবার দেখুন।','Do not make a treatment decision from missing weather. Refresh the forecast.')],
  monitor:[L('অকারণে স্প্রে নয়','No routine spray indicated'),L('আপনি কোনো লক্ষণ জানাননি। নিয়মিত ফসল দেখুন। আগের কৃষি পরামর্শ থাকলে তা অনুসরণ করুন।','No symptoms reported. Keep scouting; follow any existing professional crop-protection plan.')],
  symptoms:[L('ফসলের সমস্যা যাচাই করুন','Check crop symptoms'),L('লক্ষণ দেখে ফসলের ডাক্তার খুলুন। কৃষি কর্মকর্তা নিশ্চিত না করলে ওষুধ দেবেন না।','Open Crop Doctor for symptom guidance. Confirm treatment with an agricultural officer.')],
  inspect:[L('আগে ফসল পরীক্ষা করুন','Inspect your crop first'),L('শুধু আবহাওয়া দিয়ে ওষুধ দরকার কিনা বোঝা যায় না। নিচে ফসলের অবস্থা জানান।','Weather alone cannot determine treatment need. Report what you see.')]
 }
 const [title,detail]=messages[result.reason]
 return <section className="dashboard-card spray-check"><h2>🚦 {L('আজ স্প্রে দরকার? (ডেমো)','Do I need to spray? (Demo)')}</h2><p className="field-note">{L('আজ জমি দেখে কোন অবস্থা পেলেন?','What did you see in your field today?')}</p>
 <div className="spray-choices">{[['healthy','🌱 সুস্থ, কোনো লক্ষণ দেখিনি','🌱 No symptoms seen'],['symptoms','🍂 রোগ বা পোকা দেখছি','🍂 Disease signs or pests'],['unsure','❔ নিশ্চিত নই','❔ Not sure']].map(([v,b,e])=><button type="button" key={v} aria-pressed={condition===v} onClick={()=>setCondition(v)}>{L(b,e)}</button>)}</div>
 <label className="harvest-check"><input type="checkbox" checked={harvestSoon} onChange={e=>setHarvestSoon(e.target.checked)}/> {L('শিগগির ফসল তুলব','I plan to harvest soon')}</label>
 <div className={`decision-card ${result.level}`} role="status"><div className="traffic-light" aria-hidden="true">{['red','amber','green'].map(c=><span className={result.level===c?'on':''} key={c}/>)}</div><div className="decision-content"><h3>{title}</h3><p>{detail}</p></div></div>
 <p className="field-note">{L('কাল্পনিক আবহাওয়া দিয়ে শুধু ডেমো। বাস্তব স্প্রে বা রোগ নির্ণয়ের সিদ্ধান্ত নয়।','Demo using fictional weather only. Not for real treatment decisions or spray clearance.')}</p>
 {result.reason==='unavailable'&&<button type="button" className="outline-action" onClick={weather.refresh} disabled={weather.status==='loading'}>{L('আবহাওয়া আবার দেখুন','Refresh forecast')}</button>}
 <button type="button" className="outline-action" onClick={onMedicineOpen}>{L('🩺 ফসলের ডাক্তার খুলুন','🩺 Open Crop Doctor')}</button></section>
}
