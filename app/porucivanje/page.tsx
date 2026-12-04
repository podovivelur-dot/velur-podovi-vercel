import {OrderForm} from '@/components/order-form';
import {PageHeading} from '@/components/pages';
import {pageMeta} from '@/lib/seo';
export const metadata={...pageMeta('Poručite laminat, SPC ili LVT pod','Izaberite vinilni dezen ili zatražite laminat, dodajte količinu i pitanje i pošaljite porudžbinu mejlom. Plaćanje pouzećem uz prethodnu potvrdu cene i isporuke.','/porucivanje'),robots:{index:false,follow:true}};
export default function Page(){return <><PageHeading eyebrow="PORUČIVANJE" title="Vaš izbor. Sledeći korak." body="Izaberite pod i pošaljite zahtev. Javićemo vam se da potvrdimo cenu i isporuku."/><OrderForm/></>}
