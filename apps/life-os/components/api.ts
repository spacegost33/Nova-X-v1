const API=(process.env.EXPO_PUBLIC_API_URL || '').trim().replace(/\/+$/,'');
export class ApiError extends Error {
  constructor(message:string,public status:number){super(message);this.name='ApiError'}
}
export async function apiRequest(path:string,method='GET',data?:unknown,token=''){
  if(!/^https?:\/\/[^/]+$/.test(API))throw new Error('API URL is missing or invalid. Set EXPO_PUBLIC_API_URL in Render and rebuild the frontend.');
  let res:Response;
  try{res=await fetch(API+path,{method,headers:{...(data!==undefined?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(data!==undefined?{body:JSON.stringify(data)}:{})});}
  catch{throw new Error('Cannot connect to NOVA-X API at '+API+'. Check API health, Render CORS settings and the frontend build configuration.');}
  const raw=await res.text();let out:any;
  try{out=JSON.parse(raw)}catch{throw new ApiError('API returned an unexpected response (HTTP '+res.status+'). Check the API URL and backend logs.',res.status)}
  if(!res.ok)throw new ApiError(Array.isArray(out?.message)?out.message.join(', '):out?.message||'Request failed (HTTP '+res.status+')',res.status);
  return out;
}
