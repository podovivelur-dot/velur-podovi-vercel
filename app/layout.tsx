import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Inter, Caveat } from 'next/font/google';
import { Header, Footer } from '@/components/site';
import './globals.css';
import {organization,jsonLd,siteOrigin} from '@/lib/seo';
const display=Barlow_Condensed({subsets:['latin','latin-ext'],weight:['600','700','800'],variable:'--font-display'});
const body=Inter({subsets:['latin','latin-ext'],variable:'--font-body'});
const script=Caveat({subsets:['latin','latin-ext'],variable:'--font-script'});
export const viewport: Viewport = {width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#f7f2ea'};
export const metadata:Metadata={metadataBase:new URL(siteOrigin),title:{default:'Laminat, SPC i LVT podovi | Velur Podovi',template:'%s | Velur Podovi'},description:'Laminat, parket, SPC i LVT podovi. Dostava širom Srbije i ugradnja preko 15 m² u Beogradu i Pančevu. Pozovite 061 204 4677.',robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},icons:{icon:[{url:'/favicon-96.png',sizes:'96x96',type:'image/png'}],apple:[{url:'/apple-touch-icon.png',sizes:'180x180'}]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="sr-Latn"><body className={`${display.variable} ${body.variable} ${script.variable}`}><a href="#main" className="skip-link">Preskoči na sadržaj</a><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(organization)}}/><Header/><div className="site-scroll"><main id="main">{children}</main><Footer/></div></body></html>}
