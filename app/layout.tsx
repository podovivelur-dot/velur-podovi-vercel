import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, Caveat } from 'next/font/google';
import { Header, Footer } from '@/components/site';
import './globals.css';
import {organization,jsonLd,siteOrigin} from '@/lib/seo';
const display=Barlow_Condensed({subsets:['latin','latin-ext'],weight:['600','700','800'],variable:'--font-display'});
const body=Inter({subsets:['latin','latin-ext'],variable:'--font-body'});
const script=Caveat({subsets:['latin','latin-ext'],variable:'--font-script'});
export const metadata:Metadata={metadataBase:new URL(siteOrigin),title:{default:'Laminat, SPC i LVT podovi | Velur Podovi',template:'%s | Velur Podovi'},description:'Prodaja i ugradnja laminata, SPC i LVT podova u Beogradu i Pančevu. 32 dezena, riblja kost, daske i pločice. Pozovite 061 204 4677.',robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},icons:{icon:[{url:'/favicon-96.png',type:'image/png',sizes:'96x96'},{url:'/favicon.svg',type:'image/svg+xml',sizes:'any'}],apple:[{url:'/apple-touch-icon.png',sizes:'180x180',type:'image/png'}]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="sr-Latn"><body className={`${display.variable} ${body.variable} ${script.variable}`}><a href="#main" className="skip-link">Preskoči na sadržaj</a><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(organization)}}/><Header/><main id="main">{children}</main><Footer/></body></html>}
