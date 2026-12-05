// Approximate district reference points from nuhil/bangladesh-geocode (districts/districts.json).
// These are not farm locations or administrative boundaries. Rounded to 3 decimal places.
export const DISTRICT_SOURCE = 'https://github.com/nuhil/bangladesh-geocode/blob/master/districts/districts.json'
export const DISTRICT_WIDE = 'District-wide'
const entries = [
['Cumilla','কুমিল্লা',23.468,91.179],['Feni','ফেনী',23.023,91.384],['Brahmanbaria','ব্রাহ্মণবাড়িয়া',23.957,91.112],['Rangamati','রাঙ্গামাটি',22.656,92.175],['Noakhali','নোয়াখালী',22.870,91.099],['Chandpur','চাঁদপুর',23.233,90.671],['Lakshmipur','লক্ষ্মীপুর',22.942,90.841],['Chattogram','চট্টগ্রাম',22.335,91.834],["Cox's Bazar",'কক্সবাজার',21.443,91.974],['Khagrachhari','খাগড়াছড়ি',23.119,91.985],['Bandarban','বান্দরবান',22.195,92.218],
['Sirajganj','সিরাজগঞ্জ',24.453,89.701],['Pabna','পাবনা',23.999,89.234],['Bogura','বগুড়া',24.847,89.378],['Rajshahi','রাজশাহী',24.372,88.563],['Natore','নাটোর',24.421,89.000],['Joypurhat','জয়পুরহাট',25.096,89.040],['Chapainawabganj','চাঁপাইনবাবগঞ্জ',24.597,88.278],['Naogaon','নওগাঁ',24.833,88.925],
['Jashore','যশোর',23.166,89.208],['Satkhira','সাতক্ষীরা',22.718,89.069],['Meherpur','মেহেরপুর',23.762,88.632],['Narail','নড়াইল',23.173,89.513],['Chuadanga','চুয়াডাঙ্গা',23.640,88.842],['Kushtia','কুষ্টিয়া',23.901,89.120],['Magura','মাগুরা',23.487,89.420],['Khulna','খুলনা',22.816,89.569],['Bagerhat','বাগেরহাট',22.652,89.786],['Jhenaidah','ঝিনাইদহ',23.545,89.154],
['Jhalokati','ঝালকাঠি',22.642,90.200],['Patuakhali','পটুয়াখালী',22.360,90.330],['Pirojpur','পিরোজপুর',22.578,89.998],['Barishal','বরিশাল',22.700,90.373],['Bhola','ভোলা',22.686,90.648],['Barguna','বরগুনা',22.159,90.126],
['Sylhet','সিলেট',24.890,91.870],['Moulvibazar','মৌলভীবাজার',24.483,91.777],['Habiganj','হবিগঞ্জ',24.375,91.416],['Sunamganj','সুনামগঞ্জ',25.066,91.395],
['Narsingdi','নরসিংদী',23.932,90.715],['Gazipur','গাজীপুর',24.002,90.426],['Shariatpur','শরীয়তপুর',23.206,90.348],['Narayanganj','নারায়ণগঞ্জ',23.634,90.496],['Tangail','টাঙ্গাইল',24.264,89.918],['Kishoreganj','কিশোরগঞ্জ',24.445,90.777],['Manikganj','মানিকগঞ্জ',23.860,90.002],['Dhaka','ঢাকা',23.712,90.411],['Munshiganj','মুন্সিগঞ্জ',23.544,90.535],['Rajbari','রাজবাড়ী',23.757,89.644],['Madaripur','মাদারীপুর',23.164,90.190],['Gopalganj','গোপালগঞ্জ',23.005,89.827],['Faridpur','ফরিদপুর',23.607,89.843],
['Panchagarh','পঞ্চগড়',26.341,88.554],['Dinajpur','দিনাজপুর',25.622,88.635],['Lalmonirhat','লালমনিরহাট',25.917,89.453],['Nilphamari','নীলফামারী',25.932,88.856],['Gaibandha','গাইবান্ধা',25.329,89.528],['Thakurgaon','ঠাকুরগাঁও',26.034,88.462],['Rangpur','রংপুর',25.756,89.244],['Kurigram','কুড়িগ্রাম',25.805,89.636],
['Sherpur','শেরপুর',25.020,90.015],['Mymensingh','ময়মনসিংহ',24.747,90.407],['Jamalpur','জামালপুর',24.938,89.938],['Netrakona','নেত্রকোণা',24.871,90.728]
]
export const districts = entries.map(([name,bn,lat,lon])=>({name,bn,coords:[lat,lon]}))
export const districtByName = Object.fromEntries(districts.map(d=>[d.name,d]))
const key = value => String(value).toLowerCase().replace(/[^a-z]/g,'')
const aliases = {chittagong:'Chattogram',chattagram:'Chattogram',comilla:'Cumilla',barisal:'Barishal',bogra:'Bogura',jessore:'Jashore',chapainababganj:'Chapainawabganj',nawabganj:'Chapainawabganj',chapainawabganj:'Chapainawabganj',netrokona:'Netrakona',jhalakathi:'Jhalokati',maulvibazar:'Moulvibazar',moulavibazar:'Moulvibazar',khagrachari:'Khagrachhari',laxmipur:'Lakshmipur'}
export function canonicalDistrict(name){return districts.find(d=>key(d.name)===key(name))?.name || aliases[key(name)] || name}
