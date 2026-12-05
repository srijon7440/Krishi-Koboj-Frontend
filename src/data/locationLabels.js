import {districts,DISTRICT_WIDE} from './districts.js'
export const districtNames = Object.fromEntries(districts.map(d=>[d.name,d.bn]))
 export const upazilaNames = {

   Savar: 'সাভার',

   Dhamrai: 'ধামরাই',

   Keraniganj: 'কেরানীগঞ্জ',

   Dohar: 'দোহার',

   Nawabganj: 'নবাবগঞ্জ',



   Hathazari: 'হাটহাজারী',

   Patiya: 'পটিয়া',

   Rangunia: 'রাঙ্গুনিয়া',

   Sitakunda: 'সীতাকুণ্ড',



   Paba: 'পবা',

   Godagari: 'গোদাগাড়ী',

   Tanore: 'তানোর',

   Bagha: 'বাঘা',



   Dumuria: 'ডুমুরিয়া',

   Batiaghata: 'বটিয়াঘাটা',

   Dighalia: 'দিঘলিয়া',

   Paikgachha: 'পাইকগাছা',



   Mithapukur: 'মিঠাপুকুর',

   Pirgachha: 'পীরগাছা',

   Gangachara: 'গঙ্গাচড়া',

   Kaunia: 'কাউনিয়া',



   Beanibazar: 'বিয়ানীবাজার',

   Golapganj: 'গোলাপগঞ্জ',

   Bishwanath: 'বিশ্বনাথ',

   Companiganj: 'কোম্পানীগঞ্জ'

 }

export function locationName(name, language) {
  if(name===DISTRICT_WIDE)return language==='bn'?'জেলা ভিত্তিক':'District-wide'
  return language === "bn" ? districtNames[name] || upazilaNames[name] || name : name
}
