export default function FarmActions({ language, onMedicineOpen, onHarvestOpen, onMarketOpen }) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const actions = [
    ['medicine','🧪',L('ফসলের ডাক্তার','Crop doctor'),L('রোগ, ওষুধ ও পরিমাণ','Find possible treatments and calculate amounts'),onMedicineOpen],
    ['harvest','🧺',L('ফসল তোলা ও বিক্রি','Harvest & sell'),L('ফসলের তথ্য দিন','Prepare a harvest listing'),onHarvestOpen],
    ['market','🛒',L('ফসলের বাজার','Marketplace'),L('বিক্রির তালিকা দেখুন','Browse crop listings'),onMarketOpen],
  ]
  return <nav className="farm-actions" aria-label={L('কৃষকের কাজ','Farm actions')}>
    {actions.map(([kind,icon,title,sub,action]) => <button type="button" key={kind} className={`farm-action farm-action-${kind}`} onClick={action}>
      <span className="farm-action-icon" aria-hidden="true">{icon}</span><span className="farm-action-text"><strong>{title}</strong><small>{sub}</small></span><span className="farm-action-arrow" aria-hidden="true">›</span>
    </button>)}
  </nav>
}
