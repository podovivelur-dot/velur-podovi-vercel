import type {Topic} from './topics';
import type {ProductKind} from './content';
import {buyerGuides} from './buyer-guides';

const stone = ['pearl-sheen','graphite-state','concrete-grey','caramel-travertine'];
const oak = ['blond-haze','honey-lumina','prime-natural','burl-premium','delicate-vein'];
const flooring: {kind:ProductKind; label:string; slug:string; advice:string; question:string; answer:string; examples?:string[]}[] = [
  {kind:'SPC',label:'SPC podovi',slug:'spc-podovi',advice:'Birajte između dasaka, kamenih dezena i riblje kosti. Za prelaz ka postojećoj keramici uporedite ukupnu visinu sistema i proverite da li vrata mogu slobodno da se otvore.',question:'Koliko košta SPC po m²?',answer:'U osnovnoj kolekciji SPC daske od 5 mm su 1.990 RSD/m², kameni dezeni od 5 mm su 2.190 RSD/m², a SPC od 6,5 mm je 2.390 RSD/m². Sve su to cene materijala. Ostali modeli imaju svoje cene u katalogu.',examples:['blond-haze','pearl-sheen','burl-premium','veined-ivory']},
  {kind:'LVT',label:'LVT podovi',slug:'lvt-podovi',advice:'Kod tankog LVT-a ravnost podloge utiče na završni izgled. Pre poručivanja proverite sistem montaže konkretnog modela i potrebnu pripremu. Za ševron i riblju kost posebno planirajte smer slaganja.',question:'Da li mogu da naručim LVT bez ugradnje?',answer:'Da. Izaberite dezen i javite površinu i adresu. Potvrdićemo dostupnost, količinu u pakovanjima i cenu isporuke.',examples:['delicate-vein','aged-brown','artisan-orion','white-natural']},
  {kind:'Laminat',label:'Laminat',slug:'laminat',advice:'Debljinu birajte prema raspoloživoj visini, a klasu upotrebe prema tome koliko se po prostoriji hoda. U hodniku i kuhinji posebno proverite deklaraciju za vlagu i uputstvo za održavanje.',question:'Šta da uporedim kod laminata od 8 i 12 mm?',answer:'Uporedite klasu upotrebe, ukupnu visinu poda sa podlogom, kvalitet spoja i cenu za potrebnu kvadraturu. Sama debljina ne daje odgovor na sva četiri pitanja.'},
  {kind:'Višeslojni parket',label:'Višeslojni parket',slug:'parket',advice:'Uporedite broj lamela, završnu obradu i dimenzije. Prirodni parket može da varira u nijansi i šari, pa pogledajte više uzoraka pre odluke. Za podno grejanje proverite uputstvo konkretnog modela.',question:'Kako biram između lakiranog i uljenog parketa?',answer:'Pogledajte razliku u izgledu i zahteve održavanja konkretnog modela. Tražite informacije o preporučenom sredstvu za čišćenje i načinu obnove pre kupovine.'},
];
const locations = [
  {slug:'pancevo',location:'Pančevu',name:'Pančevo',delivery:'Za ponudu navedite deo grada, pristup objektu i da li se pod postavlja u stanu, kući ili lokalu. Ako se prostor renovira, pošaljite fotografiju praga ka susednoj prostoriji i postojeće obloge.',check:'Ako pod treba da se nastavi iz hodnika u više soba, izmerite svaku prostoriju posebno i označite postojeće pragove. To pomaže da odredimo količinu i položaj prelaza.'},
  {slug:'beograd',location:'Beogradu',name:'Beograd',delivery:'Uz adresu navedite opštinu, sprat i ima li teretnog lifta ili prostora za istovar. To nam pomaže da dogovorimo dolazak i precizno obračunamo isporuku.',check:'Ako se radovi izvode u zgradi, pošaljite željeni termin, stanje podloge i javite da li deo postojećeg poda ostaje. Zajedno ćemo odrediti redosled radova i gde treba planirati prelaze.'},
];

