import {floorVideo} from '@/lib/floor-video';
import {jsonLd, pageMeta, siteOrigin} from '@/lib/seo';

const video = floorVideo;
export const metadata = pageMeta(video.title,video.description,video.path,video.poster);

export default function Page() {
  const schema = {
    '@context':'https://schema.org','@type':'VideoObject',
    name:video.title,description:video.description,thumbnailUrl:siteOrigin+video.poster,
    contentUrl:siteOrigin+video.media,uploadDate:video.uploadDate,duration:`PT${video.duration}S`,
    publisher:{'@id':siteOrigin+'/#organization'},inLanguage:'sr-Latn',
  };
  return <article className="container topic-page watch-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/>
    <nav className="breadcrumbs" aria-label="Putanja"><a href="/">Početna</a><span>/</span><span>Video poređenje</span></nav>
    <header><h1>{video.title}</h1></header>
    <video className="watch-video" controls playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
      <source src={video.media} type="video/mp4"/>
      <track kind="chapters" src="/video/spc-kameni-dezeni.vtt" srcLang="sr" label="Dezeni" default/>
      <a href={video.media}>Otvori video</a>
    </video>
    <p>{video.description} Video traje 24 sekunde i koristi tekst na ekranu.</p>
    <section><h2>Opis po kadrovima</h2><ul>{video.scenes.map(scene => <li key={scene.id}>
      <span>{scene.start} · </span><a href={'/proizvodi/'+scene.id}>{scene.name}</a> {scene.note}
    </li>)}</ul></section>
    <section><h2>Gde uporediti ove dezene?</h2>
      <p>Za ulaz i stan pogledajte <a href="/mermer-beton-travertin-podovi-za-hodnik">vodič za kamene dezene u hodniku</a>. Za lokal, salon ili kancelariju pročitajte <a href="/spc-podovi-za-poslovne-prostore">šta proveriti pre ugradnje SPC-a</a>.</p>
    </section>
  </article>;
}
