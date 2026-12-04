'use client';
import {catalogCategoryPaths} from '@/lib/catalog-categories';
import {useEffect,useRef,useState} from 'react';
import {DesignSample} from './design-sample';
import {ContactActions} from './contact-actions';
import {TopicLinks} from './topic-links';
import Link from './navigation';
import Image from 'next/image';
import {ArrowUpRight,ArrowLeft,ArrowRight,Plus,Check,Upload,Phone,Mail,MapPin,X} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogClose} from '@/components/ui/dialog';
import {Select,SelectTrigger,SelectValue,SelectContent,SelectItem} from '@/components/ui/select';
import {Accordion,AccordionItem,AccordionTrigger,AccordionContent} from '@/components/ui/accordion';
import {Button,Photo,SectionHeading,Process,Cta} from './site';
import {brand,copy,labels,products,Product,productKinds,productPrice, volumeDiscountNote,productSpecs,service,photos,pages,faqs,gallery,ui} from '@/lib/content';

export function PageHeading({eyebrow,title,body}:{eyebrow:string;title:string;body:string}){return <section className="page-heading container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{body}</p></section>}
const tones = [...new Set(products.map(p => p.tone).filter(Boolean))];
const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
const pageSize = 12;

function ProductCard({product, onOpen}: {product: Product; onOpen: (product: Product) => void}) {
  const {id, name, kind, thickness, format, gallery} = product;
  const price = productPrice(product);
  return <article className={`product-card${gallery ? ' catalog-photo-card' : ''}`}>
    <DesignSample product={product} onOpen={() => onOpen(product)}/>
    <div className="product-heading">
      <h3><Link href={`/proizvodi/${id}`}>{name}</Link></h3>
      <span>{[thickness, format].filter(Boolean).join(' · ')}</span>
    </div>
    {price ? <p className="catalog-price">{price}</p> : <p>{product.description}</p>}
    <p className="volume-discount-note">{volumeDiscountNote}</p>
    <div className="product-actions">
      <Link className="text-link" href={`/proizvodi/${id}`}>Detalji dezena</Link>
      <Link className="text-link" href={`/porucivanje?dezen=${id}`}>Poručite<ArrowUpRight size={16}/></Link>
    </div>
  </article>;
}

export function Catalog() {
  const [tone, setTone] = useState(labels.all);
  const [kind, setKind] = useState(ui.allKinds);
  const [room, setRoom] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('');
  const [limits, setLimits] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = productKinds.find(k => k === params.get('vrsta'));
    if (category) setKind(category);
    setSelected(products.find(p => p.id === params.get('dezen')) ?? null);
  }, []);

