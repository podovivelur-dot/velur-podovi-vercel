# Velur Podovi — GitHub i Vercel

Kompletan izvor sajta za standardni Next.js i Vercel. Sadrži stranice, 32 SPC/LVT dezena, ponudu laminata, optimizovane fotografije, mobilni prikaz, SEO podatke, sitemap i kontakt preko mejl aplikacije.

## 1. Otpakujte ZIP

Otvorite folder `velur-podovi-vercel`. U njemu su `package.json`, `package-lock.json`, `app`, `components` i `public`. To je koren projekta. Nemojte poslati sam ZIP u GitHub repozitorijum: tamo treba da budu raspakovani fajlovi.

## 2. GitHub — preko GitHub Desktop aplikacije

1. Prijavite se u GitHub Desktop svojim GitHub nalogom.
2. Izaberite **File → New repository**. Naziv može biti `velur-podovi`. Napravite ga u novom, praznom folderu.
3. Kopirajte sav sadržaj raspakovanog foldera `velur-podovi-vercel` u taj novi folder repozitorijuma. Kopirajte i `.gitignore` i `.env.example`. `package.json` mora biti direktno u korenu repozitorijuma.
4. U GitHub Desktop upišite opis `Prva verzija sajta Velur Podovi`, pa kliknite **Commit to main**.
5. Kliknite **Publish repository**. Možete ostaviti **Keep this code private** uključeno: Vercel može da koristi privatni repozitorijum kada mu dozvolite pristup.

Zvanična pomoć: https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop

## 3. Vercel — prva objava

1. Prijavite se u Vercel i povežite GitHub nalog.
2. Izaberite **Add New → Project**, zatim **Import** pored repozitorijuma `velur-podovi`.
3. Dozvolite pristup tom repozitorijumu ako se još ne vidi.
4. **Framework Preset: Next.js**. Root Directory je folder koji sadrži `package.json` (ako ste pratili korake, ostavite podrazumevani koren).
5. Koristite Node.js **22.x**. Build Command je `npm run build`; Install Command može biti `npm ci`. Output Directory ostaje podrazumevana za Next.js — nemojte unositi `dist`.
6. Dok domen nije kupljen i povezan, ne morate unositi `SITE_URL`. Projekat koristi Vercel produkcionu adresu preko `VERCEL_PROJECT_PRODUCTION_URL`.
7. Kliknite **Deploy**. Vercel će nakon uspešne izgradnje dati adresu sa završetkom `.vercel.app`.
8. Proverite početnu stranicu, katalog, jedan dezen, kontakt i prikaz na telefonu. GitHub izmene na glavnoj grani posle toga automatski pokreću novu objavu.

**Plan:** Velur Podovi je poslovni sajt. Vercel Hobby je namenjen ličnoj, nekomercijalnoj upotrebi; za ovaj sajt izaberite odgovarajući komercijalni plan, npr. Pro. Proverite aktuelnu cenu pre pretplate: https://vercel.com/docs/plans/hobby

Zvanično uputstvo: https://vercel.com/docs/frameworks/full-stack/nextjs

## 4. Kasnije: domen velurpodovi.rs

Domen nije kupljen ovim paketom, a njegova dostupnost nije potvrđena. Registrujte ga na svoje ime ili firmu kod ovlašćenog registra koji omogućava uređivanje DNS zapisa. Spisak: https://www.rnids.rs/sr/ovlasceni-registri . Ako hostujete na Vercelu, nije potrebno kupovati i zaseban web-hosting paket kod registra.

1. U Vercel projektu otvorite **Settings → Domains → Add Domain**.
2. Dodajte `velurpodovi.rs` i `www.velurpodovi.rs`.
3. Postavite `velurpodovi.rs` kao glavnu adresu, a `www.velurpodovi.rs` kao preusmerenje na nju.
4. Kod registra domena unesite **tačne DNS vrednosti koje Vercel prikaže za taj projekat**. Nemojte prepisivati IP adrese iz starih tutorijala. Za osnovni domen Vercel obično traži A zapis, a za `www` CNAME.
5. Sačekajte da Vercel prikaže validnu konfiguraciju i HTTPS sertifikat. Postojeće MX/TXT zapise za mejl ostavite sačuvane.
6. U **Settings → Environment Variables** dodajte `SITE_URL` sa vrednošću `https://velurpodovi.rs` za **Production**.
7. Pokrenite **Redeploy**. To ažurira canonical adrese, strukturirane podatke i sitemap. Ako želite drugu glavnu adresu (npr. www), ona mora odgovarati vrednosti `SITE_URL`.
8. Proverite `https://velurpodovi.rs/sitemap.xml` i `https://velurpodovi.rs/robots.txt`.
9. Dodajte domen u Google Search Console i pošaljite sitemap. Ažurirajte web-adresu na Google Business profilu i Instagramu. Nakon potvrde nove objave dogovorite preusmerenje stare Sites adrese da ne ostanu dve aktivne kopije sajta.

Zvanično uputstvo za DNS i domen: https://vercel.com/docs/domains/working-with-domains/add-a-domain

## Formulari i porudžbine

Oba formulara pripremaju poruku za `podovivelur@gmail.com` u mejl aplikaciji posetioca. Posetilac mora da pritisne **Pošalji** u svojoj aplikaciji. Ovo nije automatsko serversko slanje niti evidencija porudžbina u bazi. Ako nema podešenu mejl aplikaciju, može koristiti prikazane dugmiće za telefon, WhatsApp, Viber ili Instagram. Fotografije dodaje u mejlu ili šalje preko tih kanala.

Automatsko slanje mejlova ostavljeno je za kasnije prema dogovoru. Ovaj paket ne zahteva Cloudflare D1/R2, Sites nalog, lozinke ni API ključeve. Raniji podaci iz baze postojećeg hostinga nisu deo ZIP-a.

## Lokalno pokretanje (opciono)

Instalirajte Node.js 22.x i u korenu projekta pokrenite:

```sh
npm ci
npm run dev
```

Otvorite `http://localhost:3000`. Produkciona provera:

```sh
npm run build
npm start
```

Fontovi se preuzimaju tokom izgradnje, pa za build treba internet. Ne šaljite `node_modules`, `.next`, `.vercel` ili lične `.env` fajlove u GitHub; `.gitignore` je pripremljen. `.env.example` je samo primer za budući domen i ne sadrži tajne.

## Šta nije urađeno ovim ZIP-om

GitHub repozitorijum i Vercel projekat nisu kreirani na vašim nalozima. Domen nije registrovan niti povezan. Postojeći javni sajt ostaje dostupan dok ove korake ne završite.
