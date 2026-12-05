import LanguageToggle from '../common/LanguageToggle'
export default function FarmPageHeader({ title, language, setLanguage, onBack }) {
  return <header className="dashboard-topbar"><button type="button" className="dashboard-back" onClick={onBack} aria-label={language === 'bn' ? 'ফিরে যান' : 'Go back'}>←</button><h1>{title}</h1><LanguageToggle language={language} setLanguage={setLanguage}/></header>
}
