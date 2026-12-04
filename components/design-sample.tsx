import type {Product} from '@/lib/content';

export function DesignSample({product, onOpen}: {product: Product; onOpen?: () => void}) {
  return <div className="product-image">
    <img className="design-sample" src={product.image} alt={`Uzorak dezena ${product.name}`} loading="lazy" decoding="async"/>
    <span className="product-kind">{product.kind}</span>
    {onOpen && <button type="button" className="design-open" onClick={onOpen} aria-label={`Pogledaj detalje: ${product.name}`}/>}
  </div>;
}
