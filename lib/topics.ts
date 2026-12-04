import {serviceGuides} from './service-guides';
import {floorGuides} from './floor-guides';
export type Topic={slug:string;title:string;description:string;intro:string;kind?:string;serviceArea?:string;examples?:string[];featuredLimit?:number;photo?:string;photoAlt?:string;related?:string[];sections:string[][];faqs:string[][]};
export const topics:Topic[]=[
  ...floorGuides,
  ...serviceGuides,
  {
    "slug": "spc-podovi",
    "title": "SPC podovi u Beogradu i Pančevu",
    "description": "SPC daske, pločice i riblja kost. Pogledajte dezene, dimenzije i cene po m². Dostava širom Srbije, ugradnja u Beogradu i Pančevu.",
    "intro": "Osnovna SPC kolekcija obuhvata daske u imitaciji drveta od 5 i 6,5 mm, pločice od 5 mm i riblju kost od 6,5 mm. Dimenzije i cene dodatnih modela navedene su uz svaki dezen. Isporuka je dostupna širom Srbije. Ugradnja preko 15 m² prvenstveno je dostupna u Beogradu i Pančevu.",
    "kind": "SPC",
    "sections": [
      [
        "SPC daske od 5 mm",
        "Blond Haze, Honey Lumina, Golden Glow i Chestnut Dusk imaju dimenzije 1219 × 228 × 5 mm. Izbor između njih je pre svega izbor nijanse: od svetlih krem tonova do dublje kestenjaste osnove. Pogledajte uzorke uz boju vrata i nameštaja, a završnu odluku donesite na fizičkom uzorku."
      ],
      [
        "SPC daske od 6,5 mm",
        "Prime Natural, Pale Mist, Burl Premium, Smoked Brown, Monet Mill i Spring Grove imaju dimenzije 1219 × 228 × 6,5 mm. Ukupna debljina je važna za uklapanje visine poda uz vrata i susedne obloge. Sama debljina nije podatak o klasi habanja ili garanciji; te karakteristike proveravamo za odabrani model."
      ],
      [
        "Pločice sa izgledom kamena",
        "Graphite State, Caramel Travertine, Pearl Sheen i Concrete Grey dolaze u formatu 610 × 305 × 5 mm. Pearl Sheen ima belu osnovu sa sivim žilama, dok Graphite State daje tamniji mineralni izgled. Concrete Grey i Caramel Travertine nude sive, odnosno svetle krem tonove."
      ],
      [
        "Riblja kost u SPC kolekciji",
        "Soft Dew, Veined Ivory, Knotty Natural, Coastal Driftwood, Serene Caspin i Cotton Wood imaju format 750 × 150 × 6,5 mm. Za ovaj slog dogovaramo orijentaciju šare i količinu prema stvarnom rasporedu prostorije."
      ],
      [
        "Kupovina i ugradnja SPC poda",
        "Za ponudu pošaljite naziv dezena, kvadraturu i grad. Ako želite ugradnju, napišite koja obloga je trenutno na podu i da li postoje razlike u visini. Termin, pripremu podloge i završne detalje potvrđujemo nakon procene. Plaćanje robe je pouzećem, uz prethodni dogovor o ceni i isporuci."
      ]
    ],
    "faqs": [
      [
        "Koliko SPC dezena ima u ponudi?",
        "Ukupno 20: četiri daske od 5 mm, šest dasaka od 6,5 mm, četiri pločice od 5 mm i šest dezena riblje kosti od 6,5 mm."
      ],
      [
        "Da li su cena poda i ugradnja ista stavka?",
        "Ne. U ponudi treba razlikovati materijal, pripremu podloge, ugradnju, završne elemente i isporuku. Tražite obračun za svoj prostor."
      ]
    ]
  },
  {
    "slug": "lvt-podovi",
    "title": "LVT podovi u Beogradu i Pančevu",
    "description": "Uporedite LVT daske, riblju kost i ševron. Pogledajte dimenzije, nijanse i cene. Dostava širom Srbije.",
    "intro": "LVT kolekcija obuhvata daske, riblju kost i ševron. Za svaki dezen proverite dimenzije i da li se postavlja klik sistemom ili lepljenjem prema uputstvu proizvođača. Isporuka je dostupna širom Srbije. Ugradnja preko 15 m² prvenstveno je dostupna u Beogradu i Pančevu.",
    "kind": "LVT",
    "sections": [
      [
        "LVT daske: šest drvenih dezena",
        "Delicate Vein, Shimmering Champagne, Rustic Luminous, Aged Brown, Musgrove Mill i Wild Camaru imaju dimenzije 1219 × 228 × 2,5 mm. Delicate Vein i Shimmering Champagne daju svetliju osnovu; Aged Brown i Wild Camaru imaju dublje tonove. Rustic Luminous naglašava zlatne nijanse i čvorove, dok Musgrove Mill povezuje bež i sive tonove."
      ],
      [
        "LVT riblja kost od 2,5 mm",
        "White Natural, Matte Linen, Figured Exquisite, Mocha Espresso, Libery Bridge i Artisan Orion imaju dimenzije 750 × 150 × 2,5 mm. Sve su deo LVT ponude, iako izgledom podsećaju na drvene podove. Naziv riblja kost opisuje slog, a ne materijal od kojeg je pod napravljen."
      ],
      [
        "Šta proveriti pre izbora LVT poda",
        "Prilikom dogovora proveravamo stanje i visinu podloge, prelaze ka drugim prostorijama i predviđen način ugradnje konkretnog proizvoda. Debljina od 2,5 mm opisuje samu oblogu; potrebna priprema podloge može uticati na ukupnu visinu i cenu radova."
      ],
      [
        "Od uzorka do porudžbine",
        "Prvo uporedite nekoliko nijansi sa svojim nameštajem i osvetljenjem. Zatim pošaljite tačan naziv modela, kvadraturu i adresu isporuke. Ako je potrebna i ugradnja, dodajte fotografije prostora ili zatražite procenu. Pre potvrde porudžbine dogovaramo dostupnost, cenu i isporuku."
      ]
    ],
    "faqs": [
      [
        "Da li svi LVT modeli imaju istu debljinu?",
        "U ovoj ponudi svi LVT modeli imaju 2,5 mm. Daske su 1219 × 228 mm, a riblja kost 750 × 150 mm."
      ],
      [
        "Mogu li da poručim LVT bez ugradnje?",
        "Da. U formularu izaberite „Samo kupovina poda“, unesite količinu i pošaljite porudžbinu mejlom."
      ]
    ]
  },
  {
    "slug": "vinil-riblja-kost",
    "photo": "/inspiracija/riblja-kost.webp",
    "photoAlt": "Inspiracija za tamniji pod u slogu riblje kosti",
    "title": "Vinil riblja kost — SPC i LVT dezeni",
    "description": "Uporedite SPC riblju kost 750 × 150 × 6,5 mm i LVT riblju kost 750 × 150 × 2,5 mm. Dvanaest dezena i dogovor o ugradnji.",
    "intro": "Riblja kost je način slaganja poda. U ponudi Velur Podova nalazi se 12 vinilnih dezena za ovaj izgled: šest SPC modela od 6,5 mm i šest LVT modela od 2,5 mm. Oba formata imaju dužinu 750 mm i širinu 150 mm.",
    "kind": "Herringbone",
    "sections": [
      [
        "SPC riblja kost: dezeni i dimenzije",
        "SPC modele Soft Dew, Veined Ivory, Knotty Natural, Coastal Driftwood, Serene Caspin i Cotton Wood birate u dimenzijama 750 × 150 × 6,5 mm. Svetle varijante ističu mirniji ritam, dok izraženije drvene šare naglašavaju geometriju poda."
      ],
      [
        "LVT riblja kost: tanja obloga u istom slogu",
        "White Natural, Matte Linen, Figured Exquisite, Mocha Espresso, Libery Bridge i Artisan Orion su LVT modeli dimenzija 750 × 150 × 2,5 mm. Ako usklađujete više prostorija, proverite i završnu visinu poda posle pripreme podloge."
      ],
      [
        "Planiranje smera i količine",
        "Pre porudžbine potrebno je znati oblik prostorije, položaj vrata i smer u kojem želite da šara vodi pogled. Potrebna količina zavisi od stvarnog plana polaganja i sečenja; ne dodajemo isti procenat rezerve svakom prostoru. Kvadraturu i raspored pošaljite zajedno kako bismo dogovorili količinu."
      ],
      [
        "Da li je ovo parket?",
        "Ovi proizvodi su SPC i LVT vinilni podovi sa drvenim dezenom, a ne pravi drveni parket. Ako tražite izgled parketa u ribljoj kosti, možete uporediti ovu kolekciju. Materijal i način održavanja ipak treba birati prema konkretnom proizvodu."
      ]
    ],
    "faqs": [
      [
        "Koja je razlika između SPC i LVT riblje kosti iz ponude?",
        "Potvrđena razlika u formatu je debljina: SPC 6,5 mm, LVT 2,5 mm. Oba imaju 750 × 150 mm. Ostale tehničke karakteristike proveravaju se za izabrani model."
      ],
      [
        "Da li ugrađujete riblju kost u Beogradu i Pančevu?",
        "Ugradnju SPC i LVT podova u ovom slogu dogovaramo nakon procene prostora, podloge i količine."
      ]
    ]
  },
  {
    "slug": "cena-vinilnih-podova",
    "title": "Cena SPC i LVT podova sa ugradnjom",
    "description": "Šta ulazi u cenu vinilnog poda: izabrani SPC/LVT model, kvadratura, priprema podloge, ugradnja, lajsne i isporuka. Zatražite konkretnu ponudu.",
    "intro": "Ukupna cena novog SPC ili LVT poda zavisi od izabranog modela, količine i stanja podloge. Osnovna SPC kolekcija: daske 5 mm 1.990 RSD/m², kameni dezeni 5 mm 2.190 RSD/m², SPC 6,5 mm 2.390 RSD/m². Ugradnja i isporuka se obračunavaju u ponudi. Za tačnu ponudu javite naziv dezena, kvadraturu i lokaciju.",
    "sections": [
      [
        "Materijal: model i potrebna količina",
        "SPC ponuda obuhvata daske od 5 i 6,5 mm, pločice od 5 mm i riblju kost od 6,5 mm. LVT daske i riblja kost su debljine 2,5 mm. Pri poređenju ponuda proverite da li se odnose na isti model, format i količinu. Dostupnost i cenu potvrđujemo pre porudžbine."
      ],
      [
        "Priprema podloge i radovi",
        "Neravnine, oštećenja i postojeća obloga mogu promeniti obim pripreme. Pre dogovora o radovima pošaljite fotografije i navedite šta je sada na podu. Konačan obim radova ne utvrđuje se samo prema površini stana."
      ],
      [
        "Završni elementi i isporuka",
        "U ponudi proverite šta je dogovoreno za lajsne, prelaze, završne profile i dostavu. Ove stavke ne treba podrazumevati u ceni po kvadratu. Napišite grad i adresu, kao i da li želite samo materijal ili i ugradnju."
      ],
      [
        "Podaci za precizniju ponudu",
        "Pošaljite: naziv modela, približnu površinu u m², oblik prostorije, trenutnu podnu oblogu, grad i željeni rok. Ako postoji podno grejanje ili visinska razlika ka susednoj prostoriji, navedite i to. Ovi podaci pomažu da razgovor bude konkretniji."
      ],
      [
        "Plaćanje i potvrda",
        "Plaćanje robe je pouzećem. Pre potvrde dogovaramo tačan iznos, dostupnost, trošak i termin isporuke. Formular trenutno priprema mejl; porudžbina nije poslata dok kupac ne izabere „Pošalji“ u svojoj mejl aplikaciji."
      ]
    ],
    "faqs": [
      [
        "Zašto nema jedne cene za pod i ugradnju?",
        "Jer model, potrebna količina, priprema podloge i završni radovi nisu isti za svaki prostor. Konkretna ponuda razdvaja ove stavke."
      ],
      [
        "Šta da pošaljem ako još nisam izabrao dezen?",
        "Napišite kvadraturu, grad, željeni izgled i da li vam treba ugradnja. Možemo prvo proći kroz kolekciju."
      ]
    ]
  },
  {
    "slug": "podrucje-rada",
    "title": "Ugradnja podova u Beogradu i Pančevu — laminat, SPC i LVT",
    "description": "Dostava širom Srbije. Ugradnja preko 15 m² u Beogradu i Pančevu i veći projekti drugde po dogovoru. Pošaljite kvadraturu i lokaciju za dogovor i ponudu.",
    "intro": "Podove dostavljamo širom Srbije. Ugradnju radimo za površine preko 15 m², prvenstveno u Beogradu i Pančevu. Za dogovor o materijalu i radovima pozovite 061 204 4677 ili pišite na podovivelur@gmail.com.",
    "sections": [
      [
        "Ugradnja podova u Beogradu",
        "Uz upit navedite deo grada i adresu objekta kako bismo dogovorili dolazak ili isporuku. Za ugradnju su korisni podaci o postojećoj podlozi, fotografije prostorije i željeni rok. Dolazak i termin potvrđujemo dogovorom; ne pretpostavljajte dostupnost za konkretan datum."
      ],
      [
        "Ugradnja podova u Pančevu",
        "Postupak počinje izborom modela i količine. Ako uz materijal želite postavljanje poda, pošaljite fotografije i stanje podloge. Ponuda za vaš prostor obuhvata dogovoreni materijal, radove i završne detalje."
      ],
      [
        "Okolina i druge lokacije",
        "Dostava je dostupna širom Srbije. Za ugradnju na većem projektu van Beograda ili Pančeva pošaljite mesto i kvadraturu radi dogovora o dolasku i terminu."
      ],
      [
        "Kako izgleda dogovor",
        "Izaberite laminat ili SPC/LVT pod, pošaljite kvadraturu i lokaciju. Napišite da li želite samo kupovinu ili i ugradnju, kakva je trenutna podloga i da li postoje podno grejanje ili razlike u visini. Pre potvrde dogovaramo cenu, obim pripreme, završne elemente, isporuku i termin."
      ]
    ],
    "faqs": [
      [
        "Mogu li prvo da se posavetujem telefonom?",
        "Da. Pozovite 061 204 4677 i pripremite približnu kvadraturu, grad i informaciju o postojećem podu."
      ],
      [
        "Da li je poseta ili isporuka automatski potvrđena slanjem upita?",
        "Ne. Termin, dostupnost i uslove potvrđujemo u razgovoru pre porudžbine."
      ],
      [
        "Koje vrste podova prodajete i ugrađujete?",
        "Laminat i SPC/LVT vinilne podove. U katalogu su 32 SPC/LVT dezena, a izbor laminata dogovaramo direktno."
      ]
    ]
  },
  {
    "slug": "vodic-za-izbor-poda",
    "title": "Kako izabrati SPC ili LVT vinilni pod",
    "description": "Praktičan vodič kroz Velur ponudu: SPC i LVT, debljine, drveni i kameni dezeni, riblja kost, potrebna količina i pitanja pre ugradnje.",
    "intro": "Najlakši izbor poda počinje sa tri podatka: kakav izgled želite, kolika je površina i kakva je postojeća podloga. U Velur ponudi zatim uporedite SPC modele od 5 ili 6,5 mm i LVT modele od 2,5 mm.",
    "sections": [
      [
        "Prvo format, zatim nijansa",
        "Plank znači daska, Tile pločica, a Herringbone riblja kost. SPC daske su 1219 × 228 mm; SPC pločice 610 × 305 mm. LVT daske su 1219 × 228 mm. Riblja kost u obe kolekcije ima format 750 × 150 mm. Birajte format prema izgledu koji želite, a tehničku pogodnost potvrdite za konkretan prostor."
      ],
      [
        "Uporedite završnu visinu poda",
        "Debljina obloge iz kataloga ne govori sama po sebi koliko će biti podignut gotov pod. Važni su priprema podloge i predviđen sistem ugradnje. Pre izbora proverite vrata, pragove i prelaze ka susednim prostorijama. Ne zaključujte o izdržljivosti ili garanciji samo iz debljine."
      ],
      [
        "Proverite boju na uzorku",
        "Svetlo, ekran i okolni nameštaj utiču na doživljaj nijanse. Na primer, Pearl Sheen ima svetlu mermernu osnovu, dok Smoked Brown ima dublje drvene tonove. Uporedite uži izbor u svom prostoru i pri dnevnom i pri večernjem osvetljenju."
      ],
      [
        "Pripremite mere za ponudu",
        "Pošaljite dužinu i širinu prostorije ili poznatu kvadraturu, uz napomenu o nišama i prelazima. Za riblju kost dodajte raspored i željeni smer šare. Potrebnu količinu i rezervu dogovaramo prema planu polaganja."
      ],
      [
        "Pitanja koja treba postaviti pre ugradnje",
        "Da li je podloga odgovarajuća? Koji radovi pripreme ulaze u ponudu? Da li se dodaju lajsne i prelazi? Koja su uputstva proizvođača za održavanje, grejanje i garanciju? Potvrđeni odgovori vrede više od opšte tvrdnje da je svaki vinil pogodan za sve uslove."
      ],
      [
        "Vinil sa izgledom drveta nije drveni parket",
        "SPC i LVT u ovoj ponudi imaju drvene ili kamene dezene. Ako vam je važan pravi drveni materijal, jasno ga razlikujte od vinila pri izboru. Riblja kost se odnosi na raspored elemenata i sama po sebi ne znači da kupujete parket."
      ]
    ],
    "faqs": [
      [
        "Da li je deblji pod uvek bolji izbor?",
        "Ne može se zaključiti samo po debljini. Treba proveriti konkretan proizvod, podlogu, završnu visinu i predviđenu upotrebu."
      ],
      [
        "Koju informaciju da proverim za podno grejanje?",
        "Tražite potvrdu kompatibilnosti izabranog modela i sistema ugradnje sa konkretnim grejanjem, prema dokumentaciji proizvođača."
      ]
    ]
  },
  {
    "slug": "laminat",
    "kind": "Laminat",
    "title": "Laminat — prodaja i ugradnja u Beogradu i Pančevu",
    "description": "Velur Podovi: dostava laminata širom Srbije i ugradnja preko 15 m² u Beogradu i Pančevu. Dogovor o modelu, količini, pripremi podloge, lajsnama i ceni. 061 204 4677.",
    "intro": "Velur Podovi dostavlja laminat širom Srbije. Ugradnja preko 15 m² dostupna je prvenstveno u Beogradu i Pančevu. Za ponudu pošaljite kvadraturu, lokaciju i željeni izgled poda. Model, dostupnost, cenu materijala i obim ugradnje potvrđujemo dogovorom.",
    "sections": [
      [
        "Prodaja laminata: kako odabrati model",
        "Pri izboru laminata uporedite nijansu, format, ukupnu debljinu i karakteristike iz deklaracije konkretnog proizvoda. Naziv „laminat“ sam po sebi ne govori o otpornosti na vlagu, klasi upotrebe ili uslovima garancije. Pošaljite primer izgleda koji želite, a dostupne modele i specifikacije proverićemo pre ponude."
      ],
      [
        "Ugradnja laminata u Beogradu",
        "Za radove u Beogradu pošaljite adresu ili deo grada, kvadraturu i fotografije postojećeg poda. Navedite da li je prostor prazan, koje obloge ostaju u susednim prostorijama i postoje li pragovi ili visinske razlike. Na osnovu procene dogovaramo pripremu podloge, postavljanje laminata i završne elemente."
      ],
      [
        "Ugradnja laminata u Pančevu",
        "Za prostor u Pančevu javite da li kupujete laminat uz ugradnju ili već imate materijal. Ako ste ga već kupili, pošaljite naziv i uputstvo proizvođača da proverimo predviđeni sistem postavljanja. Termin i radove potvrđujemo nakon dogovora o prostoru i materijalu."
      ],
      [
        "Priprema podloge, podloga ispod laminata i lajsne",
        "Pre postavljanja treba proveriti da li je osnova odgovarajuća za izabrani laminat. Vrsta podloge, potrebni razmaci, prelazi i način završne obrade usklađuju se sa uputstvom konkretnog proizvođača. Ne dodajemo automatski isti sloj ispod svakog poda i ne obećavamo ugradnju preko postojeće obloge bez procene."
      ],
      [
        "Cena laminata sa ugradnjom",
        "Za ukupnu cenu odvojeno dogovaramo materijal, potrebnu količinu, pripremu podloge, radove, lajsne, prelaze i isporuku. Cena po m² iz drugog oglasa nije nužno cena istog modela ili iste usluge. Preciznija ponuda počinje nazivom modela ili željenim izgledom, površinom i fotografijama prostora."
      ],
      [
        "Laminat, SPC ili LVT?",
        "Ako se još dvoumite, uporedite konkretne proizvode i uslove u prostoriji. U našem online katalogu su trenutno prikazana 32 SPC i LVT dezena; oni nisu laminat. Za laminate nam pošaljite upit kako bismo potvrdili izbor i dostupnost."
      ]
    ],
    "faqs": [
      [
        "Da li Velur Podovi prodaje i ugrađuje laminat?",
        "Da. Laminat šaljemo širom Srbije. Ugradnju preko 15 m² dogovaramo prvenstveno za Beograd i Pančevo. Telefon je 061 204 4677."
      ],
      [
        "Gde mogu da vidim dezene laminata?",
        "Ponudu laminata trenutno potvrđujemo direktno. Fotografije u online SPC/LVT katalogu predstavljaju vinilne podove, ne laminate."
      ],
      [
        "Mogu li da tražim samo ugradnju laminata?",
        "Pošaljite naziv već kupljenog materijala, količinu, lokaciju i podatke o podlozi. Mogućnost i cenu radova potvrđujemo nakon procene."
      ],
      [
        "Da li ponuda uključuje lajsne i pripremu?",
        "Obim ponude dogovaramo izričito. Navedite da li su potrebni priprema podloge, skidanje stare obloge, lajsne i prelazi; ne podrazumevaju se u jednoj ceni po kvadratu."
      ]
    ]
  },
  {
    "slug": "laminat-ili-vinil",
    "title": "Laminat ili vinil — poređenje sa SPC i LVT podovima",
    "description": "Laminat, SPC ili LVT: uporedite materijal, vlagu, debljinu, pripremu i cenu ugradnje. Pomoć pri izboru poda u Beogradu i Pančevu.",
    "intro": "Laminat i vinil mogu imati sličan izgled drveta, ali nisu isti materijal. Za izbor je važniji konkretan proizvod i prostor nego opšta tvrdnja da je jedna vrsta poda uvek bolja. Velur Podovi nudi laminat i SPC/LVT podove, uz dogovor o ugradnji u Beogradu i Pančevu.",
    "sections": [
      [
        "Da li su SPC i laminat isto?",
        "Ne. Laminat najčešće ima jezgro od presovanih drvenih vlakana (HDF), dok su SPC i LVT vrste vinilnih obloga. Drveni dezen je izgled površine, ne dokaz da je pod od drveta. Uporedite deklaracije izabranih proizvoda, a ne samo fotografije."
      ],
      [
        "Vlaga i održavanje",
        "Postoje laminati sa povećanom otpornošću na vodu, pa nije tačno da svaki laminat ima ista ograničenja. Za laminat i vinil proverite namenu, spojeve i uputstvo za održavanje konkretnog modela. Otpornost same obloge ne pretvara celu prostoriju u hidroizolovan sistem."
      ],
      [
        "Debljina i prelazi između prostorija",
        "U našoj SPC ponudi su obloge debljine 5 i 6,5 mm, a LVT modeli imaju 2,5 mm. Debljinu laminata potvrđujemo za izabrani model. Visina gotovog poda zavisi i od pripreme i sistema ugradnje; zato proverite vrata, pragove i prelaze."
      ],
      [
        "Šta utiče na cenu kompletnog poda?",
        "Uporedite istu površinu i isti obim radova: materijal, pripremu, podlogu ako je predviđena, ugradnju, lajsne i isporuku. Ni laminat ni vinil nisu uvek jeftiniji kada se uračuna cela izvedba. Za ponudu javite kvadraturu i fotografije postojećeg poda."
      ],
      [
        "Koji pod izabrati za vaš prostor?",
        "Ako ste već odabrali laminat, pošaljite naziv modela i proverićemo dogovor o prodaji ili ugradnji. Ako želite da uporedite vinil, pogledajte naše SPC i LVT modele sa potvrđenim dimenzijama. Za podno grejanje, vlažnije prostorije ili druga posebna opterećenja proverite dokumentaciju konkretnog proizvoda."
      ]
    ],
    "faqs": [
      [
        "Da li je svaki laminat osetljiv na vodu?",
        "Otpornost i uslovi upotrebe zavise od proizvoda. Postoje vodootpornije kolekcije; proverite šta proizvođač odobrava za konkretan model i način ugradnje."
      ],
      [
        "Da li je deblji laminat automatski bolji od tanjeg vinila?",
        "Ne. Različite konstrukcije ne porede se samo po ukupnoj debljini. Važni su namena, podloga i potvrđene karakteristike modela."
      ],
      [
        "Da li mogu da dobijem savet i ponudu za obe opcije?",
        "Da. Javite kvadraturu, lokaciju i namenu prostora. Možemo razgovarati o laminatu i SPC/LVT alternativama pre nego što izaberete."
      ]
    ]
  }
];
