import {products} from './content';

export const stairPath = '/spc-gazista';
const decorIds = ['smoked-brown', 'spring-grove', 'prime-natural', 'pale-mist', 'monet-mill', 'burl-premium'];
export const stairDecors = products.filter(product => decorIds.includes(product.id));

export const stairGuides = [
  {
    slug: 'beograd',
    title: 'SPC gazišta za stepenice u Beogradu',
    description: 'SPC gazišta za obnovu unutrašnjih stepenica u Beogradu. Pošaljite broj stepenika, mere i fotografije za ponudu i dogovor o ugradnji.',
    sections: [
      ['Renoviranje stepeništa u stanu ili kući', 'Pošaljite fotografiju celog stepeništa, prednje ivice i podesta. Navedite naselje i sprat, kao i da li je stepenište ravno ili ima zaokret. Tako možemo da procenimo obim pripreme i pristup za dopremu.'],
      ['Usklađivanje stepenica sa podom', 'Ako SPC već imate, pošaljite naziv dezena. Gazišta su dostupna u šest dezena iz naše prvobitne kolekcije SPC dasaka od 6,5 mm.'],
    ],
  },
  {
    slug: 'pancevo',
    title: 'SPC gazišta za stepenište u Pančevu',
    description: 'SPC gazišta za stepeništa u Pančevu. Proverite dimenzije, izbor dezena i kako se dogovaraju pregled podloge i ugradnja.',
    sections: [
      ['Šta proveravamo na postojećim stepenicama', 'Za stepenice od betona ili sa starom keramikom važno je da proverimo stabilnost i ravnost svakog gazišta. Pošaljite krupan kadar oštećenja, labavih pločica ili istrošenih ivica ako ih ima.'],
      ['Podaci za ponudu u Pančevu', 'Navedite lokaciju, broj stepenika, njihove širine i dubine, kao i da li želite da se obradi i podest. Označite stepenike koji imaju drugačiji oblik ili meru.'],
    ],
  },
  {
    slug: 'preko-keramike-i-betona',
    title: 'SPC gazišta preko keramike i betona',
    description: 'Kada postojeća keramika ili beton mogu ostati ispod SPC gazišta i šta monter proverava pre ugradnje.',
    sections: [
      ['Kada postojeća obloga može ostati', 'Stabilna, čista, suva i ravna podloga može se razmatrati za oblaganje. Labave pločice, mrvljenje betona i oštećene ivice zahtevaju pregled i pripremu. Monter može da prilagodi površinu kada je to izvodljivo.'],
      ['Šta izmeriti pre naručivanja', 'Izmerite svaki stepenik, posebno prvi, poslednji i one u okretu. Obratite pažnju na prelaze prema podestu i susednom podu. Monter proverava kako dodatna debljina utiče na visine stepenika.'],
    ],
  },
  {
    slug: 'za-dom',
    title: 'SPC gazišta za unutrašnje stepenice u domu',
    description: 'Kako odabrati dezen SPC gazišta i uskladiti stepenište sa podom i podestom u kući ili stanu.',
    sections: [
      ['Izbor nijanse uz postojeći pod', 'Uporedite uzorak na stepeništu po dnevnom i veštačkom svetlu. Ako ste već izabrali pod iz iste kolekcije, uzmite u obzir i boju čela stepenika i završetak podesta.'],
      ['Ravno stepenište i stepenice u okretu', 'Izmerite širinu i dubinu svakog koraka. Kod zaokreta pošaljite fotografiju odozgo i skicu mera da možemo da proverimo da li fabrički format odgovara.'],
    ],
  },
  {
    slug: 'za-zgrade-i-poslovne-prostore',
    title: 'SPC gazišta za zgrade i poslovne prostore',
    description: 'Šta proveriti pre izbora SPC gazišta za zajedničko stepenište ili poslovni objekat, od prometa do uslova ugradnje.',
    sections: [
      ['Procena namene stepeništa', 'Navedite tip objekta, koliko se stepenište koristi i da li je zajednički prolaz ili evakuacioni put. Pogodnost obloge zavisi od dokumentacije proizvoda i zahteva konkretnog objekta.'],
      ['Planiranje radova u prostoru koji se koristi', 'Uz mere i fotografije pošaljite broj spratova, informacije o pristupu i termine kada je moguće raditi. Kod zajedničkog stepeništa uskladite plan sa upravnikom ili odgovornim licem.'],
    ],
  },
];

export const stairPaths = [stairPath, ...stairGuides.map(guide => stairPath + '/' + guide.slug)];
