import {useSearchParams} from 'react-router-dom';import {SIT,LAWS} from '../data/content';import {useLang} from '../lang';import LawCard from '../components/LawCard';
export default function Library(){
  const {t,pick}=useLang();const [sp,setSp]=useSearchParams();const q=sp.get('q')||'';const fc=sp.get('c')||'all';
  const upd=(k,v)=>{const n=new URLSearchParams(sp);v&&v!=='all'?n.set(k,v):n.delete(k);setSp(n,{replace:true})};
  const r=LAWS.filter(l=>(l.en+l.hi+l.se+l.sh).toLowerCase().includes(q.toLowerCase())&&(fc==='all'||SIT[fc]?.l.includes(l.id)));
  return(<><h2>{t.nav.lib}</h2><label htmlFor="q">{t.search}</label><input id="q" type="search" value={q} onChange={e=>upd('q',e.target.value)}/>
    <label htmlFor="fc">{t.cats}</label><select id="fc" value={fc} onChange={e=>upd('c',e.target.value)}><option value="all">{t.all}</option>{Object.keys(SIT).map(k=><option key={k} value={k}>{pick(SIT[k])}</option>)}</select>
    <div className="card" aria-live="polite">{r.length?r.map(l=><LawCard key={l.id} law={l}/>):t.nores}</div><p className="hl">{t.dis}</p></>);
}
