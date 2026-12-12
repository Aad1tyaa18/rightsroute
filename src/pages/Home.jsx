import {useState} from 'react';import {Link,useNavigate} from 'react-router-dom';
import {SIT} from '../data/content';import {useLang} from '../lang';
export default function Home(){
  const {t,pick}=useLang();const go=useNavigate();const [q,setQ]=useState('');
  return(<>
    <div className="hero"><h1>{t.h1}</h1><p className="mu" style={{maxWidth:640,margin:'auto',fontSize:18}}>{t.sub}</p>
      <form className="sb" role="search" onSubmit={e=>{e.preventDefault();go('/library?q='+encodeURIComponent(q))}}>
        <input type="search" aria-label={t.search} placeholder={t.search+'…'} value={q} onChange={e=>setQ(e.target.value)}/><button className="btn">{t.search}</button></form>
      <div className="row"><Link className="btn" to="/navigator">{t.c1}</Link><Link className="btn g" to="/guide">{t.nav.guide}</Link><Link className="btn g" to="/support">{t.c2}</Link></div></div>
    <h2>{t.cats}</h2><div className="grid">{Object.keys(SIT).map(k=><Link key={k} className="card" style={{color:'inherit',textDecoration:'none'}} to={'/navigator?s='+k}><h3>{pick(SIT[k])}</h3></Link>)}</div>
    <h2>{t.how}</h2><div className="grid">{t.steps.map((s,i)=><div className="card" key={i}><span className="hl">0{i+1}</span><h3>{s}</h3></div>)}</div>
    <h2>{pick({en:'Privacy and trust',hi:'गोपनीयता और भरोसा'})}</h2><div className="card">{pick({en:'No account, no ads, no trackers. Your notes stay on your device. Helplines show when they were last checked. We are not a law firm or an emergency service.',hi:'कोई खाता, विज्ञापन या ट्रैकर नहीं। आपके नोट्स आपके डिवाइस पर रहते हैं। हर हेल्पलाइन के साथ अंतिम जाँच की तारीख़ है। हम न वकालत फ़र्म हैं, न आपातकालीन सेवा।'})}</div>
    <h2>FAQ</h2><div className="card">{[[{"en": "Is this legal advice?", "hi": "क्या यह कानूनी सलाह है?"}, {"en": "No. It is general awareness information. A lawyer or legal services authority can advise on your situation.", "hi": "नहीं। यह सामान्य जानकारी है। आपकी स्थिति पर सलाह वकील या विधिक सेवा प्राधिकरण दे सकते हैं।"}], [{"en": "Do I need documents to seek help?", "hi": "क्या मदद के लिए कागज़ात ज़रूरी हैं?"}, {"en": "No. Not having documents does not mean you cannot seek help.", "hi": "नहीं। कागज़ात न होने का मतलब यह नहीं कि आप मदद नहीं माँग सकतीं।"}], [{"en": "Is my data private?", "hi": "क्या मेरा डेटा निजी है?"}, {"en": "Notes and saved items stay in this browser only. Browser history may still show your visit.", "hi": "नोट्स और सहेजी चीज़ें केवल इसी ब्राउज़र में रहती हैं। ब्राउज़र हिस्ट्री में आपकी विज़िट फिर भी दिख सकती है।"}]].map((f,i)=><details key={i}><summary>{pick(f[0])}</summary><p>{pick(f[1])}</p></details>)}</div>
    <p className="mu">{t.proto}</p></>);
}
