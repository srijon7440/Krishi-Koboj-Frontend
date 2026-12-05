// Original schematic leaf/fruit clues, not diagnostic photographs.
export default function SymptomIllustration({problem}) {
 return <svg className="symptom-illustration" viewBox="0 0 70 70" aria-hidden="true">
   <rect width="70" height="70" rx="13" fill="#edf4e4"/>
   {problem==='fruit-borer'?<><path d="M37 16 Q19 13 14 31 Q5 51 28 57 Q49 66 57 43 Q65 24 44 17" fill="#9f83a8" stroke="#654674" strokeWidth="2"/><path d="M30 19 Q27 7 40 8 L43 17 51 20 41 24 36 19 27 25Z" fill="#537843"/><circle cx="43" cy="40" r="8" fill="#613f36"/><circle cx="43" cy="40" r="4" fill="#312a26"/></>:<><path d="M9 58 Q4 15 60 8 Q68 51 16 59Z" fill="#82ac63" stroke="#427243" strokeWidth="2"/><path d="M12 59 Q34 35 58 12 M31 39 L16 27 M42 28 L55 33" fill="none" stroke="#426d3d" strokeWidth="2"/>{problem==='late-blight'?<><path d="M36 13 Q49 7 57 18 L57 31 Q42 35 37 26Z" fill="#564b3b"/><path d="M15 32 Q25 26 30 37 Q34 47 18 53 Q9 43 15 32Z" fill="#62503b"/></>:<>{[[25,27,8],[42,44,10],[51,22,6]].map(([x,y,r])=><g key={x}><circle cx={x} cy={y} r={r} fill="#b88d50"/><circle cx={x} cy={y} r={r*.68} fill="none" stroke="#714b2d" strokeWidth="2"/><circle cx={x} cy={y} r={r*.27} fill="#714b2d"/></g>)}</>}</>}
 </svg>
}
