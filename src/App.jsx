import {NavLink,Route,Routes,useLocation} from 'react-router-dom';import {useEffect} from 'react';import {useLang} from './lang';
import Home from './pages/Home';import Navigator from './pages/Navigator';import Library from './pages/Library';import Support from './pages/Support';import Checklist from './pages/Checklist';import Privacy from './pages/Privacy';import Glossary from './pages/Glossary';import useLocal from './useLocal';import Guide from './pages/Guide';import Local from './pages/Local';
const LINKS=[['home','/'],['guide','/guide'],['local','/local'],['gloss','/glossary'],['nav','/navigator'],['lib','/library'],['sup','/support'],['chk','/checklist'],['priv','/privacy']];
export default function App(){
  const {t,lang,setLang,msg,pick}=useLang();const {pathname}=useLocation();const [big,setBig]=useLocal('rr_big',false);
  useEffect(()=>{document.body.style.fontSize=big?'20px':''},[big]);
  useEffect(()=>{window.scrollTo(0,0);document.getElementById('main')?.focus()},[pathname]);
  return(<>
    <div className="sos"><div className="w"><b>{t.sos}</b> <a href="tel:112">112</a> · <a href="tel:181">181</a></div></div>
    <header><div className="w bar"><div className="logo"><i>R</i>RightsRoute</div>
      <nav aria-label="Main">{LINKS.map(([k,p])=><NavLink key={k} to={p} end={p==='/'}>{t.nav[k]}</NavLink>)}</nav>
      <button className="btn g" aria-pressed={big} aria-label={pick({en:'Larger text',hi:'बड़े अक्षर'})} onClick={()=>setBig(!big)}>A+</button>
      <button className="btn g" onClick={()=>window.location.replace('https://www.google.com')}>{pick({en:'Quick exit',hi:'तुरंत बाहर निकलें'})}</button>
      <select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)} style={{width:'auto'}}><option value="en">English</option><option value="hi">हिन्दी</option></select></div></header>
    <main id="main" className="w" tabIndex={-1}><Routes><Route path="/" element={<Home/>}/><Route path="/navigator" element={<Navigator/>}/><Route path="/library" element={<Library/>}/><Route path="/support" element={<Support/>}/><Route path="/checklist" element={<Checklist/>}/><Route path="/glossary" element={<Glossary/>}/><Route path="/guide" element={<Guide/>}/><Route path="/local" element={<Local/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="*" element={<Home/>}/></Routes></main>
    <footer><div className="w"><p>{t.dis}</p><p>Sources: <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener noreferrer">India Code</a> · <a href="https://www.wcd.gov.in/" target="_blank" rel="noopener noreferrer">MWCD</a> · <a href="https://nalsa.gov.in/" target="_blank" rel="noopener noreferrer">NALSA</a> · <a href="https://ncw.nic.in/" target="_blank" rel="noopener noreferrer">NCW</a></p></div></footer>
    <div id="msg" role="status" style={{display:msg?'block':'none'}}>{msg}</div></>);
}
