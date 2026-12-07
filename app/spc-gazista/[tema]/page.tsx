import {notFound} from 'next/navigation';
import {StairTreads} from '@/components/stair-treads';
import {pageMeta} from '@/lib/seo';
import {stairGuides, stairPath} from '@/lib/stair-treads';

type Props = {params: Promise<{tema: string}>};

export function generateStaticParams() {
  return stairGuides.map(({slug}) => ({tema: slug}));
}

export async function generateMetadata({params}: Props) {
  const {tema} = await params;
  const guide = stairGuides.find(item => item.slug === tema);
  return guide ? pageMeta(guide.title, guide.description, stairPath + '/' + tema) : {robots: {index: false}};
}

export default async function Page({params}: Props) {
  const {tema} = await params;
  const guide = stairGuides.find(item => item.slug === tema);
  if (!guide) notFound();
  return <StairTreads guide={guide}/>;
}
