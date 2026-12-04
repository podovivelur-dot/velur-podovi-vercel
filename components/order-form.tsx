'use client';

import {useEffect,useState} from 'react';
import {products,brand,productKinds,productPrice,service} from '@/lib/content';
import {orderMessage,orderSchema} from '@/lib/order-request';
import {ContactActions} from './contact-actions';

export function OrderForm() {
  const [kind,setKind] = useState('');
  const [product,setProduct] = useState('');
  const [area,setArea] = useState('');
  const [installation,setInstallation] = useState('no');
  const [requestId,setRequestId] = useState('');
  const [sending,setSending] = useState(false);
  const [sent,setSent] = useState(false);
  const [draft,setDraft] = useState('');
  const [error,setError] = useState('');
  const canInstall = Number(area) > service.minimumInstallationArea;
  const selection = products.find(item => item.id === product);

  useEffect(() => {
    setRequestId(crypto.randomUUID());
    const search = new URLSearchParams(location.search);
    const selected = products.find(item => item.id === search.get('dezen'));
    if (selected) {
      setKind(selected.kind);
      setProduct(selected.id);
    } else if (search.get('materijal') === 'laminat') {
      setKind('Laminat');
      setProduct('laminat');
    }
  },[]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent || !requestId) return;
    setError('');
    setDraft('');
    const order = orderSchema.safeParse({...Object.fromEntries(new FormData(event.currentTarget)),requestId});
    if (!order.success) {
      setError('Proverite telefon, lokaciju, kvadraturu i izabrani dezen.');
      return;
    }
    const mail = orderMessage(order.data);
    const fallback = `mailto:${brand.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text)}`;
    setSending(true);
    try {
      const response = await fetch('/api/porudzbina',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(order.data),
      });
      const result = await response.json() as {sent?:boolean;fallback?:boolean;error?:string};
      if (response.ok && result.sent) setSent(true);
      else if (result.fallback) setDraft(fallback);
      else setError(result.error ?? 'Pokušajte ponovo ili nas pozovite.');
    } catch {
      setDraft(fallback);
    } finally {
      setSending(false);
    }
  }

  return <section className="container order-layout">
    <aside><h2>Dogovor o porudžbini</h2>
      <p>{service.delivery} Cenu, dostupnost i trošak isporuke potvrđujemo pre porudžbine.</p>
      <p>{service.installation}</p>
      <div className="payment-note"><strong>Plaćanje pouzećem</strong><span>Plaćate prilikom preuzimanja.</span></div>
      <ContactActions/>
    </aside>
    {sent ? <div className="success-panel" role="status">
      <h2>Zahtev je poslat.</h2><p>Javićemo vam se na broj koji ste ostavili radi potvrde cene i isporuke.</p>
    </div> : <form className="quote-form order-form" onSubmit={submit} onChange={() => {setDraft('');setError('');}}>
      <div className="form-row">
        <label>Vrsta poda<select value={kind} required onChange={event => {
          setKind(event.target.value);
          setProduct('');
        }}><option value="">Izaberite vrstu poda</option>{productKinds.map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Dezen<select name="product" value={product} onChange={event => setProduct(event.target.value)} required disabled={!kind}>
          <option value="">Izaberite dezen</option>
          {kind === 'Laminat' && <option value="laminat">Laminat po dogovoru</option>}
          {products.filter(item => item.kind === kind).map(item => <option key={item.id} value={item.id}>
            {[item.name,item.thickness,item.format].filter(Boolean).join(' · ')}
          </option>)}
        </select></label>
      </div>
      {selection && <p className="selected-spec">{[selection.dimensions,productPrice(selection)].filter(Boolean).join(' · ')}</p>}
      <div className="form-row">
        <label>Kvadratura (m²)<input name="area" type="number" min="1" max="100000" step="any" required inputMode="decimal" value={area}
          onChange={event => {
            setArea(event.target.value);
            if (Number(event.target.value) <= service.minimumInstallationArea) setInstallation('no');
          }}/></label>
        <label>Ugradnja<select name="installation" value={installation} onChange={event => setInstallation(event.target.value)} aria-describedby="area-note">
          <option value="no">Samo kupovina poda</option>
          <option value="yes" disabled={!canInstall}>Želim ponudu za ugradnju</option>
        </select><small id="area-note">Dostupna za površine preko 15 m².</small></label>
      </div>
      <label>Telefon<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={6} maxLength={25}/></label>
      <label>Grad i adresa isporuke u Srbiji<input name="city" autoComplete="street-address" required minLength={2} maxLength={240}/></label>
      <label>Pitanje ili napomena (opciono)<textarea name="note" rows={4} maxLength={1500}/></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      <p className="privacy-note">Podatke koristimo za dogovor o porudžbini. Plaćanje se obavlja prilikom preuzimanja.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {draft && <div className="draft-status" role="status">
        <p>Slanje sa sajta trenutno nije dostupno. Otvorite pripremljeni mejl i pošaljite zahtev iz svoje aplikacije.</p>
        <a className="text-link" href={draft}>Otvori pripremljeni mejl</a>
      </div>}
      <button className="button" type="submit" disabled={sending || !requestId}>{sending ? 'Slanje…' : 'Pošaljite zahtev'}</button>
    </form>}
  </section>;
}
