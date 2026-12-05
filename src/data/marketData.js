// Illustrative examples only; not live offers, price benchmarks or verified farms.
export const demoListings = [
  {id:'demo-1', crop:'Potato', district:'Rangpur', upazila:'Mithapukur', quantity:250, price:25, date:'', demo:true},
  {id:'demo-2', crop:'Tomato', district:'Rajshahi', upazila:'Paba', quantity:90, price:45, date:'', demo:true},
  {id:'demo-3', crop:'Brinjal', district:'Dhaka', upazila:'Savar', quantity:120, price:38, date:'', demo:true},
]
export const cropLabels = { Potato:['🥔','আলু'], Tomato:['🍅','টমেটো'], Brinjal:['🍆','বেগুন'] }
export function cropName(crop, language) { return language === 'bn' ? cropLabels[crop]?.[1] || crop : crop }
export function cropIcon(crop) { return cropLabels[crop]?.[0] || '🌱' }
