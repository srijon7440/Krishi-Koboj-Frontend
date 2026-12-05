import {useState} from 'react'
// Decorative SVG animation, no network requests and no interaction obstruction.
export default function FlyingCrow({language}) {
 const [paused,setPaused]=useState(false),bn=language==='bn'
 return <div className={`crow-decoration ${paused?'crow-paused':''}`}>
   <div className="crow-sky" aria-hidden="true"><div className="crow-flight"><svg viewBox="0 0 104 64" className="crow-bird">
    <path className="crow-wing-far" fill="#3d4650" d="M51 33 C40 20 33 5 13 4 L22 20 34 30 48 40 Z"/>
    <path fill="#212b32" d="M24 36 L6 31 15 42 7 45 32 45 Q46 52 64 43 Q74 39 78 31 Q86 32 89 26 L103 28 91 20 Q85 15 77 20 Q72 22 68 29 Q52 30 39 33 Z"/>
    <path className="crow-wing-near" fill="#303b43" d="M53 35 Q37 24 24 10 Q12 1 4 4 L12 18 21 26 31 32 19 29 31 40 Q42 47 53 35Z"/>
    <circle cx="86" cy="24" r="1.3" fill="#d6ddd9"/>
   </svg></div></div>
   <button type="button" className="crow-toggle" onClick={()=>setPaused(v=>!v)} aria-pressed={paused} aria-label={paused?(bn?'পাখির অ্যানিমেশন চালু করুন':'Play bird animation'):(bn?'পাখির অ্যানিমেশন থামান':'Pause bird animation')}>{paused?'▶':'Ⅱ'}</button>
 </div>
}
