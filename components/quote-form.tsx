'use client';
import {useEffect,useState} from 'react';
import {brand,copy,labels,products,photos,ui} from '@/lib/content';
import {ContactActions} from './contact-actions';
import {Photo} from './site';

export function Quote(){
 const [message,setMessage]=useState('');const [draft,setDraft]=useState('');
 useEffect(()=>{const product=products.find(p=>p.id===new URLSearchParams(location.search).get('uzorak'));if(product)setMessage(labels.samplePrefix+product.name)},[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const data=new FormData(e.currentTarget);
  const body=[`Ime: ${data.get('name')}`,`Telefon: ${data.get('phone')}`,`Mejl: ${data.get('email')}`,`Grad / adresa: ${data.get('city')}`,`Tip prostora: ${data.get('space')}`,`Površina: ${data.get('area')} m²`,`Poruka: ${data.get('message')||'Bez napomene'}`].join('\n');
  const url=`mailto:${brand.email}?subject=${encodeURIComponent('Upit za podove i ugradnju')}&body=${encodeURIComponent(body)}`;
  setDraft(url);window.location.href=url;
 }
 return <><section className="page-heading container"><p className="eyebrow">{ui.quoteEyebrow}</p><h1>{copy.quoteTitle}</h1><p>{copy.quoteBody}</p></section><section className="container contact-grid"><aside><p className="eyebrow">{ui.contactEyebrow}</p><ContactActions/><a className="button" href="/porucivanje">Poručite izabrani dezen ↗</a><div className="area-block"><h2>{ui.areaTitle}</h2><p>{brand.area}</p><a className="text-link" href="/podrucje-rada">Dogovor za Beograd i Pančevo</a></div><Photo src={photos.bedroom} alt="Soba sa svetlim drvenim podom"/></aside><form className="quote-form" onSubmit={submit} onChange={()=>setDraft('')}><div className="form-row"><label>{labels.name}<input name="name" autoComplete="name" required minLength={2} maxLength={120}/></label><label>{labels.phone}<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9 ()\-]{6,25}"/></label></div><label>{labels.email}<input name="email" type="email" autoComplete="email" required maxLength={180}/></label><label>{labels.city}<input name="city" autoComplete="street-address" required maxLength={240}/></label><div className="form-row"><label>{labels.space}<select name="space">{ui.spaces.map(s=><option key={s}>{s}</option>)}</select></label><label>{labels.area}<input name="area" type="number" min="1" max="100000" step="0.1" required/></label></div><label>{labels.message}<textarea name="message" rows={5} maxLength={1500} value={message} onChange={e=>setMessage(e.target.value)}/></label><p className="privacy-note">Fotografije prostora možete dodati kao prilog u mejl aplikaciji ili nam ih poslati preko WhatsApp-a ili Vibera.</p><p className="privacy-note" id="privatnost">Podatke koristimo za odgovor na vaš upit. Dugme otvara vašu mejl aplikaciju sa pripremljenom porukom za {brand.email}. Poruka je poslata tek kada tamo izaberete „Pošalji“.</p><button className="button" type="submit">Pripremite upit mejlom ↗</button>{draft&&<div className="draft-status" role="status"><strong>Poruka je pripremljena, još nije poslata.</strong><p>Ako se mejl aplikacija nije otvorila, pokušajte ponovo ili nas pozovite.</p><a className="text-link" href={draft}>Otvorite pripremljeni mejl</a></div>}</form></section></>;
}
