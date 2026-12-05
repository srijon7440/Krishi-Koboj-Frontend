export default function MedicineCard({product,selected,onSelect,language}) {
 const bn=language==='bn'
 return <div className={`medicine-option ${selected?'selected':''}`}><div><strong>{product.brand}</strong><small>{product.ingredient} · {product.registration}</small><small>{bn?'DAE তালিকার তথ্য — বর্তমান অনুমোদন যাচাই করুন':'DAE list reference — verify current registration'}</small><a href={product.source} target="_blank" rel="noreferrer">{bn?'মূল তালিকা':'Source list'} ↗</a></div><button type="button" className="outline-action" aria-pressed={selected} onClick={()=>onSelect(product.id)}>{selected?'✓':bn?'বাছুন':'Select'}</button></div>
}
