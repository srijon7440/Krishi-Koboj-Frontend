import { pesticides } from '../data/pesticides.js'
// Replace this adapter with an authenticated backend request when a maintained catalogue exists.
export function findProducts(crop, problem) {
  return pesticides.filter(p => p.crop === crop && p.problem === problem)
}
