import additionalFloors from './additional-floors.json';
// Replace editorial placeholders with approved client photographs and product data.
const p=(id:string)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`;
export const photos={hero:'/ugradnje/ugradnja-03.webp',kitchen:'/ugradnje/ugradnja-06.webp',bedroom:'/ugradnje/ugradnja-08.webp',installation:'/ugradnje/ugradnja-07.webp',wood:p('172295'),rustic:p('172280'),detail:'/ugradnje/ugradnja-08.webp',stone:p('4705833')};
export const service = {
  delivery: 'Dostava širom Srbije.',
  installation: 'Ugradnja za površine preko 15 m², prvenstveno u Beogradu i Pančevu. Veće projekte u drugim gradovima radimo po dogovoru.',
  minimumInstallationArea: 15,
};
export const brand={name:'Velur Podovi',googleName:'Podovi Velur',googleProfile:'https://share.google/UmfaAt30T5oFtN9cu',area:'Dostava širom Srbije',instagram:'@velur.podovi',instagramUrl:'https://www.instagram.com/velur.podovi/',phone:'061 204 4677',phoneHref:'+381612044677',email:'podovivelur@gmail.com'};
export const nav=[['Proizvodi','/proizvodi'],['SPC gazišta','/spc-gazista'],['Ugradnja','/ugradnja'],['O nama','/o-nama'],['Naše ugradnje','/#nase-ugradnje'],['Galerija','/galerija'],['FAQ','/faq']];
export const copy={hero:{eyebrow:'LAMINAT · SPC · LVT · PRODAJA I UGRADNJA',title:'ZA ŽIVOT.\nZA SVAKI DAN.',script:'Za osećaj doma.',body:'Lepota drveta. Mir u svakom koraku. Podovi koji prate vaš ritam — od prve jutarnje kafe do poslednjeg koraka dana.',primary:'Zatraži besplatnu procenu',secondary:'Pogledaj dezene'},intro:{eyebrow:'POD KOJI RAZUME SVAKODNEVICU',title:'LEP NA POGLED.\nJOŠ BOLJI ZA ŽIVOT.',body:'Prosuta kafa, male šape, veliki planovi. Biramo podove uz koje možete da živite opuštenije, bez odricanja od izgleda koji volite.'},catalog:{eyebrow:'KOLEKCIJA DEZENA',title:'PRONAĐITE SVOJ POD.',body:'Od svetlog hrasta do toplog oraha. Pronađite početak priče svog doma.',note:'Prikaz boje može se razlikovati u zavisnosti od ekrana; nijansu pogledajte i na uzorku.'},cta:{eyebrow:'HAJDE DA KRENEMO OD VAŠEG PROSTORA',title:'DOBAR ŽIVOT\nPOČINJE OD PODA.',body:'Podelite ideju, kvadraturu ili fotografiju. Zajedno ćemo pronaći pod koji vam odgovara.'},footer:'Podovi za svaki dan. Osećaj koji ostaje.',processTitle:'OD IDEJE DO\nPOSLEDNJE LAJSNE.',quoteTitle:'VAŠ NOVI POD\nPOČINJE OVDE.',quoteBody:'Recite nam nešto o svom prostoru. Pripremićemo sledeći korak prema vašim potrebama.',quoteSuccess:'Vaš upit je sačuvan.',quoteSuccessBody:'Sačuvajte broj upita. Za neposredan dogovor možete nam pisati na Instagramu.',quoteError:'Upit trenutno nije moguće sačuvati. Vaši podaci su ostali u formi. Pokušajte ponovo ili nam pišite na Instagramu.',submit:'Pošalji upit',sending:'Slanje upita…',sample:'Zatraži uzorak',details:'Pogledaj detalje',close:'Zatvori',galleryNote:'Inspiracija za vaš dom. Prikazane su referentne fotografije enterijera, ne izvedeni projekti firme Velur Podovi.',testimonialNote:'Primeri sadržaja — zameniti potvrđenim utiscima kupaca pre javnog objavljivanja.',contactNote:'Broj telefona i imejl biće dodati nakon potvrde vlasnika.',formPrivacy:'Podatke koristimo samo za obradu vašeg upita. Ne unosite osetljive lične podatke.',specNote:'Specifikacije se razlikuju po modelu. Konačne vrednosti i uslove garancije potvrđujemo uz izabrani proizvod.',benefitNote:'*Rok ugradnje i kompatibilnost poda potvrđujemo nakon procene prostora i izbora modela.',testimonialsTitle:'DOM JE NAJLEPŠA\nPREPORUKA.',testimonialsEyebrow:'PROSTORI SE MENJAJU. UTISCI OSTAJU.',introScript:'Lepo je kad ne morate\nda birate između.',heroBottom:'LEPOTA KOJA TRAJE. UDOBNOST KOJA SE OSETI.',learn:'Upoznajte SPC i LVT',explore:'ISTRAŽITE',talk:'RAZGOVARAJMO',contactLink:'Kontakt i besplatna procena',footerBottom:'Pažljivo odabrano. Precizno ugrađeno.',privacy:'Privatnost podataka',processEyebrow:'JEDAN TIM. SVAKI KORAK.'};
export const benefits=['Laminat, SPC i LVT','Pomoć pri izboru','Dogovor o ugradnji','Ugradnja 2–3 dana*','Za podno grejanje*'];
export const solutions=[{number:'01',eyebrow:'MANJE BRIGE',title:'KAFA NA PODU?\nSAMO NASTAVITE DAN.',body:'Za razliku od mnogih laminata, SPC ima jezgro otporno na vodu. Prosutu tečnost lako obrišete, a pravilno izvedeni spojevi i priprema podloge ostaju važni za ceo sistem.',image:photos.kitchen,alt:'Svetla kuhinja sa drvenim podom i prirodnim svetlom'},{number:'02',eyebrow:'VIŠE UDOBNOSTI',title:'TOPAO IZGLED.\nMEKŠI RITAM DOMA.',body:'Volite praktičnost keramike, ali želite prijatniji osećaj pod nogama? Vinil donosi izgled drveta, dok odgovarajuća podloga može da ublaži zvuk koraka.',image:photos.detail,alt:'Toplo sunčevo svetlo na drvenom podu'}];
export const productKinds = ['SPC', 'LVT', 'Laminat', 'Višeslojni parket', 'Brodski pod', 'Kompozitni pod'] as const;
export type ProductKind = typeof productKinds[number];
export type Product={id:string;name:string;kind:ProductKind;price?:number|null;priceUnit?:'m²';gallery?:string[];specs?:Record<string,string>;tone:string;room:string;image:string;description:string;position:string;filter:string;thickness:string;dimensions:string;format:string};
const originalProducts:Product[]=[
  {
    "id": "smoked-brown",
    "name": "Smoked Brown",
    "kind": "SPC",
    "tone": "Tamni tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc1.webp",
    "description": "Dimljeni smeđi tonovi sa zlatnim prelazima daju drvenom dezenu dubinu i toplinu.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "spring-grove",
    "name": "Spring Grove",
    "kind": "SPC",
    "tone": "Tamni tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc2.webp",
    "description": "Prigušene sivo-smeđe daske i izražene šare stvaraju mirnu, zemljanu osnovu.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "prime-natural",
    "name": "Prime Natural",
    "kind": "SPC",
    "tone": "Svetli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc3.webp",
    "description": "Svetla, kremasta osnova i nežne drvene linije unose prozračnost u enterijer.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "pale-mist",
    "name": "Pale Mist",
    "kind": "SPC",
    "tone": "Svetli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc4.webp",
    "description": "Meki peščani tonovi sa diskretnim godovima lepo prate svetle zidove i prirodne tkanine.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "monet-mill",
    "name": "Monet Mill",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc5.webp",
    "description": "Uravnotežena bež-siva paleta i sitne drvene šare daju nenametljiv, prirodan izgled.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "burl-premium",
    "name": "Burl Premium",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc6.webp",
    "description": "Zlatna boja drveta i naglašeni čvorovi donose izražajan, rustičan karakter.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "1219 × 228 × 6,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "honey-lumina",
    "name": "Honey Lumina",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc7.webp",
    "description": "Medene nijanse i nežni prelazi između dasaka stvaraju topao i prijatan ambijent.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "1219 × 228 × 5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "golden-glow",
    "name": "Golden Glow",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc8.webp",
    "description": "Zlatno-karamelni ton sa vidljivim godovima ističe lepotu drvenog uzorka.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "1219 × 228 × 5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "chestnut-dusk",
    "name": "Chestnut Dusk",
    "kind": "SPC",
    "tone": "Tamni tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc9.webp",
    "description": "Prigušena kestenjasta nijansa sa sivim podtonom daje prostoru smirenu eleganciju.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "1219 × 228 × 5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "blond-haze",
    "name": "Blond Haze",
    "kind": "SPC",
    "tone": "Svetli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/spc10.webp",
    "description": "Svetli bež ton drveta, sa toplim krem prelazima, donosi lagan vizuelni ritam.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "1219 × 228 × 5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "pearl-sheen",
    "name": "Pearl Sheen",
    "kind": "SPC",
    "tone": "Izgled kamena",
    "room": "Tile · pločica",
    "image": "/dezeni/spc11.webp",
    "description": "Bela mermerna osnova sa sivim žilama daje svetao, prefinjen izgled pločice.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "610 × 305 × 5 mm",
    "format": "Tile · pločica"
  },
  {
    "id": "graphite-state",
    "name": "Graphite State",
    "kind": "SPC",
    "tone": "Izgled kamena",
    "room": "Tile · pločica",
    "image": "/dezeni/spc12.webp",
    "description": "Tamni grafitni dezen sa finom mineralnom teksturom pravi izražajan kontrast svetlom nameštaju.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "610 × 305 × 5 mm",
    "format": "Tile · pločica"
  },
  {
    "id": "concrete-grey",
    "name": "Concrete Grey",
    "kind": "SPC",
    "tone": "Izgled kamena",
    "room": "Tile · pločica",
    "image": "/dezeni/spc13.webp",
    "description": "Srednje siva površina sa izgledom betona unosi jednostavnost savremenog enterijera.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "610 × 305 × 5 mm",
    "format": "Tile · pločica"
  },
  {
    "id": "caramel-travertine",
    "name": "Caramel Travertine",
    "kind": "SPC",
    "tone": "Izgled kamena",
    "room": "Tile · pločica",
    "image": "/dezeni/spc14.webp",
    "description": "Svetle krem i karamelne linije travertina daju kamenom dezenu toplinu i prirodnu slojevitost.",
    "position": "center",
    "filter": "none",
    "thickness": "5 mm",
    "dimensions": "610 × 305 × 5 mm",
    "format": "Tile · pločica"
  },
  {
    "id": "veined-ivory",
    "name": "Veined Ivory",
    "kind": "SPC",
    "tone": "Svetli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc15.webp",
    "description": "Topla boja slonovače i vidljivi godovi prate elegantan raspored riblje kosti.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "soft-dew",
    "name": "Soft Dew",
    "kind": "SPC",
    "tone": "Svetli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc16.webp",
    "description": "Nežne, svetle bež nijanse u ribljoj kosti donose tih, skladan ritam poda.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "serene-caspin",
    "name": "Serene Caspin",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc17.webp",
    "description": "Sivo-bež drveni tonovi i istaknute šare daju ribljoj kosti prirodan, uravnotežen karakter.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "knotty-natural",
    "name": "Knotty Natural",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc18.webp",
    "description": "Medeno drvo sa naglašenim čvorovima pretvara riblju kost u upečatljiv detalj prostora.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "cotton-wood",
    "name": "Cotton Wood",
    "kind": "SPC",
    "tone": "Tamni tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc19.webp",
    "description": "Dublji sivo-smeđi tonovi daju klasičnom slogu riblje kosti savremenu ozbiljnost.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "coastal-driftwood",
    "name": "Coastal Driftwood",
    "kind": "SPC",
    "tone": "Topli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/spc20.webp",
    "description": "Mešavina ispranih smeđih i sivih nijansi podseća na drvo oblikovano vremenom.",
    "position": "center",
    "filter": "none",
    "thickness": "6,5 mm",
    "dimensions": "750 × 150 × 6,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "delicate-vein",
    "name": "Delicate Vein",
    "kind": "LVT",
    "tone": "Svetli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt1.webp",
    "description": "Veoma svetla bež osnova sa delikatnim drvenim linijama daje prostoru vizuelnu lakoću.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "aged-brown",
    "name": "Aged Brown",
    "kind": "LVT",
    "tone": "Tamni tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt2.webp",
    "description": "Tople smeđe i prigušene zlatne nijanse naglašavaju izgled zrelog, patiniranog drveta.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "musgrove-mill",
    "name": "Musgrove Mill",
    "kind": "LVT",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt3.webp",
    "description": "Neutralna bež-siva paleta i sitni godovi stvaraju skladnu osnovu za različite stilove.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "rustic-luminous",
    "name": "Rustic Luminous",
    "kind": "LVT",
    "tone": "Topli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt4.webp",
    "description": "Živahna zlatna nijansa i uočljivi čvorovi donose toplinu rustičnog drveta.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "shimmering-champagne",
    "name": "Shimmering Champagne",
    "kind": "LVT",
    "tone": "Svetli tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt5.webp",
    "description": "Meka nijansa šampanjca sa blagim toplim prelazima unosi svetlost i nežnost.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "wild-camaru",
    "name": "Wild Camaru",
    "kind": "LVT",
    "tone": "Tamni tonovi",
    "room": "Plank · daska",
    "image": "/dezeni/lvt6.webp",
    "description": "Duboki sivo-smeđi tonovi i kontrastne drvene linije stvaraju izražajnu površinu.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "1219 × 228 × 2,5 mm",
    "format": "Plank · daska"
  },
  {
    "id": "artisan-orion",
    "name": "Artisan Orion",
    "kind": "LVT",
    "tone": "Tamni tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt7.webp",
    "description": "Tamna, zemljana paleta u ribljoj kosti daje prostoru dubinu i otmen ritam.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "figured-exquisite",
    "name": "Figured Exquisite",
    "kind": "LVT",
    "tone": "Topli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt8.webp",
    "description": "Zlatni tonovi i izraženi čvorovi ističu svaki segment geometrije riblje kosti.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "libery-bridge",
    "name": "Libery Bridge",
    "kind": "LVT",
    "tone": "Topli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt9.webp",
    "description": "Prigušene prirodne nijanse i raznoliki godovi povezuju klasičan slog sa toplim enterijerom.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "matte-linen",
    "name": "Matte Linen",
    "kind": "LVT",
    "tone": "Svetli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt10.webp",
    "description": "Svetla lanena paleta i nežni drveni prelazi naglašavaju precizne linije riblje kosti.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "mocha-espresso",
    "name": "Mocha Espresso",
    "kind": "LVT",
    "tone": "Tamni tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt11.webp",
    "description": "Topla smeđa sa sivim i karamel prelazima daje ribljoj kosti slojevit, bogat izgled.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  },
  {
    "id": "white-natural",
    "name": "White Natural",
    "kind": "LVT",
    "tone": "Svetli tonovi",
    "room": "Herringbone · riblja kost",
    "image": "/dezeni/lvt12.webp",
    "description": "Blede krem nijanse i suptilne šare u ribljoj kosti donose vedar i prozračan utisak.",
    "position": "center",
    "filter": "none",
    "thickness": "2,5 mm",
    "dimensions": "750 × 150 × 2,5 mm",
    "format": "Herringbone · riblja kost"
  }
];
export const products: Product[] = [...originalProducts.map((product): Product => product.kind !== 'SPC' ? product : {
  ...product,
  price: product.thickness === '6,5 mm' ? 2390 : product.tone === 'Izgled kamena' ? 2190 : 1990,
  priceUnit:'m²',
}), ...additionalFloors as Product[]];
export const volumeDiscountNote = 'Na veće kvadrature mogući su popusti.';

export function productPrice(product: Product) {
  if (product.price === undefined) return '';
  if (product.price === null) return 'Cena na upit';
  return new Intl.NumberFormat('sr-Latn-RS', { maximumFractionDigits: 2 }).format(product.price) + (product.priceUnit ? ' RSD/' + product.priceUnit : ' RSD');
}
export function productSpecs(product: Product) {
  return Object.entries({
    'Vrsta poda': product.kind,
    Format: product.format,
    Debljina: product.thickness,
    Dimenzije: product.dimensions,
    ...product.specs,
  }).filter(([, value]) => value);
}

export const steps=[{time:'PRVI RAZGOVOR',title:'Slušamo vaše ideje.',body:'Razgovaramo o prostoru, navikama, željenom izgledu i budžetu.'},{time:'PRE POČETKA',title:'Merimo. Planiramo.',body:'Proveravamo podlogu, donosimo uzorke i dogovaramo jasnu ponudu.'},{time:'DAN 1 — DAN 3',title:'Precizno ugrađujemo.',body:'Priprema, pažljivo uklapanje dasaka i završne lajsne.'},{time:'VAŠ NOVI POČETAK',title:'Vi uživate.',body:'Zajedno pregledamo izvedene radove i prolazimo savete za održavanje.'}];
export const testimonials=[{initials:'MJ',quote:'Želeli smo topliji izgled dnevne sobe i pod koji lako održavamo. Razlika se oseti čim uđemo.',name:'Milica J.',location:'Stan · Beograd'},{initials:'NP',quote:'Najviše nam je značilo što smo unapred znali svaki korak, od merenja do završnih lajsni.',name:'Nikola P.',location:'Porodični dom · Pančevo'},{initials:'AS',quote:'Uzorak u našem prostoru pomogao nam je da odaberemo pravu nijansu. Upravo ono što nam je trebalo.',name:'Ana S.',location:'Renoviranje · Beograd'}];
export const faqs=[{q:'Gde isporučujete podove?',a:'Podove možete naručiti iz bilo kog mesta u Srbiji. Dostupnost, cenu i trošak isporuke potvrđujemo pre porudžbine.'},{q:'Koliko traje ugradnja?',a:'U mnogim stambenim prostorima ugradnja traje 2–3 radna dana. Tačan rok zavisi od kvadrature, stanja podloge, složenosti rasporeda i završnih radova. Potvrđujemo ga nakon pregleda prostora.'},{q:'Da li je SPC vodootporan?',a:'SPC jezgro je otporno na vodu. To ne znači da je ceo pod hidroizolacija: spojevi, ivice i podloga moraju biti pravilno izvedeni. Prosutu vodu treba ukloniti, a za vlažne prostorije proveriti uputstvo proizvođača.'},{q:'Može li preko starog poda?',a:'Često može, ako je postojeća podloga čvrsta, ravna, suva i stabilna. Preko mekanih obloga ili oštećenog poda obično je potrebna dodatna priprema. Procenu dajemo nakon pregleda.'},{q:'Kakva je garancija?',a:'Garancija na proizvod zavisi od proizvođača i odabranog modela, dok uslove za izvedene radove definišemo ponudom. Pre kupovine dobijate konkretne uslove i uputstvo za održavanje.'},{q:'Kolika je cena po m²?',a:'Cena zavisi od kolekcije, kvadrature, pripreme podloge, lajsni i načina ugradnje. Pošaljite podatke o prostoru da bismo pripremili preciznu ponudu, bez nagađanja.'},{q:'Gde radite ugradnju i od koje kvadrature?',a:service.installation},{q:'Da li je pogodno za podno grejanje?',a:'Mnogi SPC i LVT modeli jesu, uz ograničenja temperature i toplotnog otpora iz uputstva proizvođača. Proveravamo kompatibilnost konkretnog poda i sistema pre ugradnje.'}];
faqs.unshift(
  {q:'Kolika je cena SPC poda po m²?',a:'SPC daske od 5 mm iz osnovne kolekcije su 1.990 RSD/m². SPC pločice u dezenu mermera, travertina i betona su 2.190 RSD/m². SPC od 6,5 mm je 2.390 RSD/m². To su cene materijala, a ugradnju i isporuku potvrđujemo posebno.'},
  {q:'Koja je razlika između SPC-a i LVT-a?',a:'SPC ima kruto jezgro. LVT je vinilna podna obloga koja može biti fleksibilna i imati različit sistem ugradnje. Proverite sastav i sistem montaže izabranog modela.'},
  {q:'Da li su parket i dekor hrasta isto?',a:'Parket ima površinu od pravog drveta. Dekor hrasta na SPC-u, LVT-u ili laminatu imitira izgled drveta. Izgled uzorka i specifikaciju pogledajte na stranici proizvoda.'},
  {q:'Kako da izračunam potrebnu količinu poda?',a:'Izmerite prostorije, saberite površine i javite da li birate ravno slaganje, riblju kost ili ševron. Dodatnu količinu zbog sečenja i broj punih pakovanja potvrđujemo za izabrani model i raspored prostorije.'},
  {q:'Da li se plaća preko sajta?',a:'Plaćanje je pouzećem. Pre slanja potvrđujemo dostupnost, cenu, trošak i način isporuke.'},
);
export const gallery=[{image:photos.hero,title:'Mesto za spore nedelje',room:'Dnevna soba'},{image:photos.kitchen,title:'Svetlo, od jutra do večeri',room:'Kuhinja'},{image:photos.bedroom,title:'Mir počinje ovde',room:'Spavaća soba'},{image:photos.detail,title:'Lepota u svakom detalju',room:'Detalji'}];
export const labels={all:'Svi dezeni',type:'Vrsta poda',tone:'Ton i izgled',room:'Prostorija',allRooms:'Sve prostorije',reset:'Poništi filtere',empty:'Nema dezena za izabranu kombinaciju.',name:'Ime i prezime',phone:'Telefon',email:'Imejl',city:'Grad / adresa',space:'Tip prostora',area:'Površina (m²)',message:'Poruka / napomena',upload:'Fotografije prostora (opciono)',uploadHint:'Do 3 JPG, PNG ili WebP fotografije, najviše 5 MB po fotografiji.',samplePrefix:'Zainteresovan/a sam za uzorak: ',menu:'Otvori meni',closeMenu:'Zatvori meni',quote:'Zatraži procenu',specs:'Detalji proizvoda',thickness:'Debljina',wear:'Klasa upotrebe',format:'Format daske',warranty:'Garancija',confirmed:'Prema odabranom modelu',layers:['Zaštitni sloj','Dekorativni sloj','Stabilno jezgro','Podloga / apsorbujući sloj'],related:'U sličnom tonu',collection:'Pogledajte sve dezene',installation:'Više o ugradnji',faq:'Sva pitanja i odgovori',optional:'opciono',skip:'Preskoči na sadržaj',logo:'Velur Podovi — početna',navigation:'Glavna navigacija',heroAlt:'Topao dnevni boravak sa drvenim podom, velikim prozorima i svetlom sofom',more:'Saznajte više',illustration:'Uzorak dezena',sampleCode:'Broj upita',newQuote:'Pošalji novi upit'};
export const pages={installation:{eyebrow:'STRUČNA UGRADNJA',title:'UGRADNJA LAMINATA, SPC I LVT PODOVA\nBEOGRAD I PANČEVO.',body:service.installation,includedTitle:'ŠTA DOGOVARAMO PRE POČETKA',included:['Pregled i merenje prostora','Procenu ravnosti i vlažnosti podloge','Izbor poda, smera polaganja i završnih profila','Ponudu sa jasno navedenim materijalom i radovima','Dogovoreni rok i savete za održavanje'],checkTitle:'MALA PRIPREMA.\nVELIKA RAZLIKA.',check:['Oslobodite prostor od nameštaja i lomljivih predmeta.','Obezbedite pristup prostoru i električnoj energiji.','Prijavite podno grejanje i eventualne probleme sa vlagom.','Pripremu i aklimatizaciju materijala uskladite sa uputstvom proizvođača.'],note:'Referentna fotografija ugradnje laminata prikazuje zanatski proces. Konkretan način ugradnje SPC/LVT poda zavisi od izabranog sistema.'},about:{eyebrow:'O NAMA',title:'VERUJEMO U\nDOBRU OSNOVU.',body:'Pod nije samo površina. Na njemu odrastamo, okupljamo se i pravimo planove. Zato mu pristupamo sa pažnjom koju dom zaslužuje.',storyTitle:'OD PRVOG UZORKA\nDO VAŠEG DOMA.',story:'Velur Podovi okuplja prodaju i ugradnju laminata, SPC i LVT podova na jednom mestu. Želimo da izbor novog poda bude razumljiv: da znate šta birate, zašto odgovara vašem prostoru i kako će izgledati svaki korak ugradnje.',values:[['Iskren savet.','Ne odgovara svaki pod svakom prostoru. Počinjemo razgovorom o tome kako zaista živite.'],['Oko za detalj.','Smer dasaka, prelazi i završne lajsne čine razliku između postavljenog i pažljivo izvedenog poda.'],['Jasan dogovor.','Materijal, obim radova i rokovi imaju svoje mesto u ponudi. Dobar rezultat počinje dobrim planom.']]},gallery:{eyebrow:'GALERIJA INSPIRACIJE',title:'PROSTORI KOJI\nSE OSEĆAJU KAO DOM.',body:'Prirodno svetlo, pažljivo birani tonovi i pod koji povezuje sve ostalo.'},faq:{eyebrow:'DOBRO JE ZNATI',title:'PRAVA PITANJA.\nJASNI ODGOVORI.',body:'Sve što želite da znate pre izbora poda. Za posebnosti vašeg prostora, tu smo da razgovaramo.'}};

export const ui={
  "allKinds": "Sve",
  "designs": "dezena",
  "crossSection": "Shematski presek slojeva poda",
  "beforeInstallation": "PRE DOLASKA MAJSTORA",
  "materialsEyebrow": "ZAŠTO SPC I LVT",
  "materialsTitle": "PRAKTIČNOST,\nSA TOPLINOM.",
  "materialsBody": "Tražimo ravnotežu izgleda, udobnosti i održavanja. SPC i LVT nude širok izbor dezena i praktičnu osnovu za svakodnevni život, uz pažljiv izbor za svaki prostor.",
  "previous": "Prethodna fotografija",
  "next": "Sledeća fotografija",
  "faqScript": "Bez nedoumica.",
  "faqPrompt": "Ne nalazite odgovor na svoje pitanje?",
  "writeUs": "Pišite nam",
  "quoteEyebrow": "BESPLATNA PROCENA",
  "contactEyebrow": "KONTAKT",
  "areaTitle": "BLIZU VAŠEG\nNOVOG POČETKA.",
  "otherLocations": "Za veće projekte van Beograda i Pančeva pošaljite grad i kvadraturu.",
  "spaces": [
    "Stan",
    "Kuća",
    "Poslovni prostor",
    "Drugo"
  ],
  "notFoundTitle": "OVA STRANICA\nNIJE TU.",
  "notFoundBody": "Vratimo se na dobru osnovu.",
  "home": "Početna strana"
};

export const installationShowcase={
  "title": "Naše Ugradnje",
  "eyebrow": "OD PAŽLJIVOG RADA DO OSEĆAJA DOMA",
  "script": "Detalji koji ostaju.",
  "description": "Od prve daske do prostora u kojem se živi. Pogledajte podove, spojeve i završne detalje izbliza.",
  "hint": "Svaka slika se otvara u celosti. Bez skrivenih detalja.",
  "cta": "Razgovarajmo o vašem prostoru",
  "open": "Otvori sliku",
  "close": "Zatvori prikaz",
  "previous": "Prethodna slika",
  "next": "Sledeća slika",
  "original": "Puna rezolucija",
  "pause": "Pauziraj pokretnu traku",
  "play": "Pokreni pokretnu traku",
  "ribbon": [
    "LEPOTA U SVAKOM KORAKU",
    "Za osećaj doma.",
    "PAŽLJIVO ODABRANO. PRECIZNO UGRAĐENO.",
    "Detalji koji ostaju."
  ],
  "images": [
    {
      "src": "/ugradnje/ugradnja-03.webp",
      "title": "Svetlost na hrastu",
      "caption": "Dnevni boravak · topao drveni dezen",
      "alt": "Dnevni boravak sa svetlom sofom i hrastovim podom obasjanim suncem",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-08.webp",
      "title": "Mir, od poda naviše",
      "caption": "Spavaća soba · prirodni tonovi",
      "alt": "Spavaća soba sa drvenim podom u toplom večernjem svetlu",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-06.webp",
      "title": "Svetlija svakodnevica",
      "caption": "Kuhinja · izgled mermera",
      "alt": "Svetla kuhinja sa belim podom sa mermernim dezenom",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-04.webp",
      "title": "Dobar prvi utisak",
      "caption": "Hodnik · tamni drveni ton",
      "alt": "Završen hodnik sa tamnim drvenim podom i belim lajsnama",
      "width": 1254,
      "height": 1254
    },
    {
      "src": "/ugradnje/ugradnja-01.webp",
      "title": "Daska po daska",
      "caption": "Ugradnja · drveni dezen",
      "alt": "Postavljanje drvenog dezena poda sa vidljivim alatom i pripremljenim daskama",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-02.webp",
      "title": "Pažnja ispod površine",
      "caption": "Ugradnja · izgled kamena",
      "alt": "Postavljanje svetlog mermernog dezena sa prikazom pripremljene podloge",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-07.webp",
      "title": "Preciznost u svakom spoju",
      "caption": "Ugradnja · završni detalji",
      "alt": "Majstor postavlja drvene podne daske uz veliki prozor",
      "width": 941,
      "height": 1672
    },
    {
      "src": "/ugradnje/ugradnja-05.webp",
      "title": "Sklad kroz ceo prostor",
      "caption": "Hodnik · detalj završne obrade",
      "alt": "Drveni pod kroz hodnik i pažljivo izvedeni prelazi između prostorija",
      "width": 941,
      "height": 1672
    }
  ]
};
