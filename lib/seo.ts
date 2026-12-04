import type {Metadata} from 'next';
import {brand} from './content';

export const primaryOrigin = 'https://www.velurpodovi.rs';
export const siteOrigin = primaryOrigin;

export function pageMeta(title:string, description:string, path:string, photo?:string): Metadata {
  const images = photo ? [siteOrigin + photo] : undefined;
  return {
    title,description,
    alternates:{canonical:siteOrigin+path},
    openGraph:{type:'website',locale:'sr_RS',siteName:brand.name,title,description,url:siteOrigin+path,images},
    twitter:{card:images ? 'summary_large_image' : 'summary',title,description,images},
  };
}

export const organization = {
  '@context':'https://schema.org','@type':'Organization','@id':siteOrigin+'/#organization',
  name:brand.name,alternateName:brand.googleName,url:siteOrigin,
  logo:siteOrigin+'/apple-touch-icon.png',telephone:brand.phoneHref,email:brand.email,
  sameAs:[brand.instagramUrl,brand.googleProfile],
  areaServed:{'@type':'Country',name:'Srbija'},
};

export function jsonLd(data:unknown) {
  return JSON.stringify(data).replace(/</g,'\\u003c');
}
