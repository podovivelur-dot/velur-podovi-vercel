import {brand} from '@/lib/content';
import {orderMessage, orderSchema} from '@/lib/order-request';

const json = (data: object, status = 200) =>
  Response.json(data, {status, headers:{'Cache-Control':'no-store'}});

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || URL.parse(origin)?.host !== request.headers.get('host')) {
    return json({error:'Zahtev nije dozvoljen.'},403);
  }
  if (!process.env.RESEND_API_KEY || !process.env.ORDER_EMAIL_FROM) {
    return json({fallback:true},503);
  }

  try {
    const reader = request.body?.getReader();
    if (!reader) return json({error:'Nedostaju podaci.'},400);
    const decoder = new TextDecoder();
    let body = '';
    let size = 0;
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 10000) {
        await reader.cancel();
        return json({error:'Poruka je predugačka.'},413);
      }
      body += decoder.decode(value,{stream:true});
    }
    const order = orderSchema.safeParse(JSON.parse(body + decoder.decode()));
    if (!order.success) return json({error:'Proverite telefon, kvadraturu, lokaciju i izbor dezena.'},400);

    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{
        Authorization:`Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type':'application/json',
        'Idempotency-Key':`velur-order/${order.data.requestId}`,
      },
      body:JSON.stringify({from:process.env.ORDER_EMAIL_FROM,to:[brand.email],...orderMessage(order.data)}),
      signal:AbortSignal.timeout(10000),
    });
    if (!response.ok) return json({fallback:true},503);
    return json({sent:true});
  } catch {
    return json({fallback:true},503);
  }
}
