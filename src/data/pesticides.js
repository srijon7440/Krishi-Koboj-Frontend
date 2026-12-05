// Small reference catalogue transcribed from the DAE published list, NOT live registration verification.
// PHI, application limits, stage restrictions and current registration must be checked on the exact product label.
export const DAE_DIRECTORY = 'https://prism.dae.gov.bd/pesticide-list'
const PDF = 'https://dae.gov.bd/sites/default/files/files/dae.portal.gov.bd/page/8a812db0_3544_4105_b066_df78074d3efb/Registered%20Agricultural%20PesticidesList%20%286%29.pdf'
const entries = [
  ['Champion 77 WP','AP-354','Copper hydroxide',16, [['Potato','late-blight',2,'g','perLitre'],['Tomato','late-blight',2,'g','perLitre']]],
  ['Win 77 WP','AP-1119','Copper hydroxide',17, [['Potato','late-blight',2,'g','perLitre'],['Tomato','late-blight',2,'g','perLitre'],['Tomato','early-blight',2,'g','perLitre']]],
  ['Parasol 77 WP','AP-1360','Copper hydroxide',17,[['Potato','late-blight',2,'g','perLitre']]],
  ['Polyram DF','AP-206','Metiram complex',37,[['Potato','late-blight',2000,'g','perArea'],['Tomato','late-blight',2000,'g','perArea'],['Tomato','early-blight',2000,'g','perArea']]],
  ['Topgun 50 DF','AP-974','Copper oxychloride (50%)',17,[['Tomato','early-blight',2,'g','perLitre'],['Tomato','late-blight',2,'g','perLitre']]],
  ['Proclaim 5 SG','AP-868','Emamectin benzoate',93,[['Brinjal','fruit-borer',1,'g','perLitre'],['Tomato','fruit-borer',1,'g','perLitre']]],
  ['Maczoate 5 SG','AP-2049','Emamectin benzoate',94,[['Brinjal','fruit-borer',1,'g','perLitre']]],
  ['Autoben 5 SG','AP-2050','Emamectin benzoate',94,[['Brinjal','fruit-borer',1,'g','perLitre']]],
  ['Arostar 5 SG','AP-1492','Emamectin benzoate',93,[['Tomato','fruit-borer',1,'g','perLitre']]],
]
export const pesticides = entries.flatMap(([brand,registration,ingredient,page,uses]) => uses.map(([crop,problem,rate,unit,basis])=>({id:`${registration}:${crop}:${problem}`,brand,registration,ingredient,crop,problem,rate,unit,basis,source:`${PDF}#page=${page}`,status:'reference-only'})))
