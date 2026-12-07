import {PhotoPreview} from '@/components/photo-preview';
import {catalogCategoryPaths} from '@/lib/catalog-categories';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {products, productPrice, volumeDiscountNote, productSpecs, service} from '@/lib/content';
import {pageMeta, siteOrigin, jsonLd} from '@/lib/seo';
import {DesignSample} from '@/components/design-sample';
import {ContactActions} from '@/components/contact-actions';

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return products.map(product => ({slug: product.id}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const product = products.find(item => item.id === slug);
  if (!product) return {title:'Dezen nije pronađen', robots:{index:false}};
  return pageMeta(
    [product.name, product.kind, product.thickness].filter(Boolean).join(' · '),
    [product.name + ' — ' + product.kind + '.', product.dimensions, productPrice(product),
      'Pogledajte uzorak dezena, specifikacije i uslove isporuke širom Srbije.'].filter(Boolean).join(' '),
    `/proizvodi/${product.id}`, product.image,
  );
}

export default async function Page({params}: Props) {
  const {slug} = await params;
  const product = products.find(item => item.id === slug);
  if (!product) notFound();
  const {id, name, kind, format, image, gallery, description} = product;
  const price = productPrice(product);
  const specs = productSpecs(product);
  const categoryPath = catalogCategoryPaths[kind];
  const trail = [['Početna','/'],['Katalog','/proizvodi'],
    [kind,categoryPath],[name,`/proizvodi/${id}`]];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: (gallery ?? [image]).map(src => siteOrigin + src),
    category: kind + ' ' + format,
    ...(product.priceUnit === 'm²' && typeof product.price === 'number' ? {offers:{
      '@type':'Offer',url:siteOrigin+'/proizvodi/'+id,priceCurrency:'RSD',
      priceSpecification:{'@type':'UnitPriceSpecification',price:product.price,priceCurrency:'RSD',
        referenceQuantity:{'@type':'QuantitativeValue',value:1,unitCode:'MTK'}},
      seller:{'@id':siteOrigin+'/#organization'},
    }} : {}),
    additionalProperty: specs.map(([name, value]) => ({'@type':'PropertyValue', name, value})),
  };
  const breadcrumbs = {
    '@context':'https://schema.org',
    '@type':'BreadcrumbList',
    itemListElement: trail
      .map(([name, path], index) => ({'@type':'ListItem', position:index + 1, name, item:siteOrigin + path})),
  };
  return <article className="container product-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumbs)}}/>
    <nav className="breadcrumbs" aria-label="Putanja"><a href="/">Početna</a><span>/</span><a href="/proizvodi">Katalog</a><span>/</span><a href={categoryPath}>{kind}</a><span>/</span><span>{name}</span></nav>
    <div className="product-page-grid">
      <div className={`product-sample${gallery ? ' product-sample-photo' : ''}`}>
        <DesignSample product={product}/>
        <small>Nijansa se može razlikovati na ekranu. Pogledajte uzorak uživo.</small>
      </div>
      <div>
        <p className="eyebrow">{kind} / {format}</p>
        <h1>{name} · {kind}{product.thickness ? ` ${product.thickness}` : ''}</h1>
        <p className="product-description">{description}</p>
        {price && <p className="catalog-price product-page-price">{price}</p>}
        <p className="volume-discount-note">{volumeDiscountNote}</p>
        <dl className="product-specs">{specs.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <a className="button" href={`/porucivanje?dezen=${id}`}>Poručite ovaj dezen</a>
        <p className="payment-inline">Plaćanje pouzećem. Cenu, dostupnost i isporuku potvrđujemo pre porudžbine.</p>
        <ContactActions compact/>
      </div>
    </div>
    {gallery && gallery.length > 1 && <section className="product-more-photos">
      <h2>Detalji dezena</h2>
      <div>{gallery.slice(1).map((src, index) => <PhotoPreview key={src} src={src} label={`${name} – prikaz ${index + 2}`}>
        <Image src={src} width={600} height={600} alt={`${name} – prikaz ${index + 2}`} unoptimized/>
      </PhotoPreview>)}</div>
    </section>}
    <section className="product-service">
      <h2>Dostava i ugradnja</h2>
      <p>{service.delivery} {service.installation}</p>
      <a className="text-link" href="/ugradnja">Kako izgleda ugradnja</a>
    </section>
    <section className="related-products">
      <h2>Slični dezeni</h2>
      <div>{products.filter(item => item.kind === kind && item.id !== id).sort((a,b) =>
        Number(b.format === format) - Number(a.format === format) || Number(b.tone === product.tone) - Number(a.tone === product.tone)).slice(0,4).map(item =>
        <a key={item.id} href={`/proizvodi/${item.id}`}>{item.name} ↗</a>)}</div>
      <a className="text-link" href={categoryPath}>Svi dezeni iz kategorije {kind}</a>
    </section>
  </article>;
}
