import {useState} from 'react';import {SIT,CHK} from '../data/content';import {useLang} from '../lang';import useLocal from '../useLocal';import SitPicker from '../components/SitPicker';
function List({sit}){
  const {t,lang,pick,show}=useLang();const [d,setD]=useLocal('rr_chk_'+sit,{done:[],note:''});
  const items=[...CHK[lang],pick(SIT[sit].x)];
  const tick=i=>setD({...d,done:d.done.includes(i)?d.done.filter(n=>n!==i):[...d.done,i]});
  const copy=async()=>{const txt=pick(SIT[sit])+'\n'+items.map((s,i)=>(d.done.includes(i)?'[x] ':'[ ] ')+s).join('\n')+(d.note?'\n\n'+d.note:'');
    try{await navigator.clipboard.writeText(txt);show(t.copied)}catch{show(t.cfail)}};
  return(<><div className="card">{items.map((it,i)=><label key={i} style={{fontWeight:400}}><input type="checkbox" style={{width:'auto'}} checked={d.done.includes(i)} onChange={()=>tick(i)}/> {it}</label>)}</div>
    <label htmlFor="note">{t.chkn}</label><textarea id="note" rows="5" maxLength="1000" value={d.note} onChange={e=>setD({...d,note:e.target.value})}/>
    <div className="row" style={{marginTop:10}}><button className="btn" onClick={copy}>{t.chkc}</button><button className="btn g" onClick={()=>window.print()}>{pick({en:'Print',hi:'प्रिंट करें'})}</button></div></>);
}
export default function Checklist(){
  const {t,setSaved,show}=useLang();const [sit,setSit]=useState('work');const [rev,setRev]=useState(0);
  const clear=()=>{try{Object.keys(SIT).forEach(k=>localStorage.removeItem('rr_chk_'+k))}catch{}setSaved([]);setRev(r=>r+1);show(t.cleared)};
  return(<><h2>{t.chkh}</h2><SitPicker value={sit} onChange={setSit}/><p className="hl">{t.chkw}</p><List key={sit+rev} sit={sit}/>
    <p><button className="btn g" onClick={clear}>{t.chkx}</button></p></>);
}
