import {topics} from '@/lib/topics';
import {products} from '@/lib/content';import {siteOrigin} from '@/lib/seo';
export function GET(){const paths=['/','/proizvodi','/ugradnja','/o-nama','/galerija','/faq','/kontakt','/porucivanje',...topics.map(t=>'/'+t.slug),...products.map(p=>'/proizvodi/'+p.id)];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+siteOrigin+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}})}
