'use client';

import {useState} from 'react';

export function CoverageCalculator() {
  const [area, setArea] = useState('');
  const [reserve, setReserve] = useState('0');
  const [pack, setPack] = useState('');
  const ownerArea = Number(area);
  const percent = Number(reserve);
  const packArea = Number(pack);
  const valid = ownerArea > 0 && ownerArea <= 100000 && percent >= 0 && percent <= 100 && packArea >= 0.01 && packArea <= 100;
  const required = ownerArea * (1 + percent / 100);
  const ratio = required / packArea;
  const boxes = Math.ceil(ratio - Number.EPSILON * Math.max(1, ratio) * 4);
  const format = new Intl.NumberFormat('sr-Latn-RS',{maximumFractionDigits:2});

  return <div className="coverage-calculator">
    <div className="coverage-inputs">
      <label>Površina prostorija (m²)<input type="number" inputMode="decimal" min="0.01" max="100000" step="any" value={area} onChange={e=>setArea(e.target.value)}/></label>
      <label>Rezerva (%)<input type="number" inputMode="decimal" min="0" max="100" step="any" value={reserve} onChange={e=>setReserve(e.target.value)}/></label>
      <label>Pokrivenost pakovanja (m²)<input type="number" inputMode="decimal" min="0.01" max="100" step="any" value={pack} onChange={e=>setPack(e.target.value)}/></label>
    </div>
    <p role="status">{valid ? <><strong>{format.format(boxes)} pakovanja</strong> pokriva {format.format(boxes * packArea)} m². Površina sa rezervom je {format.format(required)} m².</>
      : 'Unesite površinu i pokrivenost pakovanja da vidite rezultat.'}</p>
  </div>;
}
