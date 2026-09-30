import {Installation} from '@/components/pages';
import {siteOrigin,jsonLd,pageMeta} from '@/lib/seo';
export const metadata=pageMeta("Ugradnja laminata, SPC i LVT podova — Beograd i Pančevo","Ugradnja laminata i vinilnih podova u Beogradu, Pančevu i okolini. Procena podloge, dogovor o količini, postavljanje i završni detalji.",'/ugradnja');
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'Service',name:'Ugradnja laminata i SPC/LVT vinilnih podova',serviceType:'Ugradnja podova',provider:{'@id':siteOrigin+'/#organization'},areaServed:[{'@type':'City',name:'Beograd'},{'@type':'City',name:'Pančevo'}],url:siteOrigin+'/ugradnja'})}}/><Installation/></>}
