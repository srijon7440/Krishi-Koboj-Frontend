// Local-only compatibility adapter. No HTTP transport or backend is configured.
// Retained filename and exports so future integration does not require reorganizing the project.
const farms = new Map()
export class ApiError extends Error{
 constructor(status,message){super(message);this.name='ApiError';this.status=status}
}

export async function apiRequest(path,{method='GET',body}={}){
 if(path==='/farms'&&method==='POST'){
  const fields=typeof body==='string'?JSON.parse(body):body
  if(!fields||typeof fields!=='object')throw new ApiError(400,'Invalid demo farm')
  const record={...fields,id:globalThis.crypto.randomUUID()}
  farms.set(record.id,record)
  return {...record}
 }
 if(path.startsWith('/farms/')&&method==='GET'){
  const record=farms.get(path.slice('/farms/'.length))
  if(!record)throw new ApiError(404,'Demo farm not found')
  return {...record}
 }
 throw new ApiError(404,'No local demo operation for this path')
}
export default apiRequest
