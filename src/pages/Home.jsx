import FlyingCrow from '../components/common/FlyingCrow'
import Button from '../components/common/Button'
import LanguageToggle from '../components/common/LanguageToggle'
import logo from '../assets/krishi-logo.webp'

export default function Home({language,setLanguage,onGetStarted,onBuyerOpen}) {
 const L=(bn,en)=>language==='bn'?bn:en
 const features=[['🌾','ফসলের যত্ন','Crop care','বৃদ্ধি ও সমস্যার তথ্য','Growth and crop health'],['🌦️','নমুনা আবহাওয়া','Demo weather','এলাকার নমুনা পূর্বাভাস','Sample forecasts for your farm'],['🩺','ফসলের ডাক্তার','Crop doctor','লক্ষণ দেখে করণীয়','Symptom-based guidance'],['🧺','ফসল বিক্রি','Harvest & sell','নিজের বিক্রির তালিকা','Manage your harvest listings']]
 return <main className="home-page professional-home">
   <header className="home-nav"><div className="home-brand"><span className="brand-dot" aria-hidden="true">🌱</span><span>{L('কৃষি কবচ','Krishi Koboj')}</span></div><LanguageToggle language={language} setLanguage={setLanguage}/></header>
   <section className="home-hero">
     <FlyingCrow language={language}/>
     <img className="hero-logo" src={logo} alt="Krishi Koboj – scarecrow, crow and crop fields" width="800" height="591"/>
     <div className="hero-copy"><p className="home-badge">{L('কৃষকের দৈনন্দিন সহায়ক','YOUR DAILY FARM COMPANION')}</p><h1>{L('সঠিক যত্নে ভালো ফসল','Grow with confidence.')}</h1><p className="home-description">{L('ফসলের যত্ন, এলাকার আবহাওয়া ও বিক্রির প্রস্তুতি — সব এক জায়গায়।','Crop care, local weather and harvest planning — all in one place.')}</p><Button className="primary-button" onClick={onGetStarted}>{L('🌱 আমার খামার শুরু করুন','🌱 Set up my farm')} <span aria-hidden="true">→</span></Button><Button className="home-buyer-button" onClick={onBuyerOpen}>{L('🛒 ক্রেতাদের জন্য','🛒 For buyers')} <span aria-hidden="true">→</span></Button><p className="hero-note">{L('বাংলা ও ইংরেজি · মোবাইলে সহজ ব্যবহার','Bangla & English · Designed for mobile')}</p></div>
   </section>
   <section className="home-feature-section"><h2>{L('আপনার খামারের জন্য','For your farm')}</h2><div className="home-features">{features.map(([icon,b,e,bd,ed])=><article className="feature-card" key={e}><span aria-hidden="true">{icon}</span><div><h3>{L(b,e)}</h3><p>{L(bd,ed)}</p></div></article>)}</div></section>
   <footer className="home-footer"><strong>{L('কৃষি কবচ','Krishi Koboj')}</strong><p>{L('পরীক্ষামূলক সেবা · কৃষি কর্মকর্তার পরামর্শের বিকল্প নয়।','Pilot service · Not a substitute for agricultural professional advice.')}</p></footer>
 </main>
}
