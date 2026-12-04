import Image from 'next/image';

const interiors = [
  {image:'svetli-hrast',title:'Svetao hrast u dnevnoj sobi',alt:'Svetli dekor hrasta uz bež sofu i zavese',href:'/podovi-u-dezenu-hrasta'},
  {image:'otvoreni-prostor',title:'Jedan pod kroz kuhinju i trpezariju',alt:'Laminat toplog tona kroz kuhinju i otvoreni prostor',href:'/podovi-za-kuhinju-i-trpezariju'},
  {image:'pod-u-hodniku',title:'Topli tonovi od ulaza do sobe',alt:'Pod u dekoru drveta sa dnevnim svetlom u prolazu ka sobi',href:'/podovi-u-dezenu-hrasta'},
  {image:'topli-tonovi-kuhinje',title:'Kuhinjski detalji uz dekor drveta',alt:'Pod toplog tona sa kožnim stolicama i svetlim zidovima',href:'/podovi-za-kuhinju-i-trpezariju'},
  {image:'riblja-kost',title:'Riblja kost u dnevnoj sobi',alt:'Tamniji pod složen u riblju kost uz okrugli sto',href:'/riblja-kost-ili-sevron'},
  {image:'uzorci-riblja-kost',title:'Uporedite nijanse riblje kosti',alt:'Uramljeni uzorci riblje kosti u svetlim i tamnim nijansama',href:'/vinil-riblja-kost'},
];

export function InteriorInspiration() {
  return <section className="container interior-inspiration" id="inspiracija-za-podove">
    <h2 id="inspiration-title">Inspiracija za izbor poda</h2>
    <p className="mobile-scroll-hint inspiration-scroll-hint">Prevucite levo ili desno za još ideja.</p>
    <div className="interior-grid" tabIndex={0} role="region" aria-labelledby="inspiration-title">
      {interiors.map(photo=><figure key={photo.image}>
        <a href={photo.href}>
          <Image src={`/inspiracija/${photo.image}.webp`} alt={photo.alt} width={900} height={650} loading="lazy" unoptimized/>
          <figcaption>{photo.title}</figcaption>
        </a>
      </figure>)}
    </div>
  </section>;
}
