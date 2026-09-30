import type {Metadata} from 'next';
import {brand} from './content';
// SITE_URL takes precedence once the purchased domain is connected.
export const siteOrigin=(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')).replace(/\/$/, '');
export function pageMeta(title:string,description:string,path:string):Metadata{return {title,description,alternates:{canonical:siteOrigin+path},openGraph:{type:'website',locale:'sr_RS',siteName:brand.name,title,description,url:siteOrigin+path},twitter:{card:'summary',title,description}}}
export const organization={'@context':'https://schema.org','@type':'Organization','@id':siteOrigin+'/#organization',name:brand.name,alternateName:brand.googleName,url:siteOrigin,telephone:brand.phoneHref,email:brand.email,sameAs:[brand.instagramUrl,brand.googleProfile],areaServed:[{'@type':'City',name:'Beograd'},{'@type':'City',name:'Pančevo'}]};
export function jsonLd(data:unknown){return JSON.stringify(data).replace(/</g,'\\u003c')}
