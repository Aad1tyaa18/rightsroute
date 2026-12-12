import {useState} from 'react';import {GLOSS} from '../data/glossary';import {useLang} from '../lang';
export default function Glossary(){
  const {t,lang,pick}=useLang();const [q,setQ]=useState('');
  const r=GLOSS.filter(g=>(g.en+g.hi+g.de+g.dh).toLowerCase().includes(q.toLowerCase()));
  return(<><h2>{t.nav.gloss}</h2><p className="mu">{pick({en:'Plain-language meanings of terms you may meet. General information, not legal advice.',hi:'आपके सामने आ सकने वाले शब्दों के सरल अर्थ। सामान्य जानकारी, कानूनी सलाह नहीं।'})}</p>
    <label htmlFor="gq">{t.search}</label><input id="gq" type="search" value={q} onChange={e=>setQ(e.target.value)}/>
    <div className="card" aria-live="polite">{r.length?r.map(g=><details key={g.en}><summary>{g[lang]}</summary><p>{lang==='en'?g.de:g.dh}</p></details>):t.nores}</div></>);
}
