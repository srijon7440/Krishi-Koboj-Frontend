import { cropName, cropIcon } from '../../data/marketData'
import { locationName } from '../../data/locationLabels'

export default function BuyerListingCard({ item, language }) {
  const L = (bn,en) => language === 'bn' ? bn : en
  const number = value => new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD', {maximumFractionDigits:2}).format(value)
  const district = language === 'bn' ? item.districtBn || locationName(item.district, language) : item.district
  const upazila = language === 'bn' ? item.upazilaBn || locationName(item.upazila, language) : item.upazila
  const date = item.date && !Number.isNaN(Date.parse(item.date)) ? new Intl.DateTimeFormat(language === 'bn' ? 'bn-BD' : 'en-BD', {dateStyle:'medium',timeZone:'Asia/Dhaka'}).format(new Date(item.date)) : L('নমুনা তথ্য','Demo / not specified')
  return <article className="buyer-listing">
    <div className="buyer-listing-top">
      <span className="buyer-crop-icon" aria-hidden="true">{cropIcon(item.crop)}</span>
      <div><span className="buyer-source">{item.source === 'local' ? L('এই ডিভাইসের তালিকা','On-device listing') : L('নমুনা তালিকা','Demo listing')}</span><h3>{cropName(item.crop,language)}</h3><p>{[upazila,district].filter(Boolean).join(', ')}</p></div>
    </div>
    <div className="buyer-seller"><span aria-hidden="true">👤</span><div><small>{L('কৃষক','Farmer')}</small><strong>{language === 'bn' ? item.farmer.nameBn : item.farmer.name}</strong></div></div>
    <dl className="buyer-offer-facts">
      <div><dt>{L('প্রতি কেজির দাম','Asking price / kg')}</dt><dd className="buyer-price">৳{number(item.price)}</dd></div>
      <div><dt>{L('বিক্রির পরিমাণ','Listed quantity')}</dt><dd>{number(item.quantity)} {L('কেজি','kg')}</dd></div>
      <div className="buyer-date"><dt>{L('সম্ভাব্য ফসল তোলার তারিখ','Expected harvest date')}</dt><dd>{date}</dd></div>
    </dl>
  </article>
}
