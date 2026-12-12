import {LAWSRC} from '../data/content';import {useLang} from '../lang';
const L={en:{sec:'Key sections',ok:'Verified against official or government sources',no:'Sections not yet verified. Check India Code before relying on this.',on:'Last verified',src:'Official source'},
hi:{sec:'मुख्य धाराएँ',ok:'सरकारी या आधिकारिक स्रोतों से जाँचा गया',no:'धाराएँ अभी सत्यापित नहीं हैं। भरोसा करने से पहले India Code देखें।',on:'अंतिम सत्यापन',src:'सरकारी स्रोत'}};
export default function LawCard({law}){
  const {lang}=useLang();const x=L[lang];
  return(<details><summary>{law[lang]}</summary><p>{lang==='en'?law.se:law.sh}</p>
    {law.ok?<><h4 style={{margin:'8px 0 4px'}}>{x.sec}</h4><ul>{law.secs.map((c,i)=><li key={i}><b>{c.n[lang]}</b>: {c.d[lang]}</li>)}</ul></>:null}
    <p className="mu"><span className="tag">{law.ok?x.ok:x.no}</span>{law.ok&&<><br/>{x.on}: {law.ver}</>}<br/>
    <a href={law.src||LAWSRC} target="_blank" rel="noopener noreferrer">{x.src}{law.src?'':': India Code'}</a></p></details>);
}
