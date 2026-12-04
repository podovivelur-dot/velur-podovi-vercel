import {z} from 'zod';
import {products, service} from './content';

export const orderSchema = z.object({
  requestId: z.string().uuid(),
  phone: z.string().trim().regex(/^[+0-9 ()-]{6,25}$/).refine(phone => phone.replace(/\D/g,'').length >= 6),
  product: z.string().refine(id => id === 'laminat' || products.some(product => product.id === id)),
  area: z.coerce.number().min(1).max(100000),
  installation: z.enum(['yes','no']),
  city: z.string().trim().min(2).max(240),
  note: z.string().trim().max(1500),
  website: z.string().max(0),
}).refine(order => order.installation === 'no' || order.area > service.minimumInstallationArea);

export type OrderRequest = z.output<typeof orderSchema>;

export function orderMessage(order: OrderRequest) {
  const name = products.find(product => product.id === order.product)?.name ?? 'Laminat po dogovoru';
  return {
    subject: 'Porudžbina: ' + name,
    text: [
      `Dezen: ${name}`,
      `Telefon: ${order.phone}`,
      `Kvadratura: ${order.area} m²`,
      `Ugradnja: ${order.installation === 'yes' ? 'Da' : 'Ne'}`,
      `Lokacija: ${order.city}`,
      `Napomena: ${order.note || 'Bez napomene'}`,
      `Broj zahteva: ${order.requestId}`,
    ].join('\n'),
  };
}
