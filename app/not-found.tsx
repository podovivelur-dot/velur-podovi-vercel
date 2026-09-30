import {Button} from '@/components/site';
import {ui} from '@/lib/content';
export default function NotFound(){return <section className="page-heading container"><p className="eyebrow">404</p><h1>{ui.notFoundTitle}</h1><p>{ui.notFoundBody}</p><Button href="/">{ui.home}</Button></section>}
