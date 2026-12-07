'use client';
import Link from './navigation';
import {TopicLinks} from './topic-links';
import {ContactActions} from './contact-actions';
import {Installations,CraftRibbon} from './installations';
import {HomeStairTreads} from './stair-tread-photos';
import {InteriorInspiration} from './interior-inspiration';
import {DesignSample} from './design-sample';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {ArrowUpRight,ArrowLeft,ArrowRight,Menu,X,Droplets,ShieldCheck,Volume2,Clock,Sun} from 'lucide-react';
import {brand,copy,nav,photos,benefits,solutions,products,productKinds,service,steps,testimonials,labels} from '@/lib/content';
export function Logo({light=false}:{light?:boolean}){return <Link href="/" className={`logo ${light?'light':''}`} aria-label={labels.logo}><strong>VELUR</strong><span>PODOVI</span></Link>}
export function Button({href,children,outline=false}:{href:string;children:React.ReactNode;outline?:boolean}){return <Link className={`button ${outline?'outline':''}`} href={href}>{children}<ArrowUpRight size={18}/></Link>}
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [inSection, setInSection] = useState(false);
  useEffect(() => {
    setOpen(false);
    const updateSection = () => setInSection(path === '/' && !!window.location.hash && window.location.hash !== '#main');
    updateSection();
    window.addEventListener('hashchange', updateSection);
    return () => window.removeEventListener('hashchange', updateSection);
  }, [path]);
  const backHref = path.startsWith('/spc-gazista/') ? '/spc-gazista'
    : path.startsWith('/proizvodi/') || path === '/porucivanje' ? '/proizvodi' : '/';
  return <header className="header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      document.getElementById('main-menu-toggle')?.focus();
    }
  }}><div className="nav-wrap">
    <Logo/>
    <nav id="main-navigation" aria-label={labels.navigation} className={open ? 'nav open' : 'nav'}>
      {nav.map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}
        aria-current={path === href ? 'page' : undefined}>{name}</Link>)}
    </nav>
    <Link href={`tel:${brand.phoneHref}`} className="nav-phone">Pozovite <span>{brand.phone}</span></Link>
    <button id="main-menu-toggle" type="button" className="menu-toggle" onClick={() => setOpen(!open)}
      aria-label={open ? labels.closeMenu : labels.menu} aria-controls="main-navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
  </div>{(path !== '/' || inSection) && <div className="site-back-bar">
    <div className="container">
      <Link className="site-back" href={backHref}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || inSection || !document.referrer) return;
          if (new URL(document.referrer).origin !== window.location.origin || window.history.length < 2) return;
          event.preventDefault();
          window.history.back();
        }}><ArrowLeft size={17} aria-hidden="true"/> Nazad</Link>
    </div>
  </div>}</header>;
}
export function SalesOffer() {
  return <section className="container sales-offer">
    <div><h2>Popust za veće kvadrature uz ugradnju</h2>
      <p>Pošaljite kvadraturu, lokaciju i fotografiju prostorija. Pripremićemo ponudu sa cenom poda, ugradnje i isporuke.</p>
      <small>Ugradnja preko 15 m². Beograd i Pančevo, a veći projekti u drugim gradovima po dogovoru.</small>
    </div>
    <div className="sales-offer-actions"><Button href="/kontakt">Zatražite ponudu</Button>
      <Link className="text-link" href={`tel:${brand.phoneHref}`}>{brand.phone}</Link></div>
  </section>;
}
export function Photo({src,alt,priority=false,className=''}:{src:string;alt:string;priority?:boolean;className?:string}){const responsive=src.startsWith('/ugradnje/')&&src.endsWith('.webp');return <div className={`photo ${className}`}><img src={src} srcSet={responsive?`${src.replace('.webp','-480.webp')} 480w, ${src} 941w`:undefined} sizes={priority?'100vw':'(max-width: 768px) 100vw, 55vw'} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/></div>}
export function SectionHeading({eyebrow,title,body}:{eyebrow:string;title:string;body?:string}){return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{body&&<p className="body-copy">{body}</p>}</div>}
export function Reveal({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`reveal ${className}`}>{children}</div>}
export function RevealObserver(){useEffect(()=>{const els=document.querySelectorAll('.reveal');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});els.forEach(el=>{el.classList.add('will-reveal');observer.observe(el)});return()=>observer.disconnect()},[]);return null}
export function Process(){return <section className="section process"><div className="container"><SectionHeading eyebrow={copy.processEyebrow} title={copy.processTitle}/><div className="process-grid">{steps.map((s,i)=><div className="process-step" key={s.time}><span className="step-number">0{i+1}</span><p className="eyebrow">{s.time}</p><h3>{s.title}</h3><p>{s.body}</p></div>)}</div><p className="footnote">{copy.benefitNote}</p></div></section>}
export function Cta(){return <section className="cta"><div className="container cta-inner"><div><p className="eyebrow">{copy.cta.eyebrow}</p><h2>{copy.cta.title}</h2><p>{copy.cta.body}</p><Button href="/kontakt">{copy.hero.primary}</Button></div><div className="cta-sign"><Logo light/><span className="script">{copy.hero.script}</span><p>{brand.area}</p><a href={brand.instagramUrl} target="_blank" rel="noreferrer">{brand.instagram}<ArrowUpRight size={16}/></a></div></div></section>}
export function Footer(){return <footer><div className="container footer-grid"><div><Logo/><p>{copy.footer}</p><a href="/dostava-podova-srbija">Dostava širom Srbije</a><a href="/ugradnja-podova-pancevo">Ugradnja u Pančevu</a><a href="/ugradnja-podova-beograd">Ugradnja u Beogradu</a></div><div><p className="eyebrow">{copy.explore}</p><a href="/laminat">Laminat — prodaja i ugradnja</a><a href="/spc-podovi">SPC podovi</a><a href="/lvt-podovi">LVT podovi</a><a href="/vodic-za-izbor-poda">Vodič za izbor poda</a>{nav.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</div><div><p className="eyebrow">{copy.talk}</p><Link href="/kontakt">{copy.contactLink}</Link><a href={brand.instagramUrl} target="_blank" rel="noreferrer">Instagram {brand.instagram}</a><p>{brand.area}</p><a href={brand.googleProfile} target="_blank" rel="noreferrer">Podovi Velur na Google-u</a>{brand.phone&&<a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>}{brand.email&&<a href={`mailto:${brand.email}`}>{brand.email}</a>}</div></div><div className="container"><ContactActions compact/></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {brand.name}</span><span>{copy.footerBottom}</span><Link href="/kontakt#privatnost">{copy.privacy}</Link></div></footer>}
export function Home(){const icons=[Droplets,ShieldCheck,Volume2,Clock,Sun];return <><CraftRibbon compact/><section className="hero"><Photo src={photos.hero} alt={labels.heroAlt} priority/><div className="hero-shade"/><div className="container hero-content"><p className="eyebrow">{copy.hero.eyebrow}</p><h1>Laminat, parket, SPC i LVT<br/><span>Dostava širom Srbije.</span></h1><span className="script">{copy.hero.script}</span><p className="hero-description">{service.delivery} {service.installation}</p><div className="hero-actions"><Button href="/proizvodi">Izaberite svoj dezen</Button><Link className="text-link" href={`tel:${brand.phoneHref}`}>Pozovite 061 204 4677<ArrowRight size={18}/></Link></div></div><div className="hero-bottom container"><span>Ugradnja · Beograd i Pančevo</span><span>{products.length} DEZENA · PLAĆANJE POUZEĆEM</span><a href="#zasto" aria-label={labels.more}>↓</a></div></section><section className="benefits"><div className="container">{benefits.map((b,i)=>{const Icon=icons[i];return <div key={b}><Icon strokeWidth={1.2}/><span>{b}</span></div>})}</div></section><SalesOffer/><section id="kolekcija" className="section catalog-preview"><div className="container"><div className="section-top"><SectionHeading {...copy.catalog}/><Link className="text-link" href="/proizvodi">{labels.collection}<ArrowUpRight size={18}/></Link></div><div className="pills home-category-links">{productKinds.map(kind => <Link className="text-link" key={kind} href={`/proizvodi?vrsta=${encodeURIComponent(kind)}`}>{kind}</Link>)}</div><div className="home-collections">{(['SPC','LVT'] as const).map(kind=><div key={kind} className="home-collection"><div className="collection-group-heading"><h3>{kind} dezeni</h3><span>{products.filter(p=>p.kind===kind).length} dezena</span></div><div className="swatch-grid">{products.filter(p=>p.kind===kind).filter((p,i)=>[0,2,6,10,14,19].includes(i)).slice(0,4).map(p=><article className="swatch" key={p.id}><DesignSample product={p}/><div className="swatch-caption">
    <h3><Link className="product-card-link" href={`/proizvodi/${p.id}`}>{p.name}</Link></h3><span>{p.thickness} / {p.format}</span>
  </div></article>)}</div></div>)}</div><div className="collection-more"><Button href="/proizvodi">Pogledajte sve dezene</Button><p>{products.length} dezena u katalogu</p></div></div></section><section id="zasto" className="section intro container"><Reveal><SectionHeading {...copy.intro}/></Reveal><span className="script">{copy.introScript}</span></section><section className="container solutions">{solutions.map(s=><Reveal className="solution" key={s.number}><Photo src={s.image} alt={s.alt}/><div className="solution-copy"><p className="eyebrow"><span>{s.number}</span> / {s.eyebrow}</p><h2>{s.title}</h2><p>{s.body}</p><Link className="text-link" href="/proizvodi">{copy.learn}<ArrowUpRight size={18}/></Link></div></Reveal>)}</section><HomeStairTreads/><InteriorInspiration/><TopicLinks/><Process/><CraftRibbon/><Installations/><section className="section reviews-section container"><div><p className="eyebrow">RECENZIJE</p><h2>Vaše iskustvo
nam znači.</h2></div><div><p>Kupili ste pod ili smo radili ugradnju kod vas? Napišite nam kako ste zadovoljni izborom, dogovorom i završnim detaljima.</p><a className="text-link" href={brand.googleProfile} target="_blank" rel="noreferrer">Ostavite utisak na Google-u <ArrowUpRight size={18}/></a><small>Naš Google profil pronaći ćete pod nazivom „Podovi Velur“.</small></div></section><Cta/><RevealObserver/></>}
