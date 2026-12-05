const shotokPerUnit = { Shotok:1, Bigha:33, Acre:100 }
export function areaHectares(size, unit) {
  const n=Number(size)
  return Number.isFinite(n) && n>0 && shotokPerUnit[unit] ? n*shotokPerUnit[unit]/247.105 : null
}
// Use calibrated spray volume for the actual treated area, never infer volume from crop age or severity.
export function calculateDose({product,waterLitres,tankLitres,areaSize,areaUnit,safety}) {
  if (safety!=='ready'||!product||!Number.isFinite(product.rate)||product.rate<=0) return null
  const water=Number(waterLitres), tank=Number(tankLitres), hectares=areaHectares(areaSize,areaUnit)
  if (!hectares || !(water>0) || !(tank>0) || !Number.isFinite(water) || !Number.isFinite(tank)) return null
  if (!['perLitre','perArea'].includes(product.basis)) return null
  const total=product.rate*(product.basis==='perLitre'?water:hectares)
  const perLitre=total/water, fullTank=Math.min(tank,water)*perLitre
  const fills=Math.ceil(water/tank), lastLitres=water-(fills-1)*tank
  if (![total,fullTank,fills,lastLitres].every(Number.isFinite)||fills<1) return null
  return {total,fullTank,fills,lastLitres,lastAmount:lastLitres*perLitre,unit:product.unit,hectares,firstLitres:Math.min(tank,water)}
}
