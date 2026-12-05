import { useEffect, useState, lazy, Suspense } from 'react'
import Home from './pages/Home'
import useFarmWeather from './hooks/useFarmWeather'
const FarmSetup = lazy(() => import('./pages/FarmSetup'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const MedicineAssistant = lazy(() => import('./pages/MedicineAssistant'))
const Harvest = lazy(() => import('./pages/Harvest'))
const Marketplace = lazy(() => import('./pages/Marketplace'))
const BuyerMarketplace = lazy(() => import('./pages/BuyerMarketplace'))
const farmScreens = ['dashboard', 'medicine', 'harvest', 'market']

export default function App() {
  const [currentScreen,setCurrentScreen] = useState('home')
  const [farmData,setFarmData] = useState(null)
  const [farmVersion,setFarmVersion] = useState(0)
  const [language,setLanguage] = useState(()=>{try{return localStorage.getItem('krishikoboch.language')==='en'?'en':'bn'}catch{return 'bn'}})
  const weather=useFarmWeather(farmData?.selectedDistrict,farmData?.selectedUpazila,farmData?.coordinates,Boolean(farmData && farmScreens.includes(currentScreen)))
  const shared = { language,setLanguage }
  const go = screen => setCurrentScreen(screen)
  useEffect(() => { document.documentElement.lang = language;try{localStorage.setItem('krishikoboch.language',language)}catch{/* optional */} }, [language])
  useEffect(() => { window.scrollTo(0,0) }, [currentScreen])
  function handleFarmSubmit(data) {
    setFarmData(data)
    setFarmVersion(v=>v+1)
    go('dashboard')
  }
  return <Suspense fallback={<main className="screen-loading" role="status">{language==='bn'?'পৃষ্ঠা আসছে…':'Loading page…'}</main>}>
    {currentScreen==='home' && <Home {...shared} onGetStarted={()=>go('setup')} onBuyerOpen={()=>go('buyers')}/>}
    {currentScreen==='buyers' && <BuyerMarketplace {...shared} onBack={()=>go('home')}/>}
    {currentScreen==='setup' && <FarmSetup initialFarm={farmData} {...shared} onBack={()=>go('home')} onContinue={handleFarmSubmit}/>}
    {/* Keep the dashboard mounted across child screens so its checklist stays intact. */}
    {farmData && farmScreens.includes(currentScreen) && <div hidden={currentScreen!=='dashboard'}>
      <Dashboard weather={weather} key={farmVersion} {...farmData} {...shared} onBack={()=>go('setup')} onMedicineOpen={()=>go('medicine')} onHarvestOpen={()=>go('harvest')} onMarketOpen={()=>go('market')}/>
    </div>}
    {currentScreen==='medicine' && <MedicineAssistant weather={weather} {...farmData} {...shared} onBack={()=>go('dashboard')}/>}
    {currentScreen==='harvest' && <Harvest {...farmData} {...shared} onBack={()=>go('dashboard')} onMarketOpen={()=>go('market')}/>}
    {currentScreen==='market' && <Marketplace {...shared} onBack={()=>go('dashboard')} onHarvestOpen={()=>go('harvest')}/>}
  </Suspense>
}
