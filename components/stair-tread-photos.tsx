import {PhotoPreview} from './photo-preview';
import {ArrowUpRight} from 'lucide-react';

export const stairPhotoPath = '/gazista/spc-l-profil-960.webp';

const photos = [
  {slug: 'spc-l-profil', height: 1200, caption: 'Ilustracija SPC gazišta sa L-profilom'},
  {slug: 'stepenice-sa-rukohvatom', height: 1668, caption: 'Gazišta uz bele usponske ploče i drveni rukohvat'},
  {slug: 'stepenice-sa-rasvetom', height: 1232, caption: 'Stepenište sa bočnom rasvetom'},
  {slug: 'detalj-ugradjenih-gazista', height: 1637, caption: 'Drveni dezen na stepenicama sa belim čelima'},
  {slug: 'stepenice-sa-podestom', height: 1596, caption: 'SPC gazišta i podest uz crnu ogradu'},
];

function StairPhoto({photo, sizes}: {photo: (typeof photos)[number]; sizes: string}) {
  const path = `/gazista/${photo.slug}`;
  return <img src={path + '-960.webp'} srcSet={`${path}-480.webp 480w, ${path}-960.webp 960w`}
    sizes={sizes} width={960} height={photo.height} alt={photo.caption} loading="lazy" decoding="async"/>;
}

export function StairTreadGallery() {
  return <section aria-labelledby="stair-gallery-title">
    <h2 id="stair-gallery-title">SPC gazišta izbliza i na stepeništu</h2>
    <p className="mobile-scroll-hint">Prevucite za još fotografija.</p>
    <div className="stair-photo-gallery" tabIndex={0} role="region" aria-labelledby="stair-gallery-title">
      {photos.map(photo => <figure key={photo.slug}>
        <PhotoPreview src={`/gazista/${photo.slug}-960.webp`} label={photo.caption}>
          <StairPhoto photo={photo} sizes="(max-width: 760px) 80vw, 28vw"/>
        </PhotoPreview>
        <figcaption>{photo.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}

export function HomeStairTreads() {
  return <section className="container home-stair-treads" id="spc-gazista" aria-labelledby="home-stair-title">
    <a className="home-stair-photo" href="/spc-gazista" aria-label="Pogledajte SPC gazišta">
      <StairPhoto photo={photos[0]} sizes="(max-width: 760px) 90vw, 42vw"/>
    </a>
    <div className="home-stair-copy">
      <h2 id="home-stair-title">SPC gazišta za stepenice</h2>
      <p>Obnovite unutrašnje stepenište i uskladite ga sa podom. Dostupno je šest dezena iz naše SPC kolekcije od 6,5 mm.</p>
      <a className="button" href="/spc-gazista">Pogledajte gazišta i dezene<ArrowUpRight size={18} aria-hidden="true"/></a>
    </div>
  </section>;
}