export const floorGuides: Topic[] = [
  ...buyerGuides,
  {
    slug:'parket',title:'Višeslojni parket — dezeni, cene i izbor',
    description:'Pogledajte višeslojni parket, završne obrade, dimenzije i cene. Dostava širom Srbije i dogovor o ugradnji u Beogradu i Pančevu.',
    intro:'Višeslojni parket je pod sa završnim slojem od pravog drveta. U katalogu možete uporediti dimenzije, nijanse, završne obrade i cene dostupnih modela.',
    kind:'Višeslojni parket',
    sections:[['Kako birati konstrukciju i izgled','Odlučite da li želite miran, ujednačen izgled ili vidljive godove i čvorove. Proverite da li želite jednolamelnu dasku ili pod sa više lamela na površini. Nijansa prirodnog drveta varira između dasaka.'],['Ugradnja i održavanje',flooring[3].advice]],
    faqs:[[flooring[3].question,flooring[3].answer]],
  },
  ...locations.flatMap(place => flooring.map(material => ({
    slug:`${material.slug}-${place.slug}`, title:`${material.label} u ${place.location} — prodaja i ugradnja`,
    description:`Pogledajte ${material.label.toLowerCase()} iz ponude Velur Podova. Cene odabranih dezena, isporuka i ugradnja preko 15 m² u ${place.location}.`,
    intro:`Velur Podovi isporučuje podove u ${place.location}. Za ugradnju preko 15 m² pošaljite adresu, kvadraturu i fotografije podloge da dogovorimo procenu.`,
    kind:material.kind, examples:material.examples, featuredLimit:6,
    sections:[[`Kako izabrati ${material.label.toLowerCase()}`,material.advice],
      [`Dostava i priprema ugradnje · ${place.name}`,place.delivery],
      [`Šta proveriti pre naručivanja`,place.check]],
    faqs:[[material.question,material.answer],['Da li je moguće poručiti samo materijal?','Da. Cena materijala, trošak isporuke i eventualna ugradnja potvrđuju se pre porudžbine.']],
    related:[material.slug,'podrucje-rada','cena-vinilnih-podova'],
  }))),
  {
    slug:'podovi-u-dezenu-hrasta', title:'Podovi u dezenu hrasta za kuću i stan',
    description:'Uporedite svetle, medene i tamne tonove hrasta. Ideje za dnevnu sobu i hodnik i izbor između SPC-a, laminata i parketa.',
    intro:'Svetao hrast vizuelno rasterećuje manju prostoriju. Medeni hrast daje topliji utisak, dok tamniji ton ističe kontrast sa zidovima i nameštajem. Pogledajte uzorke i u osunčanom i u zasenčenom delu sobe.',
    examples:oak,photo:'/inspiracija/svetli-hrast.webp',photoAlt:'Svetli pod u dezenu hrasta u dnevnoj sobi sa bež nameštajem',
    sections:[['Svetao pod za manju sobu','Uz hladno dnevno svetlo pogledajte neutralne i tople svetle tonove, jer isti dekor može izgledati drugačije na suncu i pod veštačkim svetlom. U prostoriji sa dosta tekstila jednostavnija šara može delovati skladnije.'],['Imitacija hrasta ili prirodno drvo','SPC, LVT i laminat mogu imati dekor hrasta. Kod višeslojnog parketa vidljivi sloj je pravo drvo. Izbor zavisi od podloge, održavanja, budžeta i toga da li želite prirodne varijacije između dasaka.']],
    faqs:[['Kako da uskladim pod sa vratima?','Uporedite uzorak uz vrata i lajsne na dnevnom svetlu. Bliski tonovi različitog podtona mogu upadati u oči. U takvoj sobi jasniji kontrast često izgleda skladnije.']],
    related:['laminat','parket','spc-podovi'],
  },
  {
    slug:'spc-podovi-za-poslovne-prostore',title:'SPC podovi za poslovne prostore',
    description:'Na šta obratiti pažnju pri izboru SPC poda za kancelariju, salon ili lokal. Klasa upotrebe, podloga, spojevi i planiranje radova.',
    intro:'Za poslovni prostor prvo proverite da li je konkretan SPC model prema deklaraciji predviđen za očekivanu prohodnost i način upotrebe. Debljina sama nije dovoljna za odabir.',
    examples:stone,
    sections:[['Kancelarija, salon ili prodajni prostor','Navedite ima li stolica na točkićima, teškog nameštaja, direktnog sunca ili učestalog mokrog čišćenja. Tražite potvrdu da su klasa upotrebe i uputstva za održavanje odgovarajući za vaš slučaj.'],['Planiranje radova bez nepotrebnog zastoja','Pošaljite kvadraturu, rok, fotografije podloge i informaciju o radnom vremenu. Za više prostorija upišite i raspored pragova, prolaza i fiksnog nameštaja.']],
    faqs:[['Da li je svaki SPC predviđen za lokale?','Ne. Proverite deklarisanu namenu, klasu upotrebe i garanciju konkretnog modela za komercijalne objekte.']],
    related:['spc-podovi','ugradnja','cena-vinilnih-podova'],
  },
  {
    slug:'mermer-beton-travertin-podovi-za-hodnik',title:'Podovi za hodnik u dezenu mermera, betona i travertina',
    description:'Uporedite SPC pločice sa imitacijom mermera, travertina i betona. Ideje za svetle i tamne hodnike, cene i dimenzije dezena.',
    intro:'Beli mermer daje svetliji utisak, travertin unosi toplije bež tonove, a izgled betona odgovara mirnijem sivom enterijeru. Ovi dezeni u osnovnoj SPC kolekciji su u formatu 610 × 305 × 5 mm i koštaju 2.190 RSD/m².',
    examples:stone,photo:'/inspiracija/pod-u-hodniku.webp',photoAlt:'Raspored prolaza i prelaza poda u hodniku, inspiracija za planiranje',
    sections:[['Kako izabrati nijansu u tamnijem hodniku','Uporedite uzorke pod svetlom koje se koristi uveče. Bela podloga sa izraženom žilom deluje drugačije od jednoličnijeg svetlog betona. Travertin dobro povezuje toplije boje zidova i vrata.'],['Prelazi, pragovi i održavanje','Izmerite dužinu i širinu hodnika i zabeležite broj otvora, visinu pragova i stanje podloge. Za ulaz koji se često kvasi proverite uputstvo proizvođača za održavanje i ograničenja konkretnog modela.']],
    faqs:[['Da li je ova pločica pravi mermer?','Ne. To je SPC pod sa dekorom koji imitira mermer, beton ili travertin, zavisno od modela.']],
    related:['spc-podovi','cena-vinilnih-podova','podovi-u-dezenu-hrasta'],
  },
];
