import {StairTreadGallery} from './stair-tread-photos';
import {brand} from '@/lib/content';
import {stairDecors, stairGuides, stairPath} from '@/lib/stair-treads';
import {jsonLd, siteOrigin} from '@/lib/seo';

type Guide = (typeof stairGuides)[number];

export function StairTreads({guide}: {guide?: Guide}) {
  const title = guide?.title ?? 'SPC gazišta za stepenice';
  const breadcrumbs = [
    {name: 'Početna', path: '/'},
    {name: 'SPC gazišta', path: stairPath},
    ...(guide ? [{name: guide.title, path: stairPath + '/' + guide.slug}] : []),
  ];
  const inquiry = 'mailto:' + brand.email + '?subject=' + encodeURIComponent('Upit za SPC gazišta') +
    '&body=' + encodeURIComponent('Lokacija:\nBroj stepenika:\nŠirina i dubina:\nPostojeća podloga:\nŽeljeni dezen:\nPotrebna ugradnja:');
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map(({name, path}, index) => ({
        '@type': 'ListItem', position: index + 1, name, item: siteOrigin + path,
      })),
    })}}/>
    <section className="page-heading container">
      <p className="eyebrow">{guide ? 'Vodič za izbor i ugradnju' : 'Velur Podovi · Stepeništa'}</p>
      <h1>{title}</h1>
      <p>{guide?.description ?? 'Obnovite unutrašnje stepenište SPC gazištima sa prednjim profilom koji prelazi preko ivice stepenika. Šest dezena usklađenih sa SPC podovima od 6,5 mm iz naše kolekcije.'}</p>
    </section>
    <div className="container stair-content">
      {!guide && <StairTreadGallery/>}
      {guide?.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <section aria-labelledby="mere-gazista">
        <h2 id="mere-gazista">Dimenzije SPC gazišta</h2>
        <dl className="stair-specs">
          <div><dt>Širina</dt><dd>130 cm</dd></div>
          <div><dt>Dubina</dt><dd>39 cm</dd></div>
          <div><dt>Visina prednjeg kolena</dt><dd>5 cm</dd></div>
          <div><dt>Debljina gazišta</dt><dd>2 cm</dd></div>
        </dl>
      </section>
      {!guide && <section aria-labelledby="dezeni-gazista">
        <h2 id="dezeni-gazista">Šest dezena gazišta</h2>
        <p>Prikazani su uzorci SPC podova koji odgovaraju dezenima gazišta.</p>
        <ul className="stair-decors">
          {stairDecors.map(decor => <li key={decor.id}><a href={`/proizvodi/${decor.id}`}>
            <img src={decor.image} alt={`Uzorak dezena ${decor.name}`} width="240" height="160" loading="lazy" decoding="async"/>
            <span>{decor.name}</span>
          </a></li>)}
        </ul>
        <h2>Ugradnja na postojeće stepenice</h2>
        <p>Postavljanje preko keramike, betona ili druge postojeće podloge zavisi od njenog stanja. Podloga treba da bude stabilna, čista, suva i ravna. Ako postoje neravnine ili oštećenja, monter procenjuje potrebnu pripremu.</p>
      </section>}
      <section className="sales-offer stair-offer">
        <div><h2>Pošaljite mere za ponudu</h2><p>Pošaljite broj stepenika, širinu, dubinu i fotografije postojećeg stepeništa. Dostava širom Srbije, a ugradnja u Beogradu i Pančevu po dogovoru.</p></div>
        <div className="sales-offer-actions"><a className="button" href={inquiry}>Pošaljite upit</a><a className="text-link" href={`tel:${brand.phoneHref}`}>{brand.phone}</a></div>
      </section>
      <nav aria-label="Vodiči za SPC gazišta" className="stair-guides">
        {guide && <a href={stairPath}>Sva SPC gazišta i dezeni</a>}
        {stairGuides.filter(item => item !== guide).map(item => <a key={item.slug} href={`${stairPath}/${item.slug}`}>{item.title}</a>)}
      </nav>
    </div>
  </>;
}
