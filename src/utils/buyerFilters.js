import { cropName } from '../data/marketData.js'
import { locationName } from '../data/locationLabels.js'

export function filterBuyerOffers(items, { search='', crop='all', district='all', sort='default' } = {}) {
  const query = search.trim().toLocaleLowerCase()
  const results = items.filter(item => {
    const terms = [item.crop, cropName(item.crop,'bn'), item.district, locationName(item.district,'bn'),
      item.upazila, locationName(item.upazila,'bn'), item.districtBn, item.upazilaBn, item.farmer.name, item.farmer.nameBn]
    return (crop === 'all' || item.crop === crop) && (district === 'all' || item.district === district) &&
      (!query || terms.some(term => String(term || '').toLocaleLowerCase().includes(query)))
  })
  if (sort === 'price-low') results.sort((a,b) => a.price-b.price)
  if (sort === 'quantity-high') results.sort((a,b) => b.quantity-a.quantity)
  return results
}
