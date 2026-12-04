import {brand} from '@/lib/content';
import {z} from 'zod';
import {labels} from '@/lib/content';
const schema=z.object({requestId:z.string().uuid(),name:z.string().trim().min(2).max(120),phone:z.string().regex(/^[+0-9 ()\-]{6,25}$/),email:z.string().trim().email().max(180),city:z.string().trim().min(2).max(240),space:z.enum(['Stan','Kuća','Poslovni prostor','Drugo']),area:z.coerce.number().min(1).max(100000),message:z.string().max(4000),website:z.string().max(0)});
const json=(data:object,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 const origin=request.headers.get('origin');
 if(!origin||URL.parse(origin)?.host!==request.headers.get('host'))return json({error:'Zahtev nije dozvoljen.'},403);
 if(!process.env.RESEND_API_KEY || !process.env.ORDER_EMAIL_FROM)return json({fallback:true},503);
 if(Number(request.headers.get('content-length')||0)>4*1024*1024)return json({error:labels.uploadHint},413);
 try{
  // Bound the body before multipart parsing, including chunked requests.
  const reader=request.body?.getReader();if(!reader)return json({error:'Nedostaju podaci.'},400);
  const chunks:Uint8Array[]=[];let total=0;for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>4*1024*1024){await reader.cancel();return json({error:labels.uploadHint},413)}chunks.push(value)}
  const bytes=new Uint8Array(total);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.byteLength}
  const data=await new Response(bytes,{headers:{'Content-Type':request.headers.get('content-type')||''}}).formData();
  const valid=schema.safeParse(Object.fromEntries(data));if(!valid.success)return json({error:'Proverite obavezna polja, imejl, telefon i kvadraturu.'},400);
  const v=valid.data;
  const files=data.getAll('photos').filter((x):x is File=>typeof x!=='string'&&x.size>0);
  if(files.length>3||files.reduce((size,file)=>size+file.size,0)>3*1024*1024||files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)))return json({error:labels.uploadHint},400);
  const prepared:{file:File;bytes:ArrayBuffer}[]=[];
  for(const file of files){const buffer=await file.arrayBuffer();const b=new Uint8Array(buffer);const jpeg=b[0]===255&&b[1]===216&&b[2]===255;const png=b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71;const webp=String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP';if(!((file.type==='image/jpeg'&&jpeg)||(file.type==='image/png'&&png)||(file.type==='image/webp'&&webp)))return json({error:'Fotografija nije u podržanom formatu.'},400);prepared.push({file,bytes:buffer})}
  const response = await fetch('https://api.resend.com/emails', {
    method:'POST',
    headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type':'application/json','Idempotency-Key':`velur-inquiry/${v.requestId}`},
    body:JSON.stringify({
      from:process.env.ORDER_EMAIL_FROM,to:[brand.email],reply_to:v.email,
      subject:'Upit za podove — '+v.city,
      text:[v.name,v.phone,v.email,v.city,v.space,`Površina: ${v.area} m²`,v.message].join('\n'),
      attachments:prepared.map(({file,bytes})=>({
        filename:file.name.replace(/[^\p{L}\p{N}._-]/gu,'_').slice(0,120),
        content:Buffer.from(bytes).toString('base64'),
      })),
    }),
    signal:AbortSignal.timeout(12500),
  });
  if(!response.ok)return json({fallback:true},503);
  return json({id:v.requestId},201);
 }catch{return json({fallback:true},503)}
}
