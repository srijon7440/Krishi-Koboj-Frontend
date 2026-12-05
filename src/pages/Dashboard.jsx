import { useState } from 'react'
import { cropGrowthData } from '../data/crops'
import LanguageToggle from '../components/common/LanguageToggle'
import WeatherCard from '../components/farmer/WeatherCard'
import FarmActions from '../components/farmer/FarmActions'
import { districtNames, upazilaNames } from '../data/locationLabels'
import SprayAdvisor from '../components/farmer/SprayAdvisor'
function Dashboard({
 selectedCrop,
 plantingDate,
 selectedDistrict,
 selectedUpazila,
 location,
 coordinates,
 coordinateSource,
 gpsAccuracy,
 weather,
 landSize,
 landUnit,
 waterSource,
 manureType,
 seedType,
 language,
 setLanguage,
 onBack,
 onMedicineOpen,
 onHarvestOpen,
 onMarketOpen
}) {
 const [habits, setHabits] = useState({
   advice: false,
   mask: false,
   crate: false
 })
 const bn = language === 'bn'
 const L = (bangla, english) =>
   bn ? bangla : english
 /* =========================
    TRANSLATIONS
 ========================= */
 const cropNames = {
   Potato: 'আলু',
   Tomato: 'টমেটো',
   Brinjal: 'বেগুন'
 }
 const growthTranslations = {
   'Early Growth': {
     title: 'প্রাথমিক বৃদ্ধি',
     recommendation:
       'গাছের বৃদ্ধি শুরু হয়েছে কিনা দেখুন এবং মাটির আর্দ্রতা নিয়মিত পরীক্ষা করুন।'
   },
   'Vegetative Growth': {
     title: 'শাকীয় বৃদ্ধি',
     recommendation:
       'পাতা ও কাণ্ডের বৃদ্ধি লক্ষ্য করুন এবং জমিতে আগাছা আছে কিনা দেখুন।'
   },
   'Tuber Development': {
     title: 'কন্দ গঠন',
     recommendation:
       'গাছের বৃদ্ধি লক্ষ্য করুন এবং নিয়মিত ফসলের অবস্থা পরীক্ষা করুন।'
   },
   'Flowering and Fruiting': {
     title: 'ফুল ও ফল ধরা',
     recommendation:
       'ফুল ও ফলের বৃদ্ধি লক্ষ্য করুন এবং নিয়মিত গাছ পরীক্ষা করুন।'
   },
   'Late Growth': {
     title: 'শেষ পর্যায়ের বৃদ্ধি',
     recommendation:
       'ফসলের পরিপক্বতা লক্ষ্য করুন এবং উপযুক্ত সময়ে সংগ্রহের প্রস্তুতি নিন।'
   },
   'Harvesting Stage': {
     title: 'ফসল সংগ্রহের পর্যায়',
     recommendation:
       'ফলের পরিপক্বতা লক্ষ্য করুন এবং উপযুক্ত পরিপক্বতায় ফসল সংগ্রহ করুন।'
   }
 }
 /* =========================
    CROP AGE
 ========================= */
 const calculateCropAge = () => {
   if (!plantingDate) {
     return 0
   }
   const today = new Date()
   today.setHours(0, 0, 0, 0)
   const planted = new Date(
     plantingDate + 'T00:00:00'
   )
   const difference =
     today - planted
   return Math.max(
     0,
     Math.floor(
       difference /
       (1000 * 60 * 60 * 24)
     )
   )
 }
 const cropAge =
   calculateCropAge()
 /* =========================
    GROWTH STAGE
 ========================= */
 const stages =
   cropGrowthData[selectedCrop] || []
 const currentStage =
   stages.find(
     (stage) =>
       cropAge >= stage.startDay &&
       cropAge <= stage.endDay
   )
 let growthStage =
   currentStage?.stage ||
   L(
     'বৃদ্ধির তথ্য পাওয়া যায়নি',
     'Growth information unavailable'
   )
 let recommendation =
   currentStage?.recommendation ||
   L(
     'এই সময়ের জন্য কোনো নমুনা পরামর্শ নেই।',
     'No sample recommendation available.'
   )
 if (bn && currentStage) {
   const translated =
     growthTranslations[currentStage.stage]
   if (translated) {
     growthStage =
       translated.title
     recommendation =
       translated.recommendation
   }
 }
 /* =========================
    SCORE
 ========================= */
 let score = 40
 if (waterSource === 'tube') {
   score += 15
 }
 if (seedType === 'packet') {
   score += 15
 }
 if (manureType === 'aged') {
   score += 10
 }
 if (habits.advice) {
   score += 5
 }
 if (habits.mask) {
   score += 5
 }
 if (habits.crate) {
   score += 5
 }
 score = Math.max(
   0,
   Math.min(100, score)
 )
 const stars =
   Math.round(score / 20)
 /* =========================
    HABIT TOGGLE
 ========================= */
 const toggleHabit = (name) => {
   setHabits((previous) => ({
     ...previous,
     [name]: !previous[name]
   }))
 }
 return (
   <section className="dashboard-page">
     {/* HEADER */}
     <header className="dashboard-topbar">
       <button
         className="dashboard-back"
         onClick={onBack}
          aria-label={L('ফিরে যান','Go back')}
       >
         ←
       </button>
       <h1>
         🌿 Krishi Koboj
       </h1>
       <LanguageToggle language={language} setLanguage={setLanguage} />
     </header>
     {/* CROP STATUS */}
     <section className="dashboard-card crop-status-card">
       <div className="crop-heading">
         <span className="big-crop-icon">
           {selectedCrop === 'Potato'
             ? '🥔'
             : selectedCrop === 'Tomato'
               ? '🍅'
               : '🍆'}
         </span>
         <div>
           <h2>
             {bn
               ? cropNames[selectedCrop]
               : selectedCrop}
           </h2>
           <p>
             {bn
               ? (location?.upazilaBn || upazilaNames[selectedUpazila] || selectedUpazila)
               : selectedUpazila}
             {', '}
             {bn
               ? (location?.districtBn || districtNames[selectedDistrict] || selectedDistrict)
               : selectedDistrict}
           </p>
         </div>
       </div>
       <div className="growth-track" aria-label={L('আনুমানিক বৃদ্ধির পর্যায়','Estimated growth stages')}>
         {stages.map((stage,i)=><div key={stage.stage} className={`growth-step ${currentStage===stage?'active':cropAge>stage.endDay?'done':''}`}><span aria-hidden="true">{['🌱','🌿','🌼','🧺'][i]||'🌾'}</span><small>{bn?growthTranslations[stage.stage]?.title||stage.stage:stage.stage}</small></div>)}
       </div>
       <div className="growth-progress" aria-hidden="true"><div style={{width:`${Math.min(100,Math.max(0,(cropAge/(stages.at(-1)?.endDay||120))*100))}%`}} /></div>
       <p className="field-note">{L('আনুমানিক বৃদ্ধির সময়; প্রকৃত অবস্থা মাঠে যাচাই করুন।','Estimated timeline; confirm growth in the field.')}</p>
       <p className="growth-age">
         {L(
           'ফসলের বয়স',
           'Crop age'
         )}
         {': '}
         <strong>
           {cropAge}
         </strong>
         {' '}
         {L(
           'দিন',
           'days'
         )}
       </p>
     </section>
     <FarmActions language={language} onMedicineOpen={onMedicineOpen} onHarvestOpen={onHarvestOpen} onMarketOpen={onMarketOpen} />
     <WeatherCard weather={weather} coordinateSource={coordinateSource} gpsAccuracy={gpsAccuracy} locationLabel={selectedUpazila==='District-wide' ? (bn?location?.districtBn||selectedDistrict:selectedDistrict) : `${bn ? (location?.upazilaBn || selectedUpazila) : selectedUpazila}, ${bn ? (location?.districtBn || selectedDistrict) : selectedDistrict}`} language={language} />
     <SprayAdvisor weather={weather} language={language} onMedicineOpen={onMedicineOpen} />
     {/* GROWTH INFORMATION — illustrative only */}
     <section className="dashboard-card">
       <div className="section-heading">
         <h2>
           🌱 {L(
             'ফসলের বৃদ্ধি',
             'Crop growth'
           )}
         </h2>
       </div>
       <div className="information-box">
         <h3>
           {growthStage}
         </h3>
         <p>
           {recommendation}
         </p>
         <p className="field-note">{L('বৃদ্ধির সময়সীমা নমুনা মাত্র।', 'Growth timelines are illustrative only.')}</p>
       </div>
     </section>
     {/* CROP QUALITY */}
     <section className="dashboard-card">
       <div className="section-heading">
         <h2>
           🏆 {L(
             'কৃষি চর্চার নমুনা স্কোর',
             'Practice demo score'
           )}
         </h2>
       </div>
       <div className="quality">
         <div className="quality-circle">
           <strong>
             {score}
           </strong>
           <small>
             / 100
           </small>
         </div>
         <div className="quality-stars">
           {'⭐'.repeat(stars)}
           {'☆'.repeat(5 - stars)}
         </div>
       </div>
       <div className="quality-chips">
         <span>
           {waterSource === 'tube'
             ? '✅'
             : '❌'}
           💧
         </span>
         <span>
           {seedType === 'packet'
             ? '✅'
             : '❌'}
           🌾
         </span>
         <span>
           {manureType === 'aged'
             ? '✅'
             : '❌'}
           🌱
         </span>
       </div>
     </section>
     {/* FARMING TIP */}
     <section className="tip-card">
       <span>
         💡
       </span>
       <div>
         <strong>
           {L(
             'আজকের পরামর্শ',
             'Today’s tip'
           )}
         </strong>
         <p>
           {recommendation}
         </p>
         <p className="field-note">{L('বৃদ্ধির সময়সীমা নমুনা মাত্র।', 'Growth timelines are illustrative only.')}</p>
       </div>
     </section>
     {/* FARMER HABITS */}
     <section className="dashboard-card">
       <div className="section-heading">
         <h2>
           👨‍🌾 {L(
             'আপনার অভ্যাস',
             'Your farming habits'
           )}
         </h2>
       </div>
       <button
         className={
           habits.advice
             ? 'habit-button active'
             : 'habit-button'
         }
         onClick={() =>
           toggleHabit('advice')
         }
       >
         <span>
           {habits.advice
             ? '✅'
             : '📋'}
         </span>
         <strong>
           {L(
             'আজকের পরামর্শ মেনেছি',
             'I followed today’s advice'
           )}
         </strong>
       </button>
       <button
         className={
           habits.mask
             ? 'habit-button active'
             : 'habit-button'
         }
         onClick={() =>
           toggleHabit('mask')
         }
       >
         <span>
           {habits.mask
             ? '✅'
             : '😷'}
         </span>
         <strong>
           {L(
             'মাস্ক ও গ্লাভস পরেছি',
             'Mask and gloves on'
           )}
         </strong>
       </button>
       <button
         className={
           habits.crate
             ? 'habit-button active'
             : 'habit-button'
         }
         onClick={() =>
           toggleHabit('crate')
         }
       >
         <span>
           {habits.crate
             ? '✅'
             : '🧺'}
         </span>
         <strong>
           {L(
             'পরিষ্কার ক্রেটে ফসল রেখেছি',
             'Crops in clean crates'
           )}
         </strong>
       </button>
     </section>
   </section>
 )
 }
export default Dashboard
