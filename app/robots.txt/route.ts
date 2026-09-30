import {siteOrigin} from '@/lib/seo';
export function GET(){const agents=['*','Googlebot','Bingbot','OAI-SearchBot','Claude-SearchBot','Claude-User','ChatGPT-User'];return new Response(agents.map(a=>'User-agent: '+a+'\nAllow: /\nDisallow: /api/\n').join('\n')+'\nSitemap: '+siteOrigin+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}})}
