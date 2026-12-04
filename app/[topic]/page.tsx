import {notFound} from 'next/navigation';
import Image from 'next/image';
import {topics} from '@/lib/topics';
import {products, productPrice, service} from '@/lib/content';
import {pageMeta,siteOrigin,jsonLd} from '@/lib/seo';
import {CoverageCalculator} from '@/components/coverage-calculator';
import {ContactActions} from '@/components/contact-actions';

type Props = {params: Promise<{topic:string}>};

export function generateStaticParams() {
  return topics.map(topic => ({topic:topic.slug}));
}

export async function generateMetadata({params}: Props) {
  const {topic} = await params;
  const guide = topics.find(item => item.slug === topic);
  return guide ? pageMeta(guide.title,guide.description,'/'+guide.slug,guide.photo)
    : {title:'Stranica nije pronađena',robots:{index:false}};
}

export default async function Page({params}: Props) {
  const {topic} = await params;
  const guide = topics.find(item => item.slug === topic);
  if (!guide) notFound();
  const items = products.filter(product => guide.examples ? guide.examples.includes(product.id)
    : guide.kind === 'Herringbone' ? /riblja kost|herringbone/i.test(product.format)
    : product.kind === guide.kind).slice(0,guide.featuredLimit);
  const links = topics.filter(item => item.slug !== topic &&
    (guide.related ? guide.related.includes(item.slug) : item.slug.startsWith(topic + '-') ||
      ['spc-podovi','lvt-podovi','laminat','parket','podrucje-rada'].includes(item.slug)));
  const url = siteOrigin + '/' + topic;
  const breadcrumbs = {
    '@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:[{'@type':'ListItem',position:1,name:'Početna',item:siteOrigin+'/'},
      {'@type':'ListItem',position:2,name:guide.title,item:url}],
  };
  const serviceSchema = guide.serviceArea ? {
    '@type':'Service',name:guide.title,serviceType:'Ugradnja podova',
    areaServed:{'@type':'City',name:guide.serviceArea},
    provider:{'@id':siteOrigin+'/#organization'},
  } : undefined;
  const schema = {
    '@context':'https://schema.org','@type':items.length ? 'CollectionPage' : 'WebPage',
    name:guide.title,description:guide.description,url,inLanguage:'sr-Latn',
    publisher:{'@id':siteOrigin+'/#organization'},
    ...(items.length ? {mainEntity:{'@type':'ItemList',itemListElement:items.map((product,index) => ({
      '@type':'ListItem',position:index+1,name:product.name,url:siteOrigin+'/proizvodi/'+product.id,
    }))}} : serviceSchema ? {mainEntity:serviceSchema} : {}),
  };
  return <article className="container topic-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumbs)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>
    <nav className="breadcrumbs" aria-label="Putanja"><a href="/">Početna</a><span>/</span><span>{guide.title}</span></nav>
    <header><h1>{guide.title}</h1><p className="topic-lead">{guide.intro}</p></header>
    <div className="topic-layout">
      <div>
        {guide.photo && <figure className="guide-image"><Image src={guide.photo} alt={guide.photoAlt ?? guide.title} width={1100} height={760} unoptimized/><figcaption>Inspiracija za izbor poda</figcaption></figure>}
        {topic === 'koliko-poda-kupiti' && <CoverageCalculator/>}
        <nav className="topic-toc" aria-label="Na ovoj stranici">
          {guide.sections.map(([heading],index) => <a key={heading} href={'#tema-'+index}>{heading}</a>)}
        </nav>
        {guide.sections.map(([heading,paragraph],index) => <section id={'tema-'+index} key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
        {!!items.length && <section><h2>Dezeni i cene</h2><div className="topic-products">
          {items.map(product => <a key={product.id} href={'/proizvodi/'+product.id}>
            <Image src={product.image} alt={`Uzorak dezena ${product.name}`} width={90} height={126} unoptimized/>
            <span><strong>{product.name}</strong><small>{[product.dimensions,productPrice(product)].filter(Boolean).join(' · ')}</small></span>
          </a>)}
        </div></section>}
        <section><h2>Česta pitanja</h2>{guide.faqs.map(([question,answer]) => <div className="topic-answer" key={question}><h3>{question}</h3><p>{answer}</p></div>)}</section>
        <section><h2>Tražite ponudu za svoj prostor</h2><p>Navedite dezen, kvadraturu i adresu. {service.delivery} {service.installation}</p>
          <a href={guide.serviceArea ? "/kontakt" : "/porucivanje"} className="button">{guide.serviceArea ? "Zatražite procenu ugradnje" : "Pošaljite zahtev"}</a>
        </section>
      </div>
      <aside><h2>Pomoć pri izboru</h2><ContactActions/>
        <nav aria-label="Povezane teme">{links.map(item => <a key={item.slug} href={'/'+item.slug}>{item.title}</a>)}
          {topic==='podrucje-rada' && topics.filter(item=>/-pancevo$|-beograd$|^dostava-podova-srbija$/.test(item.slug)).map(item=><a key={item.slug} href={'/'+item.slug}>{item.title}</a>)}
          {guide.examples?.includes('concrete-grey') && <a href="/video/spc-kameni-dezeni">Video poređenje kamenih SPC dezena</a>}
          <a href="/ugradnja">Ugradnja podova</a><a href="/proizvodi">Katalog svih dezena</a><a href="/faq">Česta pitanja</a>
        </nav>
      </aside>
    </div>
  </article>;
}
