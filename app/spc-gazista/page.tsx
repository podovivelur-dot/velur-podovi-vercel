import {stairPhotoPath} from '@/components/stair-tread-photos';
import {StairTreads} from '@/components/stair-treads';
import {pageMeta} from '@/lib/seo';
import {stairPath} from '@/lib/stair-treads';

export const metadata = pageMeta(
  'SPC gazišta za stepenice – 6 dezena',
  'SPC gazišta 130 × 39 cm za obnovu unutrašnjih stepenica. Šest dezena, dostava širom Srbije i ugradnja u Beogradu i Pančevu po dogovoru.',
  stairPath, stairPhotoPath,
);

export default function Page() {
  return <StairTreads/>;
}
