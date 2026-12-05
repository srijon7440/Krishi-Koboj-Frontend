import { buyerDemoListings } from '../data/buyerData.js'
import { listHarvests } from './marketService.js'

// Future backend boundary: return public harvest offers with a public farmer profile.
// No requests are made in this competition edition.
export async function listBuyerOffers() {
  let local = []
  let localUnavailable = false
  try {
    local = await listHarvests()
  } catch {
    localUnavailable = true
  }
  const ownOffers = local.filter(item => item && item.id && item.crop && item.district &&
    Number.isFinite(item.quantity) && item.quantity > 0 && Number.isFinite(item.price) && item.price > 0)
    .map(item => ({ ...item, source:'local', farmer:{ id:'local-farmer', name:'Local farmer (this device)', nameBn:'স্থানীয় কৃষক (এই ডিভাইস)' } }))
  return { items:[...ownOffers, ...buyerDemoListings], localUnavailable }
}
