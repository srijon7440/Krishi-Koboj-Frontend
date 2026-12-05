// Local-only prototype persistence. Replace these methods with apiClient calls
// when the shared marketplace backend is implemented. No payments or real orders.
const STORAGE_KEY = 'krishikoboch.harvestListings.v1'

export function readListings() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  const records = JSON.parse(raw)
  if (!Array.isArray(records)) throw new Error('Invalid saved listings')
  return records
}

export function createListing(fields) {
  const listings = readListings()
  const listing = { ...fields, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify([listing, ...listings]))
  return listing
}

export function removeListing(id) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(readListings().filter(item => item.id !== id)))
}

// Promise-based UI boundary. Replace these three bodies with apiRequest calls
// when authenticated marketplace endpoints are implemented. No UI refactor needed.
export async function listHarvests(){return readListings()}
export async function saveHarvest(fields){return createListing(fields)}
export async function deleteHarvest(id){return removeListing(id)}
