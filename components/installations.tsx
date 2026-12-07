'use client';

import Image from 'next/image';
import {useEffect,useState,useRef} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Pause,Play} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogClose} from '@/components/ui/dialog';
import {installationShowcase as content} from '@/lib/content';

export function CraftRibbon({compact=false}:{compact?:boolean}){
  const [paused,setPaused]=useState(false);
  return <div className={`craft-ribbon ${compact?'craft-ribbon-top':''} ${paused?'is-paused':''}`}>
    <div className="ribbon-window"><div className="ribbon-track">
      {[0,1].map(copy=><div className="ribbon-copy" key={copy} aria-hidden={copy===1?true:undefined}>
        {content.ribbon.map((line,i)=><span key={line}><span className={i%2?'ribbon-script':''}>{line}</span><i aria-hidden="true"/></span>)}
      </div>)}
    </div></div>
    <button className="ribbon-control" onClick={()=>setPaused(!paused)} aria-label={paused?content.play:content.pause} aria-pressed={paused}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
  </div>
}

export function Installations(){
  const [index,setIndex]=useState<number|null>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  const item=index===null?null:content.images[index];
  useEffect(()=>{
    if(index===null)return;
    const handle=(e:KeyboardEvent)=>{if(e.key==='ArrowRight'){e.preventDefault();setIndex(i=>i===null?i:(i+1)%content.images.length)}if(e.key==='ArrowLeft'){e.preventDefault();setIndex(i=>i===null?i:(i+content.images.length-1)%content.images.length)}};
    document.addEventListener('keydown',handle);return()=>document.removeEventListener('keydown',handle);
  },[index]);
  return <section className="installations-section" id="nase-ugradnje" aria-labelledby="installations-title">
    <div className="container">
      <div className="installations-heading"><div><p className="eyebrow">{content.eyebrow}</p><h2 id="installations-title">{content.title}</h2></div><div className="installations-intro"><span className="script">{content.script}</span><p>{content.description}</p></div></div>
      <p className="mobile-scroll-hint installation-scroll-hint">Prevucite levo ili desno za još fotografija.</p>
      <div className="installation-grid" tabIndex={0} role="region" aria-label="Fotografije ugradnji">{content.images.map((image,i)=><figure key={image.src} className="installation-frame">
        <button onClick={e=>{opener.current=e.currentTarget;setIndex(i)}} className="installation-photo" aria-label={`${content.open}: ${image.title}`}>
          <img src={image.src} srcSet={`${image.src.replace(".webp","-480.webp")} 480w, ${image.src} ${image.width}w`} alt={image.alt} width={image.width} height={image.height} sizes="(max-width:480px) 83vw, (max-width:800px) 360px, (max-width:1100px) 45vw, 23vw" loading="lazy" decoding="async"/>
          <span className="installation-open" aria-hidden="true"><ArrowUpRight size={19}/></span>
        </button>
        <figcaption><span className="installation-number">{String(i+1).padStart(2,'0')}</span><div><h3>{image.title}</h3><p>{image.caption}</p></div></figcaption>
      </figure>)}</div>
      <div className="installations-bottom"><span>{content.hint}</span><a href="/kontakt" className="text-link">{content.cta}<ArrowUpRight size={17}/></a></div>
    </div>
    <Dialog open={index!==null} onOpenChange={open=>!open&&setIndex(null)}><DialogContent className="installation-lightbox" showCloseButton={false} onCloseAutoFocus={e=>{e.preventDefault();opener.current?.focus()}}>
      {item&&index!==null&&<><div className="installation-lightbox-top"><div><DialogTitle>{item.title}</DialogTitle><DialogDescription>{item.caption}</DialogDescription></div><DialogClose className="installation-close photo-back"><ArrowLeft size={18} aria-hidden="true"/> Nazad</DialogClose></div>
        <div className="installation-full-image"><Image key={item.src} src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="100vw" loading="eager" unoptimized/></div>
        <div className="installation-lightbox-bottom"><button aria-label={content.previous} onClick={()=>setIndex((index+content.images.length-1)%content.images.length)}><ArrowLeft size={21}/></button><span aria-live="polite">{String(index+1).padStart(2,'0')} <i>/</i> {String(content.images.length).padStart(2,'0')}</span><a href={item.src} target="_blank" rel="noreferrer">{content.original}<ArrowUpRight size={15}/></a><button aria-label={content.next} onClick={()=>setIndex((index+1)%content.images.length)}><ArrowRight size={21}/></button></div>
      </>}
    </DialogContent></Dialog>
  </section>
}
