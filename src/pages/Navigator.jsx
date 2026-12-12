import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';import {SIT,LAWS} from '../data/content';import {useLang} from '../lang';
import Script from '../components/Script';import SitPicker from '../components/SitPicker';import LawCard from '../components/LawCard';import ResourceCard from '../components/ResourceCard';
function Listen({text}){
  const {lang,pick}=useLang();const [on,setOn]=useState(false);
  if(!('speechSynthesis' in window))return null;
  const go=()=>{const s=window.speechSynthesis;if(on){s.cancel();setOn(false);return}
    const u=new SpeechSynthesisUtterance(text);u.lang=lang==='hi'?'hi-IN':'en-IN';u.onend=()=>setOn(false);s.cancel();s.speak(u);setOn(true)};
  return <button className="btn g" onClick={go} aria-pressed={on}>{on?pick({en:'Stop',hi:'रोकें'}):pick({en:'Listen',hi:'सुनें'})}</button>;
}
export default function Navigator(){
  const {t,pick}=useLang();const [sp,setSp]=useSearchParams();const sit=SIT[sp.get('s')]?sp.get('s'):'work';const s=SIT[sit];
  return(<><h2>{t.pick}</h2><SitPicker value={sit} onChange={k=>setSp({s:k})}/>
    <div className="card"><h2>{pick(s)}</h2><h3>{t.laws}</h3>{s.l.map(id=><LawCard key={id} law={LAWS.find(l=>l.id===id)}/>)}</div>
    <h3>{t.chan}</h3>{s.ch.map(id=><ResourceCard key={id} id={id}/>)}
    <Script/><div className="card"><h3>{t.docs}</h3><ul><li>{pick(s.x)}</li></ul><div className="row"><h3 style={{margin:0}}>{t.next}</h3><Listen text={t.nextl.join('. ')+'. '+t.dis}/></div><ol>{t.nextl.map((n,i)=><li key={i}>{n}</li>)}</ol><p className="hl">{t.dis}</p></div></>);
}
