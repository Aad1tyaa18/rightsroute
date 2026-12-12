import {RES} from '../data/content';import {useLang} from '../lang';
export default function ResourceCard({id}){
  const {t,pick,saved,toggleSave,show}=useLang();const r=RES[id];const on=saved.includes(id);
  const copy=async()=>{try{await navigator.clipboard.writeText(r.tel);show(t.copied)}catch{show(t.cfail)}};
  const share=async()=>{const txt=`${pick(r.n)}${r.tel?': '+r.tel:''}\n${r.u}`;try{if(navigator.share){await navigator.share({text:txt});return}}catch{return}window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener')};
  return(<div className="card"><h3>{pick(r.n)}</h3>{r.tel&&<div className="tel">{r.tel}</div>}<p>{pick(r.p)}</p>
    <p className="mu">{t.av}: {pick(r.a)}<br/>{t.lv}: 12 Dec 2026</p>
    <div className="row">{r.tel&&<><a className="btn" href={`tel:${r.tel}`}>{t.call}</a><button className="btn g" onClick={copy}>{t.copy}</button></>}
    <a className="btn g" href={r.u} target="_blank" rel="noopener noreferrer">{t.web}</a>
    <button className="btn g" onClick={share}>{pick({en:'Share',hi:'शेयर करें'})}</button>
    <button className="btn g" aria-pressed={on} onClick={()=>toggleSave(id)}>{on?t.saved:t.save}</button></div></div>);
}
