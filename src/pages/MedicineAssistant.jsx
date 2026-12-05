import {useEffect,useState} from 'react'
import FarmPageHeader from '../components/farmer/FarmPageHeader'
import CropPhotoUpload from '../components/medicine/CropPhotoUpload'
import SymptomSelector from '../components/medicine/SymptomSelector'
import MedicineCard from '../components/medicine/MedicineCard'
import DosageCalculator from '../components/medicine/DosageCalculator'
import {getAdvisory,weatherCaution} from '../utils/advisoryEngine'
import {diseases,textFor} from '../data/cropDiseases'
import {DAE_DIRECTORY} from '../data/pesticides'
import {cropName,cropIcon} from '../data/marketData'
export default function MedicineAssistant({selectedCrop,selectedDistrict,selectedUpazila,location,weather,landSize,landUnit,language,setLanguage,onBack}) {
 const bn=language==='bn',L=(b,e)=>bn?b:e
 const [condition,setCondition]=useState(''),[problem,setProblem]=useState(''),[selected,setSelected]=useState('')
 const [now,setNow]=useState(()=>Date.now())
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),60000);return()=>clearInterval(timer)},[])
 const advisory=getAdvisory(selectedCrop,condition,problem), disease=diseases.find(d=>d.id===problem), product=advisory.products.find(p=>p.id===selected)
 const caution=weatherCaution(weather.status==='ready'?weather.data:null,now)
 const changeCondition=v=>{setCondition(v);setProblem('');setSelected('')}, changeProblem=v=>{setProblem(v);setSelected('')}
 return <main className="dashboard-page medicine-page crop-doctor"><FarmPageHeader title={L('ফসলের ডাক্তার','Crop doctor')} language={language} setLanguage={setLanguage} onBack={onBack}/>
 <section className="dashboard-card farm-banner"><span aria-hidden="true">{cropIcon(selectedCrop)}</span><div><h2>{cropName(selectedCrop,language)}</h2><p>{landSize} {landUnit} · {bn?location?.upazilaBn||selectedUpazila:selectedUpazila}</p><p>{L('লক্ষণ দেখুন, সঠিক পরামর্শ নিন।','Observe symptoms and get guidance.')}</p></div></section>
 <section className="dashboard-card"><h2>1. {L('ফসলের কী সমস্যা?','What is wrong with the crop?')}</h2><CropPhotoUpload language={language}/><SymptomSelector crop={selectedCrop} condition={condition} problem={problem} onCondition={changeCondition} onProblem={changeProblem} language={language}/></section>
 {condition==='healthy'&&<section className="dashboard-card"><p className="success-note">🌿 {L('অকারণে ওষুধ দেবেন না। নিয়মিত ফসল দেখুন।','No unnecessary pesticide. Continue monitoring.')}</p></section>}
 {condition&&condition!=='healthy'&&problem&&<section className="dashboard-card"><h2>2. {L('সম্ভাব্য সমস্যা ও করণীয়','Possible problem and next steps')}</h2>{advisory.status==='suspected'?<><p className="notice">{textFor(disease.name,language)} — {L('শুধু সম্ভাবনা, নিশ্চিত রোগ নির্ণয় নয়।','Possible match, not a diagnosis.')}</p><p>{textFor(disease.action,language)}</p><h3>{L('কৃষি কর্মকর্তার সাথে যাচাই করার পণ্য','Products to verify with an agricultural officer')}</h3><p className="field-note">{L('এগুলো বিকল্প পণ্য, একসাথে ব্যবহার করবেন না। তালিকা বর্তমান নিবন্ধনের নিশ্চয়তা নয়।','These are alternatives, not a mixture. The published list is not proof of current registration.')}</p>{advisory.products.map(p=><MedicineCard key={p.id} product={p} selected={p.id===selected} onSelect={setSelected} language={language}/>)}<a className="field-note" href={DAE_DIRECTORY} target="_blank" rel="noreferrer">{L('DAE নিবন্ধন তালিকা দেখুন','Check DAE registration directory')} ↗</a></>:<p className="notice">{L('নির্ভরযোগ্য মিল নেই। কৃষি কর্মকর্তাকে দেখান; নিজে ওষুধ বাছবেন না।','No reliable match. Ask an agricultural officer rather than guessing a product.')}</p>}</section>}
 {product&&<><section className="dashboard-card"><h2>🌦️ {L('নমুনা আবহাওয়া পরীক্ষা','Demo weather check')}</h2><p className="notice">{weather.status==='loading'?L('আবহাওয়া আসছে…','Loading weather…'):caution==='unknown'?L('সাম্প্রতিক তথ্য নেই।','Recent weather unavailable.'):caution==='caution'?L('বৃষ্টি, কুয়াশা বা বাতাসের ঝুঁকি আছে।','Rain, fog or wind caution.'):L('নমুনা আবহাওয়া পাওয়া গেছে। বাস্তব চিকিৎসার সিদ্ধান্তে ব্যবহার করবেন না।','Sample weather available. Not suitable for actual treatment decisions.')}</p>{weather.data&&<p>{weather.data.current.temperature}°C · {L('বাতাস','Wind')} {weather.data.current.wind} km/h · {L('আজ বৃষ্টির সম্ভাবনা','Rain chance today')} {weather.data.days[0].rain ?? '—'}%</p>}<button type="button" className="outline-action" onClick={weather.refresh}>{L('আবার দেখুন','Refresh')}</button></section><DosageCalculator key={product.id} product={product} landSize={landSize} landUnit={landUnit} weather={weather.status==='ready'?weather.data:null} now={now} language={language}/></>}
 <section className="dashboard-card"><p className="field-note">{L('নমুনা সেবা: সীমিত DAE রেফারেন্স তালিকা। AI, বর্তমান নিবন্ধন যাচাই ও কৃষিবিদ অনুমোদন এখনো যুক্ত নয়।','Prototype: limited DAE reference catalogue. AI, live registration verification and agronomist review are not connected.')}</p></section></main>
}
