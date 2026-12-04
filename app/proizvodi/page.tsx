import {Catalog} from '@/components/pages';
import {pageMeta} from '@/lib/seo';
export const metadata = pageMeta(
  'Katalog podova — SPC, LVT, laminat i parket',
  'Pronađite dezen, pogledajte teksturu, dimenzije i cenu poda. Dostava širom Srbije i ugradnja preko 15 m² u Beogradu i Pančevu.',
  '/proizvodi',
);
export default function Page(){return <Catalog/>}