useEffect(()=>{type Context={registerTool:(tool:object,options:{signal:AbortSignal})=>void|Promise<void>};const ctx=(document as Document&{modelContext?:Context}).modelContext;if(!ctx)return;const c=new AbortController();Promise.resolve(ctx.registerTool({name:'filter_flooring_catalog',description:'Filter the visible Velur flooring catalog by tone. Does not submit a quote.',inputSchema:{type:'object',properties:{tone:{type:'string',enum:[labels.all,...tones]}},required:['tone'],additionalProperties:false},annotations:{readOnlyHint:false},execute:async(input:unknown)=>{const t=(input as {tone?:unknown})?.tone;if(typeof t!=='string'||![labels.all,...products.map(p=>p.tone)].includes(t))throw Error('Invalid tone');setTone(t);setKind(ui.allKinds);setRoom('');setQuery('');setSort('');setLimits({});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {tone:t,products:products.filter(p=>t===labels.all||p.tone===t).map(p=>({id:p.id,name:p.name}))}}},{signal:c.signal})).catch(()=>{});return()=>c.abort()},[]);


  const categoryProducts = products.filter(p => kind === ui.allKinds || p.kind === kind);
  const formats = [...new Set(categoryProducts.map(p => p.room).filter(Boolean))];
  const categoryTones = [...new Set(categoryProducts.map(p => p.tone).filter(Boolean))];
  const words = normalize(query.trim()).split(/\s+/);
  const filtered = categoryProducts.filter(p =>
    (tone === labels.all || p.tone === tone) &&
    (!room || p.room === room) &&
    words.every(word => normalize([p.name, p.kind, p.thickness, p.format].join(' ')).includes(word))
  );
  if (sort) {
    filtered.sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name, 'sr-Latn');
      if (a.price == null) return b.price == null ? 0 : 1;
      if (b.price == null) return -1;
      return sort === 'price-asc' ? a.price - b.price : b.price - a.price;
    });
  }
  function resetFilters() {
    selectKind(ui.allKinds);
    setQuery('');
    setSort('');
  }
  function selectKind(value: string) {
    setKind(value);
    setTone(labels.all);
    setRoom('');
    setLimits({});
  }

  return <>
    <PageHeading {...copy.catalog}/>
    <section className="container catalog-main catalog-layout">
      <nav className="catalog-sidebar" aria-label="Vrste podova">
        <h2>Vrste podova</h2>
        <div className="catalog-category-list">
          {[ui.allKinds, ...productKinds].map(value => {
            const count = value === ui.allKinds ? products.length : products.filter(product => product.kind === value).length;
            return <button type="button" aria-pressed={kind === value} key={value} onClick={() => {
              selectKind(value);
              setQuery('');
              const results = document.getElementById('katalog-rezultati');
              if (results && results.getBoundingClientRect().top < 130) results.scrollIntoView({block:'start'});
            }}><span>{value === ui.allKinds ? 'Svi podovi' : value}</span><small>{count}</small></button>;
          })}
        </div>
      </nav>
      <div id="katalog-rezultati" className="catalog-content">
      <div className="filters catalog-controls">
        <div className="catalog-fields">
          <label>Pretraga dezena<input type="search" placeholder="Npr. hrast ili ševron" value={query} onChange={e => {setQuery(e.target.value);setLimits({});}}/></label>
          <label>Nijansa<select value={tone} onChange={e => {setTone(e.target.value);setLimits({});}}>
            <option value={labels.all}>Sve nijanse</option>
            {categoryTones.map(value => <option key={value}>{value}</option>)}
          </select></label>
          <label>Format<select value={room} onChange={e => {setRoom(e.target.value);setLimits({});}}>
            <option value="">Svi formati</option>
            {formats.map(value => <option key={value}>{value}</option>)}
          </select></label>
          <label>Redosled<select value={sort} onChange={e => {setSort(e.target.value);setLimits({});}}>
            <option value="">Redosled kataloga</option>
            <option value="price-asc">Cena rastuće</option>
            <option value="price-desc">Cena opadajuće</option>
            <option value="name">Naziv A–Ž</option>
          </select></label>
        </div>
      </div>
      <div className="catalog-results">
        <p className="result-count" aria-live="polite">{filtered.length} / {products.length} {ui.designs}</p>
        {(query || sort || room || tone !== labels.all || kind !== ui.allKinds) &&
          <button className="text-link" type="button" onClick={resetFilters}>{labels.reset}</button>}
      </div>
      <div className="catalog-groups">{productKinds.map(group => {
        const items = filtered.filter(p => p.kind === group);
        if (!items.length) return null;
        const limit = limits[group] ?? pageSize;
        return <section className="catalog-group" key={group}>
          <div className="collection-group-heading"><h2>{group}</h2><span>{items.length} dezena</span></div>
          <p className="mobile-scroll-hint">Prevucite levo ili desno za još dezena.</p>
          <div className="product-grid" tabIndex={0} role="region" aria-label={`Dezeni: ${group}`}>{items.slice(0, limit).map(p => <ProductCard key={p.id} product={p} onOpen={setSelected}/>)}</div>
          {items.length > limit && <button className="button catalog-more" onClick={() => setLimits(previous => ({...previous, [group]: limit + pageSize}))}>Prikaži još ({items.length - limit})</button>}
        </section>;
      })}</div>
      {!filtered.length && <div className="empty-state"><p>{labels.empty}</p><button className="text-link" onClick={resetFilters}>{labels.reset}</button></div>}
      <p className="footnote">{copy.catalog.note}</p>
      <nav className="catalog-topic-links" aria-label="Stranice kategorija">
        {productKinds.map(value => <a key={value} href={catalogCategoryPaths[value]}>{value}</a>)}
      </nav>
      </div>
    </section>
    <Dialog open={!!selected} onOpenChange={open => !open && setSelected(null)}>
      <DialogContent className="product-dialog" showCloseButton={false}>{selected && <>
        <DialogClose className="dialog-close" aria-label={copy.close}><X/></DialogClose>
        <div className="product-detail-grid">
          <div className="detail-design"><DesignSample key={selected.id} product={selected}/></div>
          <div className="detail-copy">
            <p className="eyebrow">{[selected.kind, selected.tone].filter(Boolean).join(' / ')}</p>
            <DialogTitle className="detail-title">{selected.name}</DialogTitle>
            <DialogDescription className="detail-description">{selected.description}</DialogDescription>
            {productPrice(selected) && <p className="catalog-price">{productPrice(selected)}</p>}
            <p className="volume-discount-note">{volumeDiscountNote}</p>
            <table><caption>{labels.specs}</caption><tbody>{productSpecs(selected).map(([name,value]) => <tr key={name}><th>{name}</th><td>{value}</td></tr>)}</tbody></table>
            <Link className="text-link" href={`/proizvodi/${selected.id}`}>Sve fotografije i detalji</Link>
            <Button href={`/porucivanje?dezen=${selected.id}`}>Poručite</Button>
            <p className="payment-inline">Plaćanje pouzećem · dostupnost i isporuka po dogovoru</p>
            <ContactActions compact/>
          </div>
        </div>
        <div className="related"><h3>{labels.related}</h3>{products.filter(p => p.id !== selected.id && p.kind === selected.kind && p.tone === selected.tone).slice(0,3).map(p => <button key={p.id} onClick={() => setSelected(p)}>{p.name}<ArrowUpRight size={16}/></button>)}</div>
      </>}</DialogContent>
    </Dialog>
    <Cta/>
  </>;
}

