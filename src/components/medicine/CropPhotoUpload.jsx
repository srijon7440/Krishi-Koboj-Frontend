import {useEffect,useState} from 'react'
export default function CropPhotoUpload({language}) {
 const bn=language==='bn', [file,setFile]=useState(null), [url,setUrl]=useState(''), [error,setError]=useState(false)
 useEffect(()=>{ if(!file){setUrl('');return} const next=URL.createObjectURL(file);setUrl(next);return()=>URL.revokeObjectURL(next)},[file])
 return <div className="photo-box"><label className="photo-action">📷 {bn?'ফসলের ছবি তুলুন বা যোগ করুন':'Take or add crop photo'}<input type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0];const valid=!!f&&f.type.startsWith('image/')&&f.size<=10*1024*1024;setError(!!f&&!valid);setFile(valid?f:null)}}/></label>{error&&<p role="alert">{bn?'১০ MB-এর কম ছবি দিন।':'Choose an image up to 10 MB.'}</p>}{url&&<><img className="crop-photo" src={url} alt={bn?'আপনার ফসলের ছবি':'Your crop photo'}/><button type="button" className="outline-action" onClick={()=>setFile(null)}>{bn?'ছবি সরান':'Remove photo'}</button></>}<p className="field-note">{bn?'ছবি শুধু এই ডিভাইসে দেখা যায়। এখনো AI রোগ নির্ণয় যুক্ত হয়নি।':'Local preview only. AI photo diagnosis is not connected.'}</p></div>
}
