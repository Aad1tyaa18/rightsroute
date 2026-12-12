import {useState} from 'react';import {Link} from 'react-router-dom';
import {SIT,LAWS} from '../data/content';import {useLang} from '../lang';import Script from '../components/Script';import ResourceCard from '../components/ResourceCard';import LawCard from '../components/LawCard';
const Y={v:'yes',l:{en:'Yes',hi:'हाँ'}},N={v:'no',l:{en:'No',hi:'नहीं'}};
const Q=[
 {id:'danger',q:{en:'Is anyone in immediate danger right now?',hi:'क्या अभी किसी के तत्काल खतरे में होने की स्थिति है?'},o:[Y,N,{v:'unsure',l:{en:'Not sure',hi:'पक्का नहीं पता'}}]},
 {id:'minor',q:{en:'Is the person affected under 18 years old?',hi:'क्या प्रभावित व्यक्ति 18 वर्ष से कम आयु का है?'},o:[Y,N]},
 {id:'where',q:{en:'Where is it happening?',hi:'यह कहाँ हो रहा है?'},o:[{v:'work',l:{en:'At a workplace',hi:'कार्यस्थल पर'}},{v:'dv',l:{en:'At home or in the family',hi:'घर या परिवार में'}},{v:'cyber',l:{en:'Online',hi:'ऑनलाइन'}},{v:'aid',l:{en:'Something else or not sure',hi:'कुछ और या पक्का नहीं'}}]}];
export default function Guide(){
  const {t,pick}=useLang();const [a,setA]=useState({});const i=Q.findIndex(q=>!a[q.id]);
  if(i>=0){const q=Q[i];return(<><h2>{t.nav.guide}</h2><p className="mu">{pick({en:`Question ${i+1} of ${Q.length}. Nothing is stored or sent.`,hi:`प्रश्न ${i+1}/${Q.length}। कुछ भी सहेजा या भेजा नहीं जाता।`})}</p>
    <div className="card" role="group" aria-labelledby="gq"><h3 id="gq">{pick(q.q)}</h3><div className="row">{q.o.map(o=><button key={o.v} className="btn g" onClick={()=>setA({...a,[q.id]:o.v})}>{pick(o.l)}</button>)}</div></div>
    {i>0&&<button className="btn g" onClick={()=>setA({})}>{pick({en:'Start over',hi:'फिर से शुरू करें'})}</button>}</>)}
  const sit=a.minor==='yes'?'child':a.where;const s=SIT[sit];const urgent=a.danger!=='no';
  return(<><h2>{pick({en:'Where to look first',hi:'पहले कहाँ देखें'})}</h2>
    {urgent&&<div className="card" style={{borderColor:'var(--hl)'}}><b>{pick({en:'If anyone is in danger, call 112 now. If it is safe to, 181 (Women Helpline) can also help.',hi:'यदि कोई खतरे में है तो अभी 112 पर कॉल करें। सुरक्षित हो तो 181 (महिला हेल्पलाइन) भी मदद कर सकती है।'})}</b></div>}
    <p className="mu">{pick({en:'Based on your answers, this section is the closest general match. It may not fit your situation exactly.',hi:'आपके उत्तरों के आधार पर यह सामान्य रूप से सबसे नज़दीकी श्रेणी है। यह आपकी स्थिति से पूरी तरह मेल न खाए, यह संभव है।'})}</p>
    <h3>{pick(s)}</h3>{s.ch.map(id=><ResourceCard key={id} id={id}/>)}
    <Script/><div className="card"><h3>{t.laws}</h3>{s.l.map(id=><LawCard key={id} law={LAWS.find(l=>l.id===id)}/>)}</div>
    <div className="row"><Link className="btn" to={'/checklist'}>{t.nav.chk}</Link><Link className="btn g" to={'/navigator?s='+sit}>{t.nav.nav}</Link><button className="btn g" onClick={()=>setA({})}>{pick({en:'Start over',hi:'फिर से शुरू करें'})}</button></div>
    <p className="hl">{t.dis}</p></>);
}