export function Installation(){return <><PageHeading {...pages.installation}/><section className="container installation-intro"><div><Photo src={photos.installation} alt="Majstor pažljivo uklapa podne daske uz pomoć alata" priority/><p className="footnote">{pages.installation.note}</p></div><div className="included"><p className="eyebrow">{pages.installation.includedTitle}</p>{pages.installation.included.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p></div>)}<p className="service-area"><MapPin size={20}/>Pančevo i Beograd · ugradnja preko 15 m²</p><nav className="installation-area-links" aria-label="Ugradnja po gradu"><a href="/ugradnja-podova-pancevo">Ugradnja u Pančevu</a><a href="/ugradnja-podova-beograd">Ugradnja u Beogradu</a></nav></div></section><TopicLinks/><Process/><section className="checklist-band"><div className="container checklist"><SectionHeading eyebrow={ui.beforeInstallation} title={pages.installation.checkTitle}/><ul>{pages.installation.check.map(c=><li key={c}><Check size={20}/>{c}</li>)}</ul></div></section><Cta/></>}
export function About(){return <><section className="about-hero"><PageHeading {...pages.about}/><Photo src={photos.detail} alt="Prirodni drveni pod i pažljivo osmišljen enterijer sa belom sofom" priority/></section><section className="section container about-story"><SectionHeading eyebrow="VELUR PODOVI" title={pages.about.storyTitle}/><div><p>{pages.about.story}</p><span className="script">{copy.hero.script}</span></div></section><section className="container values">{pages.about.values.map(([t,b],i)=><article key={t}><span className="step-number">0{i+1}</span><h2>{t}</h2><p>{b}</p></article>)}</section><section className="section container about-material"><Photo src={photos.bedroom} alt="Svetla spavaća soba sa prirodnim tonovima poda"/><div><SectionHeading eyebrow={ui.materialsEyebrow} title={ui.materialsTitle} body={ui.materialsBody}/><Button href="/proizvodi">{labels.collection}</Button></div></section><Cta/></>}
export function Gallery(){const[index,setIndex]=useState<number|null>(null);const[filter,setFilter]=useState(labels.allRooms);const filtered=gallery.filter(g=>filter===labels.allRooms||g.room===filter);return <><PageHeading {...pages.gallery}/><section className="container gallery-section"><div className="pills">{[labels.allRooms,...gallery.map(g=>g.room)].map(r=><button key={r} aria-pressed={filter===r} onClick={()=>setFilter(r)}>{r}</button>)}</div><div className="gallery-grid">{filtered.map(g=><button key={g.title} className="gallery-item" onClick={()=>setIndex(gallery.indexOf(g))}><Photo src={g.image} alt={g.title+' — '+g.room}/><span><span><small>{g.room}</small><strong>{g.title}</strong></span><Plus size={26}/></span></button>)}</div><p className="footnote">{copy.galleryNote}</p></section><Dialog open={index!==null} onOpenChange={o=>!o&&setIndex(null)}><DialogContent className="gallery-dialog" showCloseButton={false}>{index!==null&&<><DialogClose className="dialog-close" aria-label={copy.close}><X/></DialogClose><DialogTitle>{gallery[index].title}</DialogTitle><DialogDescription>{gallery[index].room} · {copy.galleryNote}</DialogDescription><Photo src={gallery[index].image} alt={gallery[index].title}/><div className="lightbox-controls"><button aria-label={ui.previous} onClick={()=>setIndex((index+gallery.length-1)%gallery.length)}><ArrowLeft/></button><span>{index+1} / {gallery.length}</span><button aria-label={ui.next} onClick={()=>setIndex((index+1)%gallery.length)}><ArrowRight/></button></div></>}</DialogContent></Dialog><Cta/></>}
export function Faq(){return <><PageHeading {...pages.faq}/><section className="container faq-layout"><div><span className="script">{ui.faqScript}</span><p>{ui.faqPrompt}</p><Link href="/kontakt" className="text-link">{ui.writeUs}<ArrowUpRight size={18}/></Link></div><Accordion type="single" collapsible className="faq-list">{faqs.map((f,i)=><AccordionItem value={String(i)} key={f.q}><AccordionTrigger className="faq-trigger"><span className="faq-number">0{i+1}</span><span>{f.q}</span><Plus className="faq-plus" size={20}/></AccordionTrigger><AccordionContent className="faq-answer">{f.a}</AccordionContent></AccordionItem>)}</Accordion></section><Cta/></>}

