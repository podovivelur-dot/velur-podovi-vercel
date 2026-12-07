import {stairPaths} from '@/lib/stair-treads';
import {topics} from '@/lib/topics';
import {products} from '@/lib/content';
import {floorVideo} from '@/lib/floor-video';
import {siteOrigin} from '@/lib/seo';

export function GET() {
  const paths = [
    '/','/proizvodi','/ugradnja','/o-nama','/galerija','/faq','/kontakt',
    ...stairPaths,
    ...topics.map(topic => '/'+topic.slug),
  ];
  const escapeXml = (value: string) => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const imageEntry = (image: string) => '<image:image><image:loc>' + escapeXml(siteOrigin + image) + '</image:loc></image:image>';
  const productEntries = products.map(product => '<url><loc>'+siteOrigin+'/proizvodi/'+product.id+'</loc>'+
    [...new Set(product.gallery ?? [product.image])].map(imageEntry).join('')+'</url>').join('');
  const videoEntry = '<url><loc>'+siteOrigin+floorVideo.path+'</loc><video:video>' +
    '<video:thumbnail_loc>'+siteOrigin+floorVideo.poster+'</video:thumbnail_loc>' +
    '<video:title>'+escapeXml(floorVideo.title)+'</video:title>' +
    '<video:description>'+escapeXml(floorVideo.description)+'</video:description>' +
    '<video:content_loc>'+siteOrigin+floorVideo.media+'</video:content_loc>' +
    '<video:duration>'+floorVideo.duration+'</video:duration>' +
    '<video:publication_date>'+floorVideo.uploadDate+'</video:publication_date></video:video></url>';
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
      paths.map(path => {
        const photo = topics.find(topic => '/'+topic.slug===path)?.photo;
        return '<url><loc>'+siteOrigin+path+'</loc>'+(photo ? imageEntry(photo) : '')+'</url>';
      }).join('') + productEntries + videoEntry + '</urlset>',
    {headers:{'Content-Type':'application/xml; charset=utf-8'}},
  );
}
