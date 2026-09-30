import {Phone,MessageCircle,Camera,Mail,MapPin} from 'lucide-react';
import {brand} from '@/lib/content';
export function ContactActions({compact=false}:{compact?:boolean}){return <div className={`contact-actions ${compact?'compact':''}`}><a href={`tel:${brand.phoneHref}`}><Phone size={18}/><span>Pozovite <strong>{brand.phone}</strong></span></a><a href="https://wa.me/381612044677" target="_blank" rel="noreferrer"><MessageCircle size={18}/>WhatsApp</a><a href="viber://chat?number=%2B381612044677"><MessageCircle size={18}/>Viber</a><a href={brand.instagramUrl} target="_blank" rel="noreferrer"><Camera size={18}/>Instagram</a><a href={`mailto:${brand.email}`}><Mail size={18}/>Mejl</a><a href={brand.googleProfile} target="_blank" rel="noreferrer"><MapPin size={18}/>Google profil</a></div>}