export function Quote(){const[sending,setSending]=useState(false);const[mailDraft,setMailDraft]=useState('');const[error,setError]=useState('');const[success,setSuccess]=useState('');const[message,setMessage]=useState('');const[files,setFiles]=useState<File[]>([]);const id=useRef('');const status=useRef<HTMLDivElement>(null);useEffect(()=>{id.current=crypto.randomUUID();const p=products.find(p=>p.id===new URLSearchParams(window.location.search).get('uzorak'));if(p)setMessage(labels.samplePrefix+p.name)},[]);async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(sending)return;setError('');setMailDraft('');setSending(true);const data=new FormData(e.currentTarget);data.set('requestId',id.current);data.delete('photos');files.forEach(f=>data.append('photos',f));const body=[labels.name+': '+data.get('name'),labels.phone+': '+data.get('phone'),labels.email+': '+data.get('email'),labels.city+': '+data.get('city'),labels.space+': '+data.get('space'),labels.area+': '+data.get('area'),labels.message+': '+data.get('message')].join('\n');const draft=`mailto:${brand.email}?subject=${encodeURIComponent('Upit za podove')}&body=${encodeURIComponent(body)}`;try{const r=await fetch('/api/upit' ,{method:'POST',body:data});const result=await r.json() as {id:string;error?:string;fallback?:boolean};if(result.fallback){setMailDraft(draft);return}if(!r.ok)throw Error(result.error||copy.quoteError);setSuccess(result.id);setTimeout(()=>status.current?.focus(),0)}catch(e){setError(e instanceof Error?e.message:copy.quoteError)}finally{setSending(false)}}return <><PageHeading eyebrow={ui.quoteEyebrow} title={copy.quoteTitle} body={copy.quoteBody}/><section className="container contact-grid"><aside><p className="eyebrow">{ui.contactEyebrow}</p><ContactActions/><a className="button" href="/porucivanje">Poručite izabrani dezen ↗</a><a className="contact-line" href={`tel:${brand.phoneHref}`}><Phone size={20}/>{brand.phone}</a><a className="contact-line" href={`mailto:${brand.email}`}><Mail size={20}/>{brand.email}</a><a className="text-link" href={brand.instagramUrl} target="_blank" rel="noreferrer">{brand.instagram}<ArrowUpRight size={16}/></a><div className="area-block"><MapPin size={24}/><h2>{ui.areaTitle}</h2><p>{brand.area}</p><p>{service.installation}</p><a className="text-link" href="/podrucje-rada">Dostava i područje ugradnje</a></div><Photo src={photos.bedroom} alt="Sunčana soba sa svetlim drvenim podom"/></aside><div>{success?<div className="success-panel" ref={status} tabIndex={-1} role="status"><Check size={40}/><h2>{copy.quoteSuccess}</h2><p>{copy.quoteSuccessBody}</p><p>{labels.sampleCode}: <strong>{success}</strong></p><a className="text-link" href={brand.instagramUrl}>{brand.instagram}<ArrowUpRight size={18}/></a><button className="button" onClick={()=>{setSuccess('');setFiles([]);setMessage('');id.current=crypto.randomUUID()}}>{labels.newQuote}</button></div>:<form className="quote-form" onSubmit={submit} onChange={()=>setMailDraft('')}><div className="form-row"><label>{labels.name}<input name="name" autoComplete="name" required minLength={2} maxLength={120}/></label><label>{labels.phone}<input name="phone" type="tel" autoComplete="tel" required minLength={6} maxLength={25}/></label></div><label>{labels.email}<input name="email" type="email" autoComplete="email" required maxLength={180}/></label><label>{labels.city}<input name="city" autoComplete="street-address" required maxLength={240}/></label><div className="form-row"><label>{labels.space}<Select name="space" defaultValue={ui.spaces[0]}><SelectTrigger aria-label={labels.space} className="space-select"><SelectValue/></SelectTrigger><SelectContent>{ui.spaces.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></label><label>{labels.area}<input name="area" type="number" min="1" max="100000" step="0.1" required/></label></div><label>{labels.message}<textarea name="message" rows={5} maxLength={4000} value={message} onChange={e=>setMessage(e.target.value)}/></label><label className="upload-label"><Upload size={23}/><strong>{labels.upload}</strong><span>{labels.uploadHint}</span><input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>{const chosen=Array.from(e.target.files||[]);if(chosen.length>3||chosen.reduce((size,file)=>size+file.size,0)>3*1024*1024||chosen.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type))){setError(labels.uploadHint);e.target.value='';setFiles([])}else{setFiles(chosen);setError('')}}}/></label>{files.length>0&&<ul className="file-list">{files.map(f=><li key={f.name}>{f.name}</li>)}</ul>}<label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><p className="privacy-note" id="privatnost">{copy.formPrivacy}</p>{error&&<p className="form-error" role="alert">{error}</p>}{mailDraft&&<div className="draft-status" role="status"><p>Otvorite pripremljeni mejl i pošaljite upit iz svoje aplikacije. Fotografije možete dodati u mejlu.</p><a className="text-link" href={mailDraft}>Otvori pripremljeni mejl</a></div>}<button className="button" type="submit" disabled={sending}>{sending?copy.sending:copy.submit}<ArrowUpRight size={18}/></button></form>}</div></section></>}
