import {catalogCategoryPaths} from '@/lib/catalog-categories';
import {floorGuides} from '@/lib/floor-guides';

const featured = [
  {href:'/koliko-poda-kupiti', title:'Koliko poda da kupite?', description:'Izračunajte kvadraturu, rezervu i broj pakovanja.'},
  {href:'/ugradnja', title:'Planirate ugradnju?', description:'Saznajte šta ulazi u ponudu i kako pripremiti prostor.'},
  {href:'/dostava-podova-srbija', title:'Dostava širom Srbije', description:'Proverite kako se dogovaraju količina, isporuka i plaćanje.'},
];
const guides = floorGuides.filter(guide => !/-pancevo$|-beograd$/.test(guide.slug) &&
  !['parket','koliko-poda-kupiti'].includes(guide.slug));

export function TopicLinks() {
  return <section className="container topic-links helpful-topics">
    <p className="eyebrow">PONUDA I SAVETI</p>
    <h2>Izaberite pod za svoj prostor</h2>
    <nav className="topic-featured" aria-label="Pomoć pri kupovini poda">
      {featured.map(item => <a key={item.href} href={item.href}>
        <strong>{item.title}</strong><span>{item.description}</span>
      </a>)}
    </nav>
    <nav className="topic-categories" aria-label="Vrste podova">
      {Object.entries(catalogCategoryPaths).map(([kind,href]) => <a key={href} href={href}>{kind}</a>)}
    </nav>
    <details className="topic-more">
      <summary>Svi vodiči za izbor poda</summary>
      <nav aria-label="Vodiči za podove">
        {guides.map(guide => <a key={guide.slug} href={'/'+guide.slug}>{guide.title}</a>)}
        <a href="/video/spc-kameni-dezeni">Video poređenje kamenih SPC dezena</a>
        <a href="/vinil-riblja-kost">Riblja kost i izbor dezena</a>
        <a href="/ugradnja-podova-pancevo">Ugradnja u Pančevu</a>
        <a href="/ugradnja-podova-beograd">Ugradnja u Beogradu</a>
        <a href="/podrucje-rada">Područje rada</a>
      </nav>
    </details>
  </section>;
}
