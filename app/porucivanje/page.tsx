import {OrderForm} from '@/components/order-form';
import {PageHeading} from '@/components/pages';
import {pageMeta} from '@/lib/seo';
export const metadata=pageMeta('Poručite laminat, SPC ili LVT pod','Izaberite vinilni dezen ili zatražite laminat, dodajte količinu i pitanje i pošaljite porudžbinu mejlom. Plaćanje pouzećem uz prethodnu potvrdu cene i isporuke.','/porucivanje');
export default function Page(){return <><PageHeading eyebrow="PORUČIVANJE" title="Vaš izbor. Sledeći korak." body="Poručite mejlom ili nas kontaktirajte direktno. Tu smo i ako vam treba savet pre odluke."/><OrderForm/></>}
