// Symptom clues are not a diagnosis. The officer-confirmed problem determines the lookup.
export const diseases = [
  { id:'late-blight', crops:['Potato','Tomato'], type:'symptoms', icon:'🍂', name:['লেট ব্লাইট (নাবি ধসা)','Late blight'], clue:['পাতায় ভেজা মতো কালচে দাগ','Dark, water-soaked leaf patches'], action:['দ্রুত কৃষি কর্মকর্তাকে দেখান। জমির পানি নিষ্কাশন ঠিক রাখুন।','Seek prompt extension advice; maintain drainage.'] },
  { id:'early-blight', crops:['Tomato'], type:'symptoms', icon:'🎯', name:['আর্লি ব্লাইট (আগাম ধসা)','Early blight'], clue:['পাতায় গোল গোল বাদামি দাগ','Brown leaf spots with rings'], action:['আক্রান্ত পাতা পরীক্ষা করুন। রোগ নির্ণয় নিশ্চিত করুন।','Inspect affected leaves and confirm the diagnosis.'] },
  { id:'fruit-borer', crops:['Brinjal','Tomato'], type:'pest', icon:'🐛', name:['ডগা ও ফল ছিদ্রকারী পোকা / ফল ছিদ্রকারী পোকা','Shoot and fruit borer (brinjal) / fruit borer (tomato)'], clue:['ফলে ছিদ্র বা শুকিয়ে যাওয়া ডগা','Holes in fruit or wilted shoots'], action:['আক্রান্ত ফল সরিয়ে ফেলুন। কৃষি কর্মকর্তার পরামর্শে ফেরোমন ফাঁদ ব্যবহার করুন।','Remove affected fruit; discuss pheromone traps with an extension officer.'] },
]
export const textFor = (pair, language) => pair[language === 'bn' ? 0 : 1]
export function getProblems(crop, condition) { return diseases.filter(d => d.crops.includes(crop) && d.type === condition) }
